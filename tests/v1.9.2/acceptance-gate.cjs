const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE = process.env.GATE_BASE_URL || 'http://localhost:3000/';
const OUT = path.join('test-results', 'v1.9.2');
fs.mkdirSync(OUT, { recursive: true });

const ROUTES = [
  '/', '/about/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/work/samaritains-fribourg/',
  '/work/lia-noble/', '/work/ecrin-du-felin/', '/services/', '/services/web-design/',
  '/services/online-booking/', '/services/e-commerce/', '/services/ai-automation/',
  '/services/website-care/', '/process/', '/contact/', '/privacy-policy/', '/legal-notice/', '/missing-gate-route/'
];
const WIDTHS = [320, 360, 390, 430, 480, 600, 768, 820, 1024, 1100, 1280, 1366, 1440, 1600, 1920, 2560, 3440];

const failures = [];
const notes = [];
function assert(condition, message, details) {
  if (!condition) failures.push({ message, details });
}
function url(route) { return BASE.replace(/\/$/, '') + route; }
function esc(route) { return route.replace(/\//g, '_').replace(/^_+|_+$/g, '') || 'home'; }

(async () => {
  const browser = await chromium.launch({ headless: true });
  const summary = { base: BASE, routesExpected: 18, routeCount: ROUTES.length, checks: {}, failures, notes };
  assert(ROUTES.length === 18, 'route inventory must contain exactly 18 routes', ROUTES.length);

  const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !/404|favicon/i.test(msg.text())) consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  // Full route inventory in both themes: semantic shell, overflow, images.
  summary.checks.routeProbe = [];
  for (const theme of ['dark', 'light']) {
    for (const route of ROUTES) {
      await page.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      const response = await page.goto(url(route), { waitUntil: 'networkidle' });
      await page.waitForTimeout(120);
      const probe = await page.evaluate(() => {
        const imgs = Array.from(document.images);
        return {
          h1: document.querySelectorAll('h1').length,
          main: document.querySelectorAll('main#main-content').length,
          header: document.querySelectorAll('header').length,
          footer: document.querySelectorAll('footer').length,
          overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
          missingAlt: imgs.filter((img) => !img.hasAttribute('alt')).length,
          brokenImages: imgs.filter((img) => img.complete && img.naturalWidth === 0).length,
          duplicateIds: (() => { const ids=[...document.querySelectorAll('[id]')].map(x=>x.id); return ids.length-new Set(ids).size; })(),
          careerStats: /100\+|60\+|20\+ websites|5 countries/i.test(document.body.innerText),
          theme: document.documentElement.dataset.theme,
          links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter(Boolean),
        };
      });
      assert(probe.h1 === 1, `exactly one H1 on ${route} ${theme}`, probe.h1);
      assert(probe.main === 1 && probe.header >= 1 && probe.footer >= 1, `landmarks present on ${route} ${theme}`, probe);
      assert(probe.overflow <= 1, `no horizontal overflow on ${route} ${theme}`, probe.overflow);
      assert(probe.missingAlt === 0 && probe.brokenImages === 0, `images valid on ${route} ${theme}`, probe);
      assert(probe.duplicateIds === 0, `no duplicate ids on ${route} ${theme}`, probe.duplicateIds);
      assert(!probe.careerStats, `unconfirmed career statistics hidden on ${route} ${theme}`);
      assert(probe.theme === theme, `theme applied on ${route}`, probe.theme);
      const expectedStatus = route === '/missing-gate-route/' ? 404 : 200;
      assert((response && response.status()) === expectedStatus, `HTTP ${expectedStatus} for ${route}`, response && response.status());
      summary.checks.routeProbe.push({ route, theme, status: response && response.status(), ...probe });
    }
  }

  // Homepage truth, semantic project links, modal trap and preservation.
  await page.goto(url('/'), { waitUntil: 'networkidle' });
  const projectAnchors = await page.locator('a[href*="/work/"][aria-label^="View"]').count();
  assert(projectAnchors >= 4, 'homepage project previews use semantic links without duplicate controls', projectAnchors);
  const previewCopy = await page.locator('text=Prepare your project enquiry').count();
  assert(previewCopy === 0, 'modal copy hidden before opening', previewCopy);

  await page.getByRole('button', { name: /start a project/i }).first().click();
  const dialog = page.getByRole('dialog', { name: /prepare your project enquiry/i });
  await dialog.waitFor({ state: 'visible' });
  assert(await dialog.count() === 1, 'enquiry dialog visible with accessible name');
  const initialFocus = await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-label'));
  assert(initialFocus === 'Close enquiry preview', 'initial modal focus is explicit', initialFocus);
  await page.locator('#enquiry-name-home').fill('Gate User');
  await page.locator('#enquiry-message-home').fill('A project that must remain in memory.');
  for (let i = 0; i < 16; i++) await page.keyboard.press('Tab');
  const focusInside = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]');
    return Boolean(d && d.contains(document.activeElement));
  });
  assert(focusInside, 'repeated Tab remains trapped inside enquiry dialog');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.getByRole('button', { name: /start a project/i }).first().click();
  const preserved = await page.evaluate(() => ({
    name: document.querySelector('#enquiry-name-home')?.value,
    message: document.querySelector('#enquiry-message-home')?.value,
  }));
  assert(preserved.name === 'Gate User' && preserved.message.includes('remain in memory'), 'closing and reopening preserves entered enquiry information without browser storage', preserved);
  await page.locator('#enquiry-email-home').fill('invalid');
  await page.getByRole('button', { name: /check enquiry details/i }).click();
  const validation = await page.locator('text=Please enter a valid email address.').count();
  assert(validation >= 1, 'invalid email produces explicit validation error', validation);
  assert((await page.locator('#enquiry-name-home').inputValue()) === 'Gate User', 'validation failure preserves form data');
  await page.keyboard.press('Escape');

  // Contact mobile ordering and tablet header gutter.
  const widthsToCheck = [320, 360, 390, 430, 480, 768, 1024];
  summary.checks.contactMobile = [];
  for (const width of widthsToCheck) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url('/contact/'), { waitUntil: 'networkidle' });
    const probe = await page.evaluate(() => {
      const input = document.querySelector('#enquiry-name-home');
      const h1 = document.querySelector('h1');
      const r = input?.getBoundingClientRect();
      const h = h1?.getBoundingClientRect();
      return { inputTop: r?.top ?? 9999, h1Top: h?.top ?? 9999, viewport: innerWidth };
    });
    assert(probe.h1Top < probe.inputTop, `contact heading precedes form at ${width}px`, probe);
    if (width <= 480) assert(probe.inputTop < 844, `first contact form field inside first mobile viewport at ${width}px`, probe);
    summary.checks.contactMobile.push(probe);
  }

  summary.checks.header = [];
  for (const width of [767, 768, 820, 1023, 1024, 1100]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url('/'), { waitUntil: 'networkidle' });
    const probe = await page.evaluate(() => {
      const header = document.querySelector('header > div');
      const cta = Array.from(document.querySelectorAll('header a')).find((a) => a.textContent?.includes('Start a project') && getComputedStyle(a).display !== 'none');
      const menu = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
      const nav = document.querySelector('nav[aria-label="Primary navigation"]');
      return {
        viewport: innerWidth,
        ctaRightGap: cta ? innerWidth - cta.getBoundingClientRect().right : null,
        menuVisible: menu ? getComputedStyle(menu).display !== 'none' : false,
        desktopNavVisible: nav ? getComputedStyle(nav).display !== 'none' : false,
        headerOverflow: header ? header.scrollWidth - header.clientWidth : 0,
      };
    });
    const expectedGutter = width >= 1024 ? 40 : 32;
    if (probe.ctaRightGap !== null) assert(probe.ctaRightGap >= expectedGutter - 0.5, `header CTA respects gutter at ${width}px`, probe);
    assert(probe.headerOverflow <= 1, `header does not overflow at ${width}px`, probe);
    if (width < 1024) assert(probe.menuVisible && !probe.desktopNavVisible, `compact navigation active at ${width}px`, probe);
    if (width >= 1024) assert(!probe.menuVisible && probe.desktopNavVisible, `desktop navigation active at ${width}px`, probe);
    summary.checks.header.push(probe);
  }

  // Internal link integrity, including hash targets.
  const basePath = new URL(BASE).pathname.replace(/\/$/, '');
  const linkMap = new Map();
  for (const probe of summary.checks.routeProbe) {
    for (const href of probe.links || []) {
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http')) continue;
      if (!linkMap.has(href)) linkMap.set(href, new Set());
      linkMap.get(href).add(probe.route);
    }
  }
  const routeNames = new Set(ROUTES);
  let currentLinkPath = '';
  for (const [href, sources] of linkMap.entries()) {
    const parsed = new URL(href, BASE);
    let pathname = decodeURIComponent(parsed.pathname);
    if (basePath && pathname.startsWith(basePath)) pathname = pathname.slice(basePath.length) || '/';
    if (href.startsWith('#')) pathname = [...sources][0] || '/';
    if (!pathname.startsWith('/')) pathname = `/${pathname}`;
    if (!pathname.endsWith('/')) pathname += '/';
    const routeExists = routeNames.has(pathname);
    assert(routeExists, `internal link target exists: ${href}`, [...sources]);
    if (routeExists && parsed.hash) {
      if (currentLinkPath !== pathname) {
        await page.goto(url(pathname), { waitUntil: 'domcontentloaded' });
        currentLinkPath = pathname;
      }
      const id = decodeURIComponent(parsed.hash.slice(1));
      const exists = await page.waitForFunction(
        (h) => Boolean(document.getElementById(h)),
        id,
        { timeout: 10000 },
      ).then(() => true).catch(() => false);
      assert(exists, `internal hash target exists: ${href}`, { sources: [...sources], pathname, id });
    }
  }
  summary.checks.internalLinks = { unique: linkMap.size };

  // Theme persistence and browser history behavior.
  const historyContext = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const hp = await historyContext.newPage();
  await hp.goto(url('/'), { waitUntil: 'networkidle' });
  await hp.getByRole('button', { name: /switch to light mode/i }).first().click();
  await hp.reload({ waitUntil: 'domcontentloaded' });
  assert((await hp.evaluate(() => document.documentElement.dataset.theme)) === 'light', 'theme preference persists across reload');
  await hp.getByRole('link', { name: /^Work$/ }).first().click();
  await hp.waitForURL(/\/work\/$/);
  await hp.waitForLoadState('networkidle');
  await hp.locator('h1').waitFor({ state: 'visible' });
  assert((await hp.locator('h1').count()) === 1, 'browser navigation reaches work route');
  await hp.goBack({ waitUntil: 'domcontentloaded' });
  assert(hp.url().replace(/\/$/, '').endsWith('Agence-25-Website-Implementation') || hp.url().endsWith(':3000/') || hp.url().endsWith(':4174/Agence-25-Website-Implementation'), 'browser back returns to homepage', hp.url());
  await hp.goForward({ waitUntil: 'domcontentloaded' });
  assert(/\/work\/$/.test(hp.url()), 'browser forward returns to work route', hp.url());
  await historyContext.close();

  // Forward and reverse Hero-to-Work shared-card animation.
  const animContext = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const ap = await animContext.newPage();
  await ap.goto(url('/'), { waitUntil: 'networkidle' });
  await ap.waitForTimeout(1000);
  const measureCards = () => ap.evaluate(() => [...document.querySelectorAll('div.pointer-events-none.absolute.inset-0 > a')].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }));
  const initialCards = await measureCards();
  await ap.evaluate(() => {
    const grid = document.querySelector('#work .grid');
    window.scrollTo({ top: grid.getBoundingClientRect().top + scrollY - innerHeight * 0.44, behavior: 'instant' });
  });
  await ap.waitForTimeout(1200);
  const forwardCards = await measureCards();
  await ap.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await ap.waitForTimeout(1200);
  const reverseCards = await measureCards();
  const centerDistance = (a, b) => Math.hypot((a.x + a.w / 2) - (b.x + b.w / 2), (a.y + a.h / 2) - (b.y + b.h / 2));
  const meanDistance = (a, b) => a.reduce((sum, card, i) => sum + centerDistance(card, b[i]), 0) / Math.max(1, a.length);
  const animationProbe = {
    count: initialCards.length,
    forwardMeanDistance: meanDistance(forwardCards, initialCards),
    reverseMeanDistance: meanDistance(reverseCards, initialCards)
  };
  assert(animationProbe.count === 4, 'desktop interactive homepage exposes exactly four moving project previews', animationProbe);
  assert(animationProbe.forwardMeanDistance > 300, 'Hero-to-Work forward animation measurably moves project cards', animationProbe);
  assert(animationProbe.reverseMeanDistance < 10, 'Hero-to-Work reverse animation restores project cards', animationProbe);
  summary.checks.heroAnimation = animationProbe;
  await animContext.close();

  // Process connector node inventory.
  const proc = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const pp = await proc.newPage();
  await pp.goto(url('/process/'), { waitUntil: 'networkidle' });
  const processCount = await pp.locator('[data-process-step]').count();
  assert(processCount === 5, 'process page exposes exactly five connector nodes', processCount);
  summary.checks.processNodes = processCount;
  await proc.close();

  // Reduced motion and no-WebGL fallbacks.
  const reduced = await browser.newContext({ viewport: { width: 1440, height: 950 }, reducedMotion: 'reduce' });
  const rp = await reduced.newPage();
  await rp.goto(url('/'), { waitUntil: 'networkidle' });
  const reducedProbe = await rp.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    workImages: document.querySelectorAll('#work img').length,
    h1: document.querySelectorAll('h1').length,
  }));
  assert(reducedProbe.canvases === 0, 'reduced motion does not mount WebGL canvas', reducedProbe);
  assert(reducedProbe.workImages === 4, 'reduced motion exposes exactly four static project previews', reducedProbe);
  await reduced.close();

  // Responsive evidence matrix for the homepage in both themes.
  const shotDir = path.join(OUT, 'screenshots');
  fs.mkdirSync(shotDir, { recursive: true });
  for (const theme of ['dark', 'light']) {
    for (const width of WIDTHS) {
      const c = await browser.newContext({ viewport: { width, height: 950 } });
      const p = await c.newPage();
      await p.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      await p.goto(url('/'), { waitUntil: 'networkidle' });
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert(overflow <= 1, `homepage width matrix overflow ${width}px ${theme}`, overflow);
      if ([390,768,1024,1440].includes(width)) await p.screenshot({ path: path.join(shotDir, `home-${width}-${theme}.jpg`), type: 'jpeg', quality: 82, fullPage: false });
      await c.close();
    }
  }

  assert(consoleErrors.length === 0, 'no browser console errors during acceptance gate', consoleErrors.slice(0, 5));
  assert(pageErrors.length === 0, 'no page errors during acceptance gate', pageErrors.slice(0, 5));
  if (process.env.GATE_SELFTEST === '1') failures.push({ message: 'controlled self-test failure' });

  summary.checks.consoleErrors = consoleErrors;
  summary.checks.pageErrors = pageErrors;
  summary.pass = failures.length === 0;
  fs.writeFileSync(path.join(OUT, 'acceptance-gate-report.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify({ pass: summary.pass, failureCount: failures.length, failures }, null, 2));
  await browser.close();
  if (!summary.pass) process.exit(1);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
