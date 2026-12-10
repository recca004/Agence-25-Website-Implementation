const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const HOSTED = (process.env.HOSTED_URL || 'https://recca004.github.io/Agence-25-Website-Implementation').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'impeccable', 'audit');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'screenshots'), { recursive: true });

const routes = ['/', '/about/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/work/samaritains-fribourg/', '/work/lia-noble/', '/work/ecrin-du-felin/', '/services/', '/services/web-design/', '/services/online-booking/', '/services/e-commerce/', '/services/ai-automation/', '/services/website-care/', '/process/', '/contact/', '/privacy-policy/', '/legal-notice/'];
const auditRoutes = [...routes, '/impeccable-missing-route/'];
const widths = [390, 768, 1024, 1440];
const themes = ['dark', 'light'];
const routeSet = new Set(routes);

function safeName(route) {
  return route === '/' ? 'home' : route.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '__');
}

async function pageInventory(page) {
  return page.evaluate(() => {
    const text = (el) => (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ');
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
    };
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible).map((el) => ({ level: Number(el.tagName.slice(1)), text: text(el).slice(0, 100), id: el.id || '' }));
    const headingSkips = [];
    let previous = 0;
    for (const h of headings) {
      if (previous && h.level > previous + 1) headingSkips.push({ from: previous, to: h.level, text: h.text });
      previous = h.level;
    }
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const controls = [...document.querySelectorAll('a[href],button,input,select,textarea,[role="button"],[tabindex]')].filter(visible).map((el) => {
      const r = el.getBoundingClientRect();
      const label = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || text(el) || el.getAttribute('value') || el.getAttribute('placeholder') || '';
      const inlineText = el.tagName === 'A' && Boolean(el.closest('p,li,td,dd,span')) && getComputedStyle(el).display === 'inline';
      return { tag: el.tagName.toLowerCase(), type: el.getAttribute('type') || '', label: label.slice(0, 90), width: Math.round(r.width * 10) / 10, height: Math.round(r.height * 10) / 10, inlineText, href: el.getAttribute('href') || '' };
    });
    const smallTargets = controls.filter((c) => c.width > 0 && c.height > 0 && !c.inlineText && (c.width < 24 || c.height < 24)).slice(0, 30);
    const compactTargets = controls.filter((c) => c.width > 0 && c.height > 0 && !c.inlineText && c.height < 44).slice(0, 30);
    const fields = [...document.querySelectorAll('input,select,textarea')].filter(visible).map((el) => {
      const id = el.id;
      const labelled = Boolean((id && document.querySelector(`label[for="${CSS.escape(id)}"]`)) || el.closest('label') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby'));
      return { tag: el.tagName.toLowerCase(), type: el.getAttribute('type') || '', name: el.getAttribute('name') || '', id, labelled, required: el.required, autocomplete: el.getAttribute('autocomplete') || '' };
    });
    const imgs = [...document.querySelectorAll('img')].filter(visible).map((img) => {
      const r = img.getBoundingClientRect();
      return { src: img.currentSrc || img.src, altPresent: img.hasAttribute('alt'), alt: img.getAttribute('alt') || '', loading: img.loading || 'eager', width: Math.round(r.width), height: Math.round(r.height), naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight, complete: img.complete };
    });
    const links = [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.getAttribute('href'), text: text(a).slice(0, 100), aria: a.getAttribute('aria-label') || '' }));
    const resourceEntries = performance.getEntriesByType('resource').map((r) => ({ name: r.name, type: r.initiatorType, transferSize: r.transferSize || 0, encodedBodySize: r.encodedBodySize || 0, decodedBodySize: r.decodedBodySize || 0 }));
    const byType = {};
    for (const r of resourceEntries) {
      byType[r.type] = byType[r.type] || { count: 0, transferSize: 0, encodedBodySize: 0, decodedBodySize: 0 };
      byType[r.type].count += 1;
      byType[r.type].transferSize += r.transferSize;
      byType[r.type].encodedBodySize += r.encodedBodySize;
      byType[r.type].decodedBodySize += r.decodedBodySize;
    }
    const meta = {};
    for (const m of document.querySelectorAll('meta[name],meta[property]')) meta[m.getAttribute('name') || m.getAttribute('property')] = m.getAttribute('content') || '';
    const clsEntries = performance.getEntriesByType('layout-shift').map((e) => e.value);
    return {
      title: document.title,
      meta,
      lang: document.documentElement.lang,
      theme: document.documentElement.dataset.theme || '',
      colorScheme: getComputedStyle(document.documentElement).colorScheme,
      h1Count: headings.filter((h) => h.level === 1).length,
      headings: headings.slice(0, 80),
      headingSkips,
      landmarks: {
        header: document.querySelectorAll('header').length,
        nav: document.querySelectorAll('nav').length,
        main: document.querySelectorAll('main').length,
        footer: document.querySelectorAll('footer').length,
      },
      duplicateIds,
      controlsCount: controls.length,
      smallTargets,
      compactTargets,
      fields,
      unlabeledFields: fields.filter((f) => !f.labelled),
      imgs,
      missingAlt: imgs.filter((i) => !i.altPresent),
      links,
      buttonsWithoutNames: [...document.querySelectorAll('button')].filter((b) => visible(b) && !text(b) && !b.getAttribute('aria-label') && !b.getAttribute('aria-labelledby')).length,
      linksWithoutNames: [...document.querySelectorAll('a[href]')].filter((a) => visible(a) && !text(a) && !a.getAttribute('aria-label') && !a.getAttribute('aria-labelledby')).length,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      canvasCount: document.querySelectorAll('canvas').length,
      svgCount: document.querySelectorAll('svg').length,
      resources: byType,
      resourceEntriesCount: resourceEntries.length,
      clsApprox: clsEntries.reduce((a, b) => a + b, 0),
      bodyTextLength: (document.body.innerText || '').length,
    };
  });
}

async function contrastSample(page) {
  return page.evaluate(() => {
    const parse = (value) => {
      const m = value && value.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const parts = m[1].split(',').map((x) => parseFloat(x));
      if (parts.length < 3) return null;
      return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
    };
    const lum = ({ r, g, b }) => {
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => {
      const l1 = lum(a), l2 = lum(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const visibleText = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && (el.innerText || '').trim().length > 0;
    };
    const bgFor = (el) => {
      let cur = el;
      while (cur && cur !== document.documentElement) {
        const c = parse(getComputedStyle(cur).backgroundColor);
        if (c && c.a > 0.85) return c;
        cur = cur.parentElement;
      }
      return parse(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
    };
    const els = [...document.querySelectorAll('p,li,a,button,h1,h2,h3,h4,label,input,textarea,select,dt,dd,small')].filter(visibleText).slice(0, 500);
    const rows = [];
    for (const el of els) {
      const cs = getComputedStyle(el);
      const fg = parse(cs.color);
      const bg = bgFor(el);
      if (!fg || !bg) continue;
      const fontSize = parseFloat(cs.fontSize);
      const weight = parseInt(cs.fontWeight, 10) || 400;
      const large = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
      const min = large ? 3 : 4.5;
      const cr = ratio(fg, bg);
      if (cr < min) rows.push({ tag: el.tagName.toLowerCase(), text: (el.innerText || el.value || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 80), ratio: Math.round(cr * 100) / 100, min, fontSize, weight, color: cs.color, background: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})` });
    }
    return rows.slice(0, 80);
  });
}

async function measureHeaderFooter(page) {
  return page.evaluate(() => {
    const q = (sel) => document.querySelector(sel)?.getBoundingClientRect();
    const header = q('header');
    const footer = q('footer');
    const cta = [...document.querySelectorAll('header a')].find((a) => (a.textContent || '').includes('Start a project'))?.getBoundingClientRect();
    return {
      header: header ? { width: header.width, height: header.height } : null,
      footer: footer ? { width: footer.width, height: footer.height } : null,
      ctaRight: cta ? cta.right : null,
      viewport: innerWidth,
      ctaBeyondViewport: cta ? cta.right > innerWidth : false,
      ctaInRightGutter: cta ? innerWidth - cta.right : null,
    };
  });
}

async function probeInteractions(browser, R) {
  // Keyboard first focus and skip link.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.keyboard.press('Tab');
    R.keyboard.firstTab = await page.evaluate(() => {
      const el = document.activeElement;
      const cs = el ? getComputedStyle(el) : null;
      const r = el?.getBoundingClientRect();
      return { tag: el?.tagName, text: el?.textContent?.trim().slice(0, 80), outline: cs?.outline, boxShadow: cs?.boxShadow, width: r?.width, height: r?.height, visible: Boolean(r && r.width > 0 && r.height > 0) };
    });
    await context.close();
  }

  // Mobile menu keyboard activation and Escape behavior.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const trigger = page.getByLabel('Open navigation menu');
    await trigger.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(180);
    R.keyboard.mobileMenuAfterEnter = await page.evaluate(() => ({ expanded: document.querySelector('[aria-controls="mobile-nav-drawer"]')?.getAttribute('aria-expanded'), drawerVisible: Boolean(document.querySelector('#mobile-nav-drawer')?.getBoundingClientRect().height) }));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(180);
    R.keyboard.mobileMenuAfterEscape = await page.evaluate(() => ({ expanded: document.querySelector('[aria-controls="mobile-nav-drawer"]')?.getAttribute('aria-expanded'), active: document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.trim() }));
    await context.close();
  }

  // Accordion keyboard interaction.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(BASE + '/services/', { waitUntil: 'domcontentloaded' });
    const btn = page.locator('[aria-controls^="accordion-panel"], button[aria-expanded]').first();
    await btn.focus();
    const before = await btn.getAttribute('aria-expanded');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(180);
    const after = await btn.getAttribute('aria-expanded');
    R.keyboard.accordion = { before, after, toggled: before !== after };
    await context.close();
  }

  // Modal focus, dirty-state preservation, close/reopen and focus restoration.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const open = page.locator('button').filter({ hasText: /Start a project/i }).first();
    await open.focus();
    const openerLabel = await page.evaluate(() => document.activeElement?.textContent?.trim());
    await page.keyboard.press('Enter');
    await page.waitForTimeout(250);
    const dialog = page.locator('[role="dialog"]');
    R.modal.opened = await dialog.count();
    R.modal.initialFocus = await page.evaluate(() => ({ tag: document.activeElement?.tagName, label: document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.trim(), insideDialog: Boolean(document.activeElement?.closest('[role="dialog"]')) }));
    await page.locator('input').first().fill('Audit User');
    await page.locator('textarea').first().fill('This dirty modal text should not be lost accidentally.');
    const tabSequence = [];
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Tab');
      tabSequence.push(await page.evaluate(() => ({ tag: document.activeElement?.tagName, text: (document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label') || '').trim().slice(0, 40), inside: Boolean(document.activeElement?.closest('[role="dialog"]')) })));
    }
    R.modal.tabSequence = tabSequence;
    R.modal.focusLeftDialog = tabSequence.some((x) => !x.inside);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(180);
    R.modal.focusAfterEscape = await page.evaluate(() => ({ tag: document.activeElement?.tagName, text: document.activeElement?.textContent?.trim().slice(0, 60), openerFocused: (document.activeElement?.textContent || '').includes('Start a project') }));
    const opener = page.locator('button').filter({ hasText: /Start a project/i }).first();
    await opener.click();
    await page.waitForTimeout(200);
    R.modal.valuesAfterReopen = await page.evaluate(() => ({ firstInput: document.querySelector('[role="dialog"] input')?.value || '', firstTextarea: document.querySelector('[role="dialog"] textarea')?.value || '' }));
    await page.screenshot({ path: path.join(OUT, 'screenshots', 'modal-after-reopen-1440-dark.jpg'), type: 'jpeg', quality: 82 });
    await context.close();
  }

  // Validation and local submit state.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
    const page = await context.newPage();
    await page.goto(BASE + '/contact/', { waitUntil: 'domcontentloaded' });
    await page.locator('form button[type="submit"]').click();
    await page.waitForTimeout(150);
    R.form.invalidSubmit = await page.evaluate(() => ({ errorTextCount: [...document.querySelectorAll('[id^="enquiry-"][id$="-err-contact"],form p')].filter((el) => /please|valid/i.test(el.textContent || '')).length, ariaInvalidCount: document.querySelectorAll('[aria-invalid="true"]').length, valuesPreservedAfterInvalid: Boolean(document.querySelector('form')) }));
    await page.locator('input').first().fill('Audit User');
    await page.locator('input[type="email"]').first().fill('audit@example.com');
    await page.locator('textarea').first().fill('Audit message long enough to validate the preview state.');
    await page.locator('form button[type="submit"]').click();
    await page.waitForTimeout(500);
    R.form.validPreview = await page.evaluate(() => ({ checkedVisible: (document.body.innerText || '').includes('Preview details checked'), previewNotice: (document.body.innerText || '').includes('No enquiry has been transmitted'), formsRemaining: document.querySelectorAll('form').length, networklessSuccess: true }));
    await page.screenshot({ path: path.join(OUT, 'screenshots', 'contact-validation-preview-1440-dark.jpg'), type: 'jpeg', quality: 82 });
    await context.close();
  }

  // Reduced motion.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    R.reducedMotion = await page.evaluate(() => ({
      canvasCount: document.querySelectorAll('canvas').length,
      particleAnimation: document.querySelector('.particle-field-motion') ? getComputedStyle(document.querySelector('.particle-field-motion')).animationName : 'missing',
      movingLayerVisible: Boolean([...document.querySelectorAll('div.pointer-events-none.absolute.inset-0')].find((el) => el.className.includes('lg:block') && getComputedStyle(el).display !== 'none')),
      workImages: document.querySelectorAll('#work img').length,
      h1Visible: Boolean(document.querySelector('h1')?.getBoundingClientRect().height),
    }));
    await page.screenshot({ path: path.join(OUT, 'screenshots', 'home-reduced-motion-1440-dark.jpg'), type: 'jpeg', quality: 82 });
    await context.close();
  }

  // Theme toggle persistence and live token switch.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.getByLabel('Switch to light mode').click();
    await page.waitForTimeout(160);
    R.theme.afterToggle = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, colorScheme: getComputedStyle(document.documentElement).colorScheme, stored: localStorage.getItem('agence25-theme') }));
    await page.reload({ waitUntil: 'domcontentloaded' });
    R.theme.afterReload = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, colorScheme: getComputedStyle(document.documentElement).colorScheme, stored: localStorage.getItem('agence25-theme') }));
    await context.close();
  }
}

async function probeHostedPerformance(browser, R) {
  R.hostedPerformance = {};
  for (const route of ['/', '/services/', '/services/e-commerce/', '/work/', '/contact/']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
    const page = await context.newPage();
    const responses = [];
    page.on('response', async (res) => {
      try {
        const req = res.request();
        if (['document', 'script', 'stylesheet', 'image', 'font'].includes(req.resourceType())) {
          const headers = await res.allHeaders().catch(() => ({}));
          responses.push({ url: res.url(), type: req.resourceType(), status: res.status(), contentLength: Number(headers['content-length'] || 0), encoding: headers['content-encoding'] || '' });
        }
      } catch (_) {}
    });
    const started = Date.now();
    const resp = await page.goto(HOSTED + route, { waitUntil: 'networkidle', timeout: 45000 });
    const elapsed = Date.now() - started;
    await page.waitForTimeout(300);
    const perf = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] || {};
      const paints = Object.fromEntries(performance.getEntriesByType('paint').map((p) => [p.name, p.startTime]));
      const resources = performance.getEntriesByType('resource').map((r) => ({ name: r.name, type: r.initiatorType, transferSize: r.transferSize || 0, encodedBodySize: r.encodedBodySize || 0, decodedBodySize: r.decodedBodySize || 0 }));
      const sum = (type, key) => resources.filter((r) => r.type === type).reduce((a, r) => a + r[key], 0);
      return { nav: { domContentLoaded: nav.domContentLoadedEventEnd, load: nav.loadEventEnd, transferSize: nav.transferSize, encodedBodySize: nav.encodedBodySize, decodedBodySize: nav.decodedBodySize }, paints, resources, totals: { scriptTransfer: sum('script', 'transferSize'), scriptEncoded: sum('script', 'encodedBodySize'), scriptDecoded: sum('script', 'decodedBodySize'), cssTransfer: sum('css', 'transferSize'), imageTransfer: sum('img', 'transferSize'), fontTransfer: sum('font', 'transferSize'), allTransfer: resources.reduce((a, r) => a + r.transferSize, 0) } };
    });
    R.hostedPerformance[route] = { status: resp?.status(), elapsedNetworkIdle: elapsed, responses, perf };
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const R = { generatedAt: new Date().toISOString(), base: BASE, routes: {}, responsive: {}, keyboard: {}, modal: {}, form: {}, theme: {}, links: {}, errors: [], consoleErrors: [] };

  for (const route of auditRoutes) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    page.on('pageerror', (e) => R.errors.push(`${route}:${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') R.consoleErrors.push(`${route}:${m.text()}`); });
    const response = await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 40000 });
    await page.waitForTimeout(260);
    const inv = await pageInventory(page);
    inv.status = response?.status() || 0;
    inv.contrastViolationsApprox = await contrastSample(page);
    inv.headerFooter = await measureHeaderFooter(page);
    R.routes[route] = inv;
    if (['/', '/services/', '/contact/', '/work/', '/process/', '/impeccable-missing-route/'].includes(route)) {
      await page.screenshot({ path: path.join(OUT, 'screenshots', `${safeName(route)}-1440-dark.jpg`), type: 'jpeg', quality: 82 });
    }
    await context.close();
  }

  for (const width of widths) {
    for (const theme of themes) {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 950 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await page.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(250);
      R.responsive[`home-${width}-${theme}`] = { overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), headerFooter: await measureHeaderFooter(page), theme: await page.evaluate(() => document.documentElement.dataset.theme), colorScheme: await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme) };
      if (theme === 'dark') await page.screenshot({ path: path.join(OUT, 'screenshots', `home-${width}-${theme}.jpg`), type: 'jpeg', quality: 82 });
      await context.close();
    }
  }

  await probeInteractions(browser, R);

  // Internal link scan across rendered pages.
  const hrefs = new Map();
  for (const [route, inv] of Object.entries(R.routes)) {
    for (const link of inv.links || []) {
      if (!link.href || link.href.startsWith('http') || link.href.startsWith('mailto:') || link.href.startsWith('tel:')) continue;
      const key = link.href;
      if (!hrefs.has(key)) hrefs.set(key, []);
      hrefs.get(key).push(route);
    }
  }
  const linkContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const linkPage = await linkContext.newPage();
  const targetCache = new Map();
  let currentLinkPath = '';
  for (const [href, sources] of hrefs.entries()) {
    const clean = href.split('?')[0];
    const [pathPart, hash] = clean.split('#');
    const normalizedPath = pathPart === '' ? (sources[0] || '/') : (pathPart.endsWith('/') ? pathPart : pathPart + '/');
    const baselessPath = normalizedPath.replace(/^\/Agence-25-Website-Implementation/, '') || '/';
    const exists = routeSet.has(baselessPath) || baselessPath === '/';
    let status = 0;
    let hashExists = true;
    if (exists) {
      if (!targetCache.has(baselessPath)) {
        const resp = await linkPage.goto(BASE + baselessPath, { waitUntil: 'networkidle', timeout: 25000 }).catch(() => null);
        targetCache.set(baselessPath, resp?.status() || 0);
        currentLinkPath = baselessPath;
        await linkPage.waitForTimeout(150);
      }
      status = targetCache.get(baselessPath);
      if (hash) {
        if (currentLinkPath !== baselessPath) {
          await linkPage.goto(BASE + baselessPath, { waitUntil: 'domcontentloaded', timeout: 25000 }).catch(() => null);
          currentLinkPath = baselessPath;
        }
        hashExists = await linkPage.waitForFunction(
          (h) => Boolean(document.getElementById(h) || document.querySelector(`[name="${CSS.escape(h)}"]`)),
          hash,
          { timeout: 10000 },
        ).then(() => true).catch(() => false);
      }
    }
    R.links[href] = { sources: [...new Set(sources)], normalizedPath: baselessPath, routeExists: exists, status, hashExists };
  }
  await linkContext.close();

  // WebGL-disabled fallback probe.
  {
    const browserNoGL = await chromium.launch({ headless: true, args: ['--disable-webgl', '--disable-webgl2'] });
    const context = await browserNoGL.newContext({ viewport: { width: 1440, height: 950 } });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (e) => pageErrors.push(e.message));
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 40000 });
    await page.waitForTimeout(600);
    R.webglDisabled = await page.evaluate(() => ({ canvasCount: document.querySelectorAll('canvas').length, h1Count: document.querySelectorAll('h1').length, copyVisible: (document.body.innerText || '').includes('We build websites'), workImages: document.querySelectorAll('#work img').length }));
    R.webglDisabled.pageErrors = pageErrors;
    await page.screenshot({ path: path.join(OUT, 'screenshots', 'home-webgl-disabled-1440-dark.jpg'), type: 'jpeg', quality: 82 });
    await browserNoGL.close();
  }

  await probeHostedPerformance(browser, R);
  await browser.close();

  fs.writeFileSync(path.join(OUT, 'technical-audit-report.json'), JSON.stringify(R, null, 2));
  console.log(JSON.stringify({
    routes: Object.keys(R.routes).length,
    pageErrors: R.errors.length,
    consoleErrors: R.consoleErrors.length,
    unlabeledFields: Object.values(R.routes).reduce((a, r) => a + (r.unlabeledFields?.length || 0), 0),
    missingAlt: Object.values(R.routes).reduce((a, r) => a + (r.missingAlt?.length || 0), 0),
    contrastViolationsApprox: Object.values(R.routes).reduce((a, r) => a + (r.contrastViolationsApprox?.length || 0), 0),
    modalFocusLeftDialog: R.modal.focusLeftDialog,
    modalValuesAfterReopen: R.modal.valuesAfterReopen,
    linkFailures: Object.entries(R.links).filter(([, v]) => !v.routeExists || (v.status && v.status >= 400) || !v.hashExists).map(([k]) => k),
  }, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
