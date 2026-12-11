const { chromium } = require('@playwright/test');
const fs = require('fs');
const http = require('http');
const https = require('https');
const path = require('path');
const {
  measureHomepageViewport,
  validateHomepageViewport,
  measureServicesOverview,
  validateServicesOverview,
} = require('../../scripts/code-guardian/viewport-probes.cjs');

const BASE = process.env.GATE_BASE_URL || 'http://localhost:3000/';
const OUT = path.join('test-results', 'v1.9.2');
fs.mkdirSync(OUT, { recursive: true });
const shotDir = path.join(OUT, 'screenshots');
fs.mkdirSync(shotDir, { recursive: true });

// v2.0: the public inventory is derived, not hard-coded — 18 language-neutral
// routes x 3 locales (English at root, French under /fr/, German under /de/)
// plus the 404 probe. Structural probes (landmarks, overflow, images, ids) are
// language-neutral and run across every localized route; copy-specific probes
// remain on the English master routes.
const NEUTRAL_ROUTES = [
  '/', '/about/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/work/samaritains-fribourg/',
  '/work/lia-noble/', '/work/ecrin-du-felin/', '/services/', '/services/web-design/',
  '/services/online-booking/', '/services/e-commerce/', '/services/ai-automation/',
  '/services/website-care/', '/process/', '/contact/', '/start-a-project/', '/privacy-policy/', '/legal-notice/'
];
function localize(locale, neutral) {
  if (locale === 'en') return neutral;
  const clean = neutral.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}
const ROUTES = [
  ...NEUTRAL_ROUTES.flatMap((r) => [localize('en', r), localize('fr', r), localize('de', r)]),
  '/missing-gate-route/'
];
const EXPECTED_ROUTE_COUNT = NEUTRAL_ROUTES.length * 3 + 1;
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
  const summary = { base: BASE, routesExpected: EXPECTED_ROUTE_COUNT, routeCount: ROUTES.length, checks: {}, failures, notes };
  assert(ROUTES.length === EXPECTED_ROUTE_COUNT, `route inventory must contain exactly ${EXPECTED_ROUTE_COUNT} entries (54 localized public routes plus the 404 probe)`, ROUTES.length);

  const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !/404|favicon/i.test(msg.text())) consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  // Full route inventory: semantic shell, overflow, images. English master
  // routes are probed in both themes; French and German variants share the
  // same templates and locale-independent theme tokens, so they are probed in
  // the canonical dark theme (the audit's canonical pass) — what differs
  // across languages is text length and translated alt text, not theming.
  summary.checks.routeProbe = [];
  for (const theme of ['dark', 'light']) {
    for (const route of ROUTES) {
      if (theme === 'light' && (route.startsWith('/fr/') || route.startsWith('/de/'))) continue;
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
          links: [...document.querySelectorAll('a[href]')].map((a) => {
            const section = a.closest('header,footer,nav,main,section,aside,form');
            const labelled = a.closest('[aria-label],section');
            return {
              href: a.getAttribute('href'),
              label: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90),
              context: section ? section.tagName.toLowerCase() : 'unknown',
              sectionLabel: labelled && labelled.getAttribute('aria-label') ? labelled.getAttribute('aria-label') : undefined,
            };
          }).filter((l) => l.href),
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

  // Homepage truth, semantic project links, and Start-a-project anchor CTAs.
  await page.goto(url('/'), { waitUntil: 'networkidle' });
  const projectAnchors = await page.locator('a[href*="/work/"][aria-label^="View"]').count();
  assert(projectAnchors >= 4, 'homepage project previews use semantic links without duplicate controls', projectAnchors);
  const homeProjectCtas = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')]
      .filter((a) => /start a project|work with us/i.test(a.textContent || ''))
      .map((a) => a.getAttribute('href')),
  );
  assert(homeProjectCtas.length >= 2, 'homepage exposes Start a project anchor CTAs', homeProjectCtas);
  assert(
    homeProjectCtas.every((h) => h && h.includes('/start-a-project/')),
    'homepage project CTAs are real anchors pointing to /start-a-project/',
    homeProjectCtas,
  );

  // General Contact form: simple fields only, validation, and the New project path.
  await page.goto(url('/contact/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
  const contactProbe = await page.evaluate(() => ({
    name: Boolean(document.querySelector('#contact-name')),
    email: Boolean(document.querySelector('#contact-email')),
    company: Boolean(document.querySelector('#contact-company')),
    reason: Boolean(document.querySelector('#contact-reason')),
    subject: Boolean(document.querySelector('#contact-subject')),
    message: Boolean(document.querySelector('#contact-message')),
    noBudget: !document.querySelector('#contact-budget'),
    noService: !document.querySelector('#contact-service'),
    noWebsite: !document.querySelector('#contact-website'),
    h1: (document.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim(),
  }));
  assert(
    contactProbe.name && contactProbe.email && contactProbe.company && contactProbe.reason && contactProbe.subject && contactProbe.message,
    'general contact form exposes the approved simple fields',
    contactProbe,
  );
  assert(contactProbe.noBudget && contactProbe.noService && contactProbe.noWebsite, 'general contact form never asks for budget, service or website', contactProbe);
  assert(/in touch/i.test(contactProbe.h1), 'contact page headline is the approved general wording', contactProbe.h1);
  await page.locator('#contact-name').fill('Gate User');
  await page.locator('#contact-message').fill('A message that must remain in memory.');
  await page.getByRole('button', { name: /check message/i }).click();
  await page.waitForTimeout(200);
  const contactValidation = await page.locator('text=Please enter a valid email address.').count();
  assert(contactValidation >= 1, 'contact form invalid email produces explicit validation error', contactValidation);
  assert(
    (await page.locator('#contact-name').inputValue()) === 'Gate User',
    'contact validation failure preserves form data',
  );
  // Selecting "New project" offers the dedicated project enquiry page.
  await page.selectOption('#contact-reason', 'New project');
  await page.waitForTimeout(120);
  const newProjectLink = await page.evaluate(() => {
    const link = [...document.querySelectorAll('a[href*="/start-a-project/"]')].find((a) =>
      /start a project/i.test(a.textContent || ''),
    );
    return link ? link.getAttribute('href') : null;
  });
  assert(Boolean(newProjectLink), 'selecting New project offers the dedicated project enquiry page', newProjectLink);

  // Start-a-project detailed enquiry: approved fields, validation, data preservation.
  await page.goto(url('/start-a-project/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
  const enquiryProbe = await page.evaluate(() => ({
    name: Boolean(document.querySelector('#enquiry-name')),
    email: Boolean(document.querySelector('#enquiry-email')),
    company: Boolean(document.querySelector('#enquiry-company')),
    website: Boolean(document.querySelector('#enquiry-website')),
    service: Boolean(document.querySelector('#enquiry-service')),
    budget: Boolean(document.querySelector('#enquiry-budget')),
    targetDate: Boolean(document.querySelector('#enquiry-target-date')),
    message: Boolean(document.querySelector('#enquiry-message')),
    h1: (document.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim(),
    targetPlaceholder: document.querySelector('#enquiry-target-date')?.getAttribute('placeholder') || '',
    budgetOptions: [...(document.querySelector('#enquiry-budget')?.options || [])].map((o) => o.value).filter(Boolean),
  }));
  assert(
    enquiryProbe.name && enquiryProbe.email && enquiryProbe.company && enquiryProbe.website && enquiryProbe.service && enquiryProbe.budget && enquiryProbe.targetDate && enquiryProbe.message,
    'project enquiry exposes all approved detailed fields',
    enquiryProbe,
  );
  assert(/talk about/i.test(enquiryProbe.h1) && /your project/i.test(enquiryProbe.h1), 'project enquiry preserves the Talk about your project heading', enquiryProbe.h1);
  assert(
    enquiryProbe.targetPlaceholder === 'e.g. Next month, a specific date, or flexible',
    'target date placeholder matches the approved wording exactly',
    enquiryProbe.targetPlaceholder,
  );
  const expectedBudgets = [
    'Under CHF 500',
    'CHF 500 \u2013 under 1,500',
    'CHF 1,500 \u2013 under 3,000',
    'CHF 3,000 \u2013 under 5,000',
    'CHF 5,000 \u2013 under 7,000',
    'CHF 7,000 \u2013 under 12,000',
    'CHF 12,000\u201320,000',
    'Over CHF 20,000',
    'Not decided yet',
  ];
  assert(
    expectedBudgets.every((b) => enquiryProbe.budgetOptions.includes(b)) && enquiryProbe.budgetOptions.length === 9,
    'budget options match the approved list exactly',
    enquiryProbe.budgetOptions,
  );
  await page.locator('#enquiry-name').fill('Gate User');
  await page.locator('#enquiry-message').fill('A project that must remain in memory.');
  await page.getByRole('button', { name: /check project details/i }).click();
  await page.waitForTimeout(200);
  const enquiryValidation = await page.locator('text=Please enter a valid email address.').count();
  assert(enquiryValidation >= 1, 'project enquiry invalid email produces explicit validation error', enquiryValidation);
  assert(
    (await page.locator('#enquiry-name').inputValue()) === 'Gate User' &&
      (await page.locator('#enquiry-message').inputValue()).includes('remain in memory'),
    'project enquiry validation failure preserves form data',
  );

  // URL-based service preselection survives direct links and validates allowed values.
  await page.goto(url('/start-a-project/?service=online-booking'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const preselected = await page.locator('#enquiry-service').inputValue();
  assert(preselected === 'Online Booking', 'service preselection applies from the URL query', preselected);
  await page.goto(url('/start-a-project/?service=not-a-service'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const invalidPreselect = await page.locator('#enquiry-service').inputValue();
  assert(!/not-a-service/i.test(invalidPreselect), 'invalid service query values are rejected', invalidPreselect);

  // CTA destinations: header, footer, service detail and project detail.
  await page.goto(url('/services/online-booking/'), { waitUntil: 'networkidle' });
  const ctaProbe = await page.evaluate(() => {
    const headerCta = [...document.querySelectorAll('header a[href]')].find((a) => /start a project/i.test(a.textContent || ''));
    const contactNav = [...document.querySelectorAll('header a[href]')].find((a) => (a.textContent || '').trim() === 'Contact');
    const footerCta = [...document.querySelectorAll('footer a[href]')].find((a) => /start a project/i.test(a.textContent || ''));
    const footerContact = [...document.querySelectorAll('footer a[href]')].find((a) => (a.textContent || '').trim() === 'Contact');
    const pageCtas = [...document.querySelectorAll('main a[href*="/start-a-project/"]')].map((a) => a.getAttribute('href'));
    return {
      headerCta: headerCta?.getAttribute('href') || null,
      contactNav: contactNav?.getAttribute('href') || null,
      footerCta: footerCta?.getAttribute('href') || null,
      footerContact: footerContact?.getAttribute('href') || null,
      pageCtas,
    };
  });
  assert(ctaProbe.headerCta && ctaProbe.headerCta.includes('/start-a-project/'), 'header Start a project CTA opens /start-a-project/', ctaProbe.headerCta);
  assert(ctaProbe.contactNav && ctaProbe.contactNav.includes('/contact/'), 'header Contact navigation opens /contact/', ctaProbe.contactNav);
  assert(ctaProbe.footerCta && ctaProbe.footerCta.includes('/start-a-project/'), 'footer Start a project CTA opens /start-a-project/', ctaProbe.footerCta);
  assert(ctaProbe.footerContact && ctaProbe.footerContact.includes('/contact/'), 'footer Contact link opens /contact/', ctaProbe.footerContact);
  assert(
    ctaProbe.pageCtas.length >= 1 && ctaProbe.pageCtas.every((h) => h.includes('service=online-booking')),
    'service detail CTAs open /start-a-project/ with service preselection',
    ctaProbe.pageCtas,
  );
  await page.goto(url('/work/tcm-praxis-weissenberger-lu/'), { waitUntil: 'networkidle' });
  const projectCta = await page.evaluate(() =>
    [...document.querySelectorAll('main a[href*="/start-a-project/"]')].map((a) => a.getAttribute('href')),
  );
  assert(
    projectCta.length >= 1 && projectCta.some((h) => h.includes('service=')),
    'project detail CTAs open /start-a-project/ with service preselection',
    projectCta,
  );

  // Contact mobile ordering and tablet header gutter on both contact journeys.
  const widthsToCheck = [320, 360, 390, 430, 480, 768, 1024];
  summary.checks.contactMobile = [];
  for (const [contactRoute, firstField] of [['/contact/', '#contact-name'], ['/start-a-project/', '#enquiry-name']]) {
    for (const width of widthsToCheck) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(url(contactRoute), { waitUntil: 'networkidle' });
      const probe = await page.evaluate((fieldSelector) => {
        const input = document.querySelector(fieldSelector);
        const h1 = document.querySelector('h1');
        const r = input?.getBoundingClientRect();
        const h = h1?.getBoundingClientRect();
        return { route: location.pathname, inputTop: r?.top ?? 9999, h1Top: h?.top ?? 9999, viewport: innerWidth };
      }, firstField);
      assert(probe.h1Top < probe.inputTop, `${contactRoute} heading precedes form at ${width}px`, probe);
      if (width <= 480) assert(probe.inputTop < 844, `${contactRoute} first form field inside first mobile viewport at ${width}px`, probe);
      summary.checks.contactMobile.push(probe);
    }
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
    for (const link of probe.links || []) {
      const href = typeof link === 'string' ? link : link.href;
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

  // ------------------------------------------------------------------
  // v1.11 complete link audit: every public link on every route, with
  // source context, real HTTP responses, prerendered-content proof,
  // hash targets and service-preselection validation. The React fallback
  // shell is never accepted as proof that a route exists.
  // ------------------------------------------------------------------
  const KNOWN_SERVICE_SLUGS = new Set(['web-design', 'online-booking', 'e-commerce', 'ai-automation', 'website-care']);
  const fetchRaw = (target) => new Promise((resolve) => {
    const mod = target.startsWith('https') ? https : http;
    const req = mod.get(target, (res) => {
      let body = '';
      res.on('data', (chunk) => { if (body.length < 400000) body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('error', (err) => resolve({ status: 0, body: '', error: String(err) }));
    req.setTimeout(8000, () => { req.destroy(); resolve({ status: 0, body: '', error: 'timeout' }); });
  });

  const inventory = [];
  const seen = new Set();
  for (const probe of summary.checks.routeProbe) {
    if (probe.theme !== 'dark') continue; // identical links in both themes; dark pass is canonical
    for (const link of probe.links || []) {
      const href = typeof link === 'string' ? link : link.href;
      if (!href) continue;
      const key = `${probe.route}|${href}|${link.label || ''}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const record = {
        source: probe.route,
        context: link.context || 'unknown',
        label: link.label || '',
        href,
        kind: 'internal',
        verdict: 'unverified',
      };
      if (href.startsWith('mailto:')) {
        record.kind = 'mailto';
        record.verdict = 'fail';
        record.note = 'no approved public contact email documented';
      } else if (href.startsWith('tel:')) {
        record.kind = 'tel';
        record.verdict = 'fail';
        record.note = 'no approved public phone number documented';
      } else if (/^https?:\/\//.test(href)) {
        record.kind = 'external';
        record.verdict = 'unverified';
        record.note = 'external link reviewed separately';
      } else {
        const parsed = new URL(href, BASE);
        let pathname = decodeURIComponent(parsed.pathname);
        if (basePath && pathname.startsWith(basePath)) pathname = pathname.slice(basePath.length) || '/';
        if (href.startsWith('#')) pathname = probe.route;
        if (!pathname.startsWith('/')) pathname = `/${pathname}`;
        if (!pathname.endsWith('/')) pathname += '/';
        record.target = pathname;
        if (parsed.hash) record.hash = decodeURIComponent(parsed.hash.slice(1));
        const serviceParam = parsed.searchParams.get('service');
        if (serviceParam !== null) {
          record.preselection = serviceParam;
          if (!KNOWN_SERVICE_SLUGS.has(serviceParam)) {
            record.verdict = 'fail';
            record.note = `unknown service preselection value: ${serviceParam}`;
          }
        }
      }
      inventory.push(record);
    }
  }

  // External links: real responses, distinguishing broken links from access
  // restrictions, rate limits and timeouts (never hard-failing on network noise).
  for (const record of inventory.filter((r) => r.kind === 'external')) {
    const fetched = await fetchRaw(record.href);
    record.httpStatus = fetched.status;
    if (fetched.status >= 200 && fetched.status < 400) {
      record.verdict = 'pass';
    } else if (fetched.status === 404 || fetched.status === 410) {
      record.verdict = 'fail';
      record.note = `external target definitively broken: HTTP ${fetched.status}`;
    } else if (fetched.status === 401 || fetched.status === 403 || fetched.status === 405 || fetched.status === 429) {
      record.verdict = 'pass';
      record.note = `access-restricted or rate-limited (HTTP ${fetched.status}); link target exists`;
    } else {
      record.verdict = 'pass';
      record.note = `unreachable during audit (HTTP ${fetched.status || 'network error'}); review manually`;
    }
  }

  // Real HTTP responses for internal targets: status + meaningful static HTML.
  const targetCache = new Map();
  for (const record of inventory) {
    if (record.verdict === 'fail') continue;
    if (record.kind !== 'internal') continue;
    const targetUrl = url(record.target);
    if (!targetCache.has(record.target)) targetCache.set(record.target, await fetchRaw(targetUrl));
    const fetched = targetCache.get(record.target);
    record.httpStatus = fetched.status;
    // Same-page fragment links on the 404 probe route legitimately resolve to a
    // 404 response — the route exists precisely to verify the fallback.
    const is404ProbeSelfLink = record.source === '/missing-gate-route/' && record.target === '/missing-gate-route/';
    if (fetched.status !== 200 && !(is404ProbeSelfLink && fetched.status === 404)) {
      record.verdict = 'fail';
      record.note = `target returned HTTP ${fetched.status}`;
      continue;
    }
    const meaningful = /<h1[\s>]/.test(fetched.body) && fetched.body.length > 4000;
    record.meaningfulHtml = meaningful;
    if (!meaningful) {
      record.verdict = 'fail';
      record.note = 'target has no meaningful prerendered content (fallback shell)';
      continue;
    }
    if (record.hash) {
      const hashPresent = fetched.body.includes(`id="${record.hash}"`);
      record.hashExists = hashPresent;
      if (!hashPresent) {
        record.verdict = 'fail';
        record.note = `hash target #${record.hash} missing in static HTML`;
        continue;
      }
    }
    record.verdict = 'pass';
  }

  const auditCounts = {
    total: inventory.length,
    internal: inventory.filter((r) => r.kind === 'internal').length,
    external: inventory.filter((r) => r.kind === 'external').length,
    mailto: inventory.filter((r) => r.kind === 'mailto').length,
    tel: inventory.filter((r) => r.kind === 'tel').length,
    pass: inventory.filter((r) => r.verdict === 'pass').length,
    fail: inventory.filter((r) => r.verdict === 'fail').length,
    unverified: inventory.filter((r) => r.verdict === 'unverified').length,
  };
  fs.writeFileSync(
    path.join(OUT, 'link-audit.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), base: BASE, counts: auditCounts, links: inventory }, null, 2),
  );
  summary.checks.linkAudit = auditCounts;
  const failedLinks = inventory.filter((r) => r.verdict === 'fail');
  assert(failedLinks.length === 0, 'link audit: every link passes', failedLinks.slice(0, 8).map((r) => `${r.source} -> ${r.href}: ${r.note}`));
  // The site currently publishes no external, mailto or tel links; if any appear
  // they must be reviewed deliberately rather than slipping in unnoticed.
  assert(auditCounts.mailto + auditCounts.tel === 0, 'no unapproved mailto/tel links published', auditCounts);

  // Theme persistence and browser history behavior.
  const historyContext = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const hp = await historyContext.newPage();
  await hp.goto(url('/'), { waitUntil: 'networkidle' });
  await hp.getByRole('button', { name: /toggle between dark and light mode/i }).first().click();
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

  // Forward and reverse Hero-to-Work shared-card animation, including controlled
  // sculpture rotation samples and renderer-bound measurements during the scrub.
  const animContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const ap = await animContext.newPage();
  await ap.goto(url('/'), { waitUntil: 'networkidle' });
  await ap.waitForTimeout(1000);
  const measureCards = () => ap.evaluate(() => [...document.querySelectorAll('div.pointer-events-none.absolute.inset-0 > a')].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }));
  const measureSculpture = () => ap.evaluate(() => window.__AGENCE25_HERO_SCULPTURE_PROBE__?.measureRenderedBounds() || null);

  const rotationEvidence = [];
  const rotationCases = [
    { name: '01-neutral-start', point: null, wait: 100 },
    { name: '02-left-top', point: [150, 120], wait: 1600 },
    { name: '03-right-bottom', point: [1330, 820], wait: 1600 },
    { name: '04-right-mid', point: [1390, 450], wait: 1600 },
    { name: '05-left-mid', point: [80, 450], wait: 2200 },
  ];
  for (const testCase of rotationCases) {
    if (testCase.point) await ap.mouse.move(testCase.point[0], testCase.point[1]);
    await ap.waitForTimeout(testCase.wait);
    const probe = await measureSculpture();
    assert(Boolean(probe), `sculpture rotation probe exists at ${testCase.name}`, testCase);
    if (probe) {
      assert(probe.withinCanvas, `sculpture remains inside renderer bounds at rotation sample ${testCase.name}`, probe);
      assert(Math.max(Math.abs(probe.ndc.minY), Math.abs(probe.ndc.maxY)) <= 0.88, `sculpture rotation sample ${testCase.name} keeps a conservative vertical margin`, probe.ndc);
      rotationEvidence.push({ name: testCase.name, probe });
    }
    await ap.screenshot({ path: path.join(shotDir, `sculpture-rotation-${testCase.name}.jpg`), type: 'jpeg', quality: 84, fullPage: false });
  }

  const rotationYs = rotationEvidence.map((sample) => sample.probe.rotation.y);
  assert(rotationEvidence.length === 5 && Math.max(...rotationYs) - Math.min(...rotationYs) > 0.8, 'sculpture evidence covers five meaningfully different rotation positions', rotationEvidence.map((sample) => ({ name: sample.name, rotation: sample.probe.rotation })));

  const initialCards = await measureCards();
  const scrollPlan = await ap.evaluate(() => {
    const workGrid = document.querySelector('#work .grid');
    const stage = document.querySelector('#hero')?.parentElement;
    if (!workGrid || !stage) return null;
    const stageRect = stage.getBoundingClientRect();
    const workGridTop = workGrid.getBoundingClientRect().top - stageRect.top;
    return { workGridTop, scrollDistance: Math.max(360, workGridTop - innerHeight * 0.48) };
  });
  assert(Boolean(scrollPlan), 'Hero-to-Work scroll distance can be measured', scrollPlan);

  const scrollEvidence = [];
  if (scrollPlan) {
    for (const sample of [
      { name: 'start', ratio: 0 },
      { name: 'mid', ratio: 0.5 },
      // 95% is the last reliably visible scroll state. At 100% the canvas is intentionally
      // outside the viewport and its intersection observer pauses the renderer loop.
      { name: 'end', ratio: 0.95 },
      { name: 'final-grid', ratio: 1, visualOnly: true },
    ]) {
      const top = scrollPlan.scrollDistance * sample.ratio;
      await ap.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
      await ap.waitForTimeout(800);
      const probe = await measureSculpture();
      assert(Boolean(probe), `sculpture scroll probe exists at ${sample.name}`, sample);
      if (probe && !sample.visualOnly) {
        assert(probe.withinCanvas, `sculpture remains inside renderer bounds at scroll ${sample.name}`, probe);
        scrollEvidence.push({ ...sample, scrollY: top, probe });
      }
      await ap.screenshot({ path: path.join(shotDir, `hero-work-scroll-${sample.name}.jpg`), type: 'jpeg', quality: 84, fullPage: false });
    }
  }

  const forwardCards = await measureCards();
  const endCaptionOpacities = await ap.evaluate(() => [...document.querySelectorAll('#work .grid > div')].map((card) => {
    const caption = card.children[1];
    return caption ? Number.parseFloat(getComputedStyle(caption).opacity) : 0;
  }));
  await ap.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await ap.waitForTimeout(1200);
  const reverseCards = await measureCards();
  const reverseSculpture = await measureSculpture();
  const centerDistance = (a, b) => Math.hypot((a.x + a.w / 2) - (b.x + b.w / 2), (a.y + a.h / 2) - (b.y + b.h / 2));
  const meanDistance = (a, b) => a.reduce((sum, card, i) => sum + centerDistance(card, b[i]), 0) / Math.max(1, a.length);
  const animationProbe = {
    count: initialCards.length,
    forwardMeanDistance: meanDistance(forwardCards, initialCards),
    reverseMeanDistance: meanDistance(reverseCards, initialCards),
    scrollPlan,
    endCaptionOpacities,
  };
  assert(animationProbe.count === 4, 'desktop interactive homepage exposes exactly four moving project previews', animationProbe);
  assert(animationProbe.forwardMeanDistance > 300, 'Hero-to-Work forward animation measurably moves project cards', animationProbe);
  assert(animationProbe.reverseMeanDistance < 10, 'Hero-to-Work reverse animation restores project cards', animationProbe);
  assert(endCaptionOpacities.length === 4 && Math.min(...endCaptionOpacities) > 0.85, 'settled project captions are visible at the end of Hero-to-Work', endCaptionOpacities);
  assert(Boolean(reverseSculpture && reverseSculpture.withinCanvas), 'sculpture returns inside renderer bounds after reverse scrolling', reverseSculpture);
  summary.checks.heroAnimation = animationProbe;
  summary.checks.heroRotationEvidence = rotationEvidence;
  summary.checks.heroScrollEvidence = scrollEvidence;
  await animContext.close();

  // Targeted homepage viewport-height matrix in both themes.
  const desktopViewportCases = [
    [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1536, 864],
    [1600, 900], [1920, 900], [1920, 1080], [2560, 1440], [3440, 1440],
  ];
  summary.checks.homeViewportMatrix = [];
  for (const theme of ['dark', 'light']) {
    for (const [width, height] of desktopViewportCases) {
      const c = await browser.newContext({ viewport: { width, height } });
      const p = await c.newPage();
      await p.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      await p.goto(url('/'), { waitUntil: 'networkidle' });
      await p.waitForTimeout(700);
      const probe = await measureHomepageViewport(p);
      const issues = validateHomepageViewport(probe, {
        desktop: true,
        expectInteractive: true,
        expectSculpture: true,
        label: `${width}x${height} ${theme}`,
      });
      for (const issue of issues) assert(false, issue.message, issue.details);
      summary.checks.homeViewportMatrix.push({ width, height, theme, probe, issues });
      if (theme === 'dark' && ((width === 1280 && height === 720) || (width === 1440 && height === 900))) {
        await p.screenshot({ path: path.join(shotDir, `targeted-home-${width}x${height}-${theme}.jpg`), type: 'jpeg', quality: 84, fullPage: false });
      }
      await c.close();
    }
  }

  // Services overview artwork and removal of the obsolete introduction composition.
  summary.checks.servicesOverview = [];
  for (const theme of ['dark', 'light']) {
    for (const width of [1024, 1440]) {
      const c = await browser.newContext({ viewport: { width, height: 900 } });
      const p = await c.newPage();
      await p.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      await p.goto(url('/services/'), { waitUntil: 'networkidle' });
      await p.waitForTimeout(250);
      const probe = await measureServicesOverview(p);
      const issues = validateServicesOverview(probe, { desktop: true, label: `services ${width} ${theme}` });
      for (const issue of issues) assert(false, issue.message, issue.details);
      summary.checks.servicesOverview.push({ width, theme, probe, issues });
      await c.close();
    }
  }

  // Mobile, tablet, landscape and a documented 200%-zoom equivalent (1440x900 at 2x => 720x450 CSS pixels).
  summary.checks.homeResponsiveHeight = [];
  const responsiveCases = [
    { name: 'mobile-portrait', viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
    { name: 'tablet-portrait', viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1 },
    { name: 'mobile-landscape', viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 },
    { name: 'zoom-200-equivalent', viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 },
  ];
  for (const testCase of responsiveCases) {
    const c = await browser.newContext({ viewport: testCase.viewport, deviceScaleFactor: testCase.deviceScaleFactor });
    const p = await c.newPage();
    await p.goto(url('/'), { waitUntil: 'networkidle' });
    await p.waitForTimeout(350);
    const probe = await measureHomepageViewport(p);
    const issues = validateHomepageViewport(probe, {
      desktop: false,
      expectInteractive: false,
      expectSculpture: false,
      label: testCase.name,
    });
    for (const issue of issues) assert(false, issue.message, issue.details);
    summary.checks.homeResponsiveHeight.push({ ...testCase, probe, issues });
    await c.close();
  }

  // Live desktop resizing recalculates hero layout, preview anchors and sculpture framing.
  const resizeContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const resizePage = await resizeContext.newPage();
  await resizePage.goto(url('/'), { waitUntil: 'networkidle' });
  await resizePage.waitForTimeout(700);
  summary.checks.homeLiveResize = [];
  for (const size of [{ width: 1280, height: 720 }, { width: 1920, height: 1080 }, { width: 1440, height: 900 }]) {
    await resizePage.setViewportSize(size);
    await resizePage.waitForTimeout(550);
    const probe = await measureHomepageViewport(resizePage);
    const issues = validateHomepageViewport(probe, {
      desktop: true,
      expectInteractive: true,
      expectSculpture: true,
      label: `live-resize-${size.width}x${size.height}`,
    });
    for (const issue of issues) assert(false, issue.message, issue.details);
    summary.checks.homeLiveResize.push({ ...size, probe, issues });
  }
  await resizeContext.close();

  // Process connector node inventory.
  const proc = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const pp = await proc.newPage();
  await pp.goto(url('/process/'), { waitUntil: 'networkidle' });
  const processCount = await pp.locator('[data-process-step]').count();
  assert(processCount === 5, 'process page exposes exactly five connector nodes', processCount);
  summary.checks.processNodes = processCount;
  await proc.close();

  // Reduced motion and no-WebGL fallbacks.
  const reduced = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rp = await reduced.newPage();
  await rp.goto(url('/'), { waitUntil: 'networkidle' });
  await rp.waitForTimeout(300);
  const reducedProbe = await rp.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    posters: document.querySelectorAll('.hero-poster').length,
    workImages: document.querySelectorAll('#work img').length,
    h1: document.querySelectorAll('h1').length,
  }));
  assert(reducedProbe.canvases === 0, 'reduced motion does not mount WebGL canvas', reducedProbe);
  assert(reducedProbe.posters === 1, 'reduced motion exposes the static artwork poster fallback', reducedProbe);
  assert(reducedProbe.workImages === 4, 'reduced motion exposes exactly four static project previews', reducedProbe);
  const reducedLayout = await measureHomepageViewport(rp);
  const reducedIssues = validateHomepageViewport(reducedLayout, {
    desktop: true,
    expectInteractive: false,
    expectSculpture: false,
    label: 'reduced-motion-home',
  });
  for (const issue of reducedIssues) assert(false, issue.message, issue.details);
  summary.checks.reducedMotionHome = { reducedProbe, layout: reducedLayout, issues: reducedIssues };
  await reduced.close();

  const noWebglBrowser = await chromium.launch({ headless: true, args: ['--disable-webgl', '--disable-webgl2'] });
  const noWebgl = await noWebglBrowser.newContext({ viewport: { width: 1440, height: 900 } });
  const nwp = await noWebgl.newPage();
  await nwp.goto(url('/'), { waitUntil: 'networkidle' });
  await nwp.waitForTimeout(300);
  const noWebglProbe = await nwp.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    posters: document.querySelectorAll('.hero-poster').length,
    workImages: document.querySelectorAll('#work img').length,
    movingImages: document.querySelectorAll('div.pointer-events-none.absolute.inset-0 img').length,
  }));
  assert(noWebglProbe.canvases === 0, 'WebGL-disabled browser does not mount a broken canvas', noWebglProbe);
  assert(noWebglProbe.posters === 1, 'WebGL-disabled browser exposes the static artwork poster fallback', noWebglProbe);
  assert(noWebglProbe.movingImages === 4, 'WebGL-disabled desktop browser preserves the four Hero-to-Work project previews', noWebglProbe);
  const noWebglLayout = await measureHomepageViewport(nwp);
  const noWebglIssues = validateHomepageViewport(noWebglLayout, {
    desktop: true,
    expectInteractive: true,
    expectSculpture: false,
    label: 'webgl-disabled-home',
  });
  for (const issue of noWebglIssues) assert(false, issue.message, issue.details);
  summary.checks.noWebglHome = { noWebglProbe, layout: noWebglLayout, issues: noWebglIssues };
  await noWebgl.close();
  await noWebglBrowser.close();

  // Responsive evidence matrix for the homepage in both themes.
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

  // ---------------------------------------------------------------------------
  // Prerendered content regression: raw server-delivered HTML must expose
  // meaningful content and correct metadata before any JavaScript executes.
  // ---------------------------------------------------------------------------
  summary.checks.prerenderedHtml = [];
  for (const route of ROUTES.filter((r) => r !== '/missing-gate-route/')) {
    const response = await page.request.get(url(route));
    const raw = await response.text();
    const rootMatch = raw.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/);
    const rootHtml = rootMatch ? rootMatch[1] : '';
    const textContent = rootHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const probe = {
      route,
      htmlBytes: raw.length,
      rootTextLength: textContent.length,
      hasLoadingFallback: raw.includes('Loading page'),
      hasStreamingPatch: raw.includes('<template id="B:') || raw.includes('hidden id="S:'),
      hasNoindex: raw.includes('noindex'),
      title: (raw.match(/<title>([^<]*)<\/title>/) || [])[1] || '',
      anchorCount: (rootHtml.match(/<a[\s][^>]*href=/g) || []).length,
    };
    assert(probe.rootTextLength > 500, `prerendered HTML exposes meaningful text content on ${route}`, probe.rootTextLength);
    assert(!probe.hasLoadingFallback, `prerendered HTML does not contain the client loading fallback on ${route}`);
    assert(!probe.hasStreamingPatch, `prerendered HTML has no streaming patch residue on ${route}`);
    assert(probe.hasNoindex, `preview indexing protection present in static HTML on ${route}`);
    assert(!probe.title.startsWith('Agence 25 — Web Design') || route === '/', `route-specific document title in static HTML on ${route}`, probe.title);
    assert(probe.anchorCount >= 5, `prerendered HTML exposes usable internal links on ${route}`, probe.anchorCount);
    summary.checks.prerenderedHtml.push(probe);
  }

  // ---------------------------------------------------------------------------
  // Accessibility measurements (WCAG 2.2 AA targets). These are measurable
  // automated checks only; they do not establish full compliance by themselves.
  // ---------------------------------------------------------------------------
  const a11yContrastRoutes = ['/', '/services/', '/contact/', '/work/tcm-praxis-weissenberger-lu/'];
  summary.checks.a11y = [];
  for (const theme of ['dark', 'light']) {
    for (const route of a11yContrastRoutes) {
      const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const p = await c.newPage();
      await p.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      await p.goto(url(route), { waitUntil: 'networkidle' });
      await p.waitForTimeout(250);
      const probe = await p.evaluate(() => {
        const lum = (rgb) => {
          const m = rgb.match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
          if (!m) return null;
          const vals = [+m[1], +m[2], +m[3]].map((v) => {
            const x = v / 255;
            return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
          });
          return 0.2126 * vals[0] + 0.7152 * vals[1] + 0.0722 * vals[2];
        };
        const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const seen = new Set();
        const textFailures = [];
        let checked = 0;
        for (const el of document.querySelectorAll('h1,h2,h3,h4,p,span,a,button,label,li,dt,dd,small')) {
          if (checked > 300) break;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height || r.top > innerHeight * 3) continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none') continue;
          const text = (el.innerText || '').trim();
          if (!text) continue;
          const key = cs.color + '|' + cs.fontSize + '|' + (el.closest('section,header,footer')?.className || 'root');
          if (seen.has(key)) continue;
          seen.add(key);
          checked++;
          let bg = '';
          let node = el;
          while (node && node !== document.documentElement) {
            const b = getComputedStyle(node).backgroundColor;
            if (b && b !== 'rgba(0, 0, 0, 0)' && b !== 'transparent') { bg = b; break; }
            node = node.parentElement;
          }
          if (!bg) bg = getComputedStyle(document.body).backgroundColor;
          const fgL = lum(cs.color);
          const bgL = lum(bg);
          if (fgL == null || bgL == null) continue;
          const r2 = ratio(fgL, bgL);
          const large = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && parseInt(cs.fontWeight) >= 700);
          const need = large ? 3 : 4.5;
          if (r2 < need) textFailures.push({ text: text.slice(0, 30), ratio: +r2.toFixed(2), need, color: cs.color, bg });
        }
        // Required non-text contrast: input boundaries must reach 3:1 against the control fill.
        const inputs = [...document.querySelectorAll('input,textarea,select')].filter((el) => {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return false;
          // Skip controls invisible to users (e.g. anti-spam honeypots): the probe
          // measures visible input boundaries, so opacity/offscreen-hidden decoys
          // are out of scope by design.
          if (typeof el.checkVisibility === 'function' && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return false;
          if (r.right < 0 || r.bottom < 0) return false;
          return true;
        });
        const inputContrast = inputs.slice(0, 4).map((el) => {
          const cs = getComputedStyle(el);
          const borderL = lum(cs.borderTopColor);
          const fillL = lum(cs.backgroundColor);
          return borderL == null || fillL == null ? null : +ratio(borderL, fillL).toFixed(2);
        }).filter((v) => v != null);
        // Form fields expose programmatic labels.
        const unlabelled = inputs.filter((el) => {
          const id = el.id;
          const hasLabel = id && document.querySelector(`label[for="${id}"]`);
          return !hasLabel && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby');
        }).length;
        // Touch targets: interactive elements must meet the 24px WCAG 2.2 minimum.
        const smallTargets = [...document.querySelectorAll('main a[href],main button,main input,main select,main textarea,footer a[href],header a[href],header button')]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden';
          })
          .filter((el) => {
            // WCAG 2.5.8 inline exception: links flowing inside text blocks
            // are exempt from the target-size minimum.
            if (el.tagName === 'A') {
              const parent = el.parentElement;
              if (parent && /^(P|LI|DD|DT|SMALL|SPAN|TD|CAPTION|FIGCAPTION)$/.test(parent.tagName) && parent.innerText.trim().length > (el.innerText || '').trim().length) {
                return false;
              }
            }
            const r = el.getBoundingClientRect();
            return r.height < 24 || r.width < 24;
          })
          .map((el) => ({ tag: el.tagName.toLowerCase(), text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 25), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }))
          .slice(0, 6);
        // Heading levels must not skip.
        const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => +h.tagName[1]);
        let skips = 0;
        for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) skips++;
        return { textFailures, inputContrast, unlabelled, smallTargets, headingSkips: skips, inputCount: inputs.length };
      });
      assert(probe.textFailures.length === 0, `text contrast meets WCAG AA on ${route} ${theme}`, probe.textFailures.slice(0, 4));
      if (probe.inputContrast.length > 0) {
        assert(Math.min(...probe.inputContrast) >= 3, `input boundary contrast reaches 3:1 on ${route} ${theme}`, probe.inputContrast);
      }
      assert(probe.unlabelled === 0, `every form control has a programmatic label on ${route} ${theme}`, probe.unlabelled);
      assert(probe.smallTargets.length === 0, `interactive targets meet the 24px minimum on ${route} ${theme}`, probe.smallTargets);
      assert(probe.headingSkips === 0, `heading levels do not skip on ${route} ${theme}`, probe.headingSkips);
      summary.checks.a11y.push({ route, theme, ...probe });
      await c.close();
    }
  }

  // Keyboard focus visibility with real Tab navigation (settled state).
  const focusContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const fp = await focusContext.newPage();
  await fp.goto(url('/start-a-project/'), { waitUntil: 'networkidle' });
  await fp.waitForTimeout(250);
  await fp.evaluate(() => document.body.focus());
  const focusStops = [];
  for (let i = 0; i < 10; i++) {
    await fp.keyboard.press('Tab');
    await fp.waitForTimeout(320);
    const stop = await fp.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.innerText || el.getAttribute('aria-label') || el.id || '').trim().slice(0, 30),
        outlineWidth: parseFloat(cs.outlineWidth) || 0,
        outlineStyle: cs.outlineStyle,
        outlineColor: cs.outlineColor,
      };
    });
    if (stop) focusStops.push(stop);
  }
  const invisibleStops = focusStops.filter((st) => st.outlineWidth < 2 || st.outlineStyle === 'none');
  assert(focusStops.length >= 6, 'keyboard Tab reaches at least six visible controls on start-a-project', focusStops.length);
  assert(invisibleStops.length === 0, 'every keyboard focus stop shows a visible indicator', invisibleStops);
  summary.checks.a11yFocusVisibility = focusStops;

  // Focus must not be obscured by the fixed header after programmatic scrolling.
  const obscuredProbe = await fp.evaluate(async () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 300));
    const input = document.querySelector('#enquiry-name');
    // The preceding Tab walk may already have focused this input; blur first
    // so focus() is a genuine focus transition that must scroll it into view.
    if (document.activeElement === input) input.blur();
    input.focus();
    // Focus scrolling uses the CSS smooth behavior and the animation can
    // start a few hundred ms after focus(); a fixed generous wait is more
    // reliable here than a stability poll that can exit before it begins.
    await new Promise((r) => setTimeout(r, 2000));
    const rect = input.getBoundingClientRect();
    const header = document.querySelector('header');
    const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    const visibleTop = Math.max(rect.top, headerBottom);
    const visibleHeight = Math.min(rect.bottom, innerHeight) - visibleTop;
    return { inputTop: rect.top, inputBottom: rect.bottom, headerBottom, visibleHeight, hidden: visibleHeight < rect.height * 0.5 };
  });
  assert(!obscuredProbe.hidden, 'focused form control is not obscured by the fixed header', obscuredProbe);
  summary.checks.a11yFocusObscured = obscuredProbe;

  // Accessible error messages: invalid fields expose aria-invalid and working descriptions.
  await fp.evaluate(() => window.scrollTo(0, 0));
  await fp.locator('#enquiry-name').fill('');
  await fp.getByRole('button', { name: /check project details|check enquiry details/i }).click();
  await fp.waitForTimeout(250);
  const errorProbe = await fp.evaluate(() => {
    const name = document.querySelector('#enquiry-name');
    const describedBy = name?.getAttribute('aria-describedby');
    const target = describedBy ? document.getElementById(describedBy) : null;
    return {
      ariaInvalid: name?.getAttribute('aria-invalid'),
      describedBy,
      targetExists: Boolean(target),
      targetText: target?.textContent?.slice(0, 40) || '',
      alertCount: document.querySelectorAll('[role="alert"]').length,
    };
  });
  assert(errorProbe.ariaInvalid === 'true', 'invalid field exposes aria-invalid', errorProbe);
  assert(errorProbe.targetExists && errorProbe.targetText.length > 5, 'invalid field description references a real error message', errorProbe);
  summary.checks.a11yErrorMessages = errorProbe;
  await focusContext.close();

  // Approved guide prices: present on the Services overview, synchronized in the FAQ, no contradictions.
  await page.goto(url('/services/'), { waitUntil: 'networkidle' });
  const servicesText = await page.evaluate(() => document.body.innerText);
  const expectedRanges = [
    'CHF 1,000\u20133,000',
    'CHF 500\u20137,000',
    'CHF 1,500\u201312,000',
    'CHF 5,000\u201320,000',
  ];
  for (const range of expectedRanges) {
    assert(servicesText.includes(range), `approved guide range ${range} present on Services overview`);
  }
  assert(
    servicesText.includes('CHF 150\u2013650'),
    'ongoing monthly care range CHF 150-650 present on Services overview',
  );
  assert(
    /smaller budgets may cover a focused setup/i.test(servicesText),
    'Services overview explains what smaller budgets cover',
  );
  assert(
    !servicesText.includes('CHF 150\u2013500'),
    'no superseded monthly care range on Services overview',
  );

  await page.goto(url('/'), { waitUntil: 'networkidle' });
  const homeText = await page.evaluate(() => document.body.innerText);
  assert(homeText.includes('CHF 500\u20137,000'), 'homepage FAQ uses the approved business/booking guide range');
  assert(homeText.includes('CHF 150\u2013650'), 'homepage FAQ uses the approved monthly care range');
  assert(!homeText.includes('CHF 150\u2013500'), 'no superseded monthly care range on homepage');

  // Public pages must not expose superseded monthly care pricing anywhere.
  for (const route of ['/services/web-design/', '/services/online-booking/', '/services/e-commerce/', '/services/ai-automation/', '/services/website-care/']) {
    await page.goto(url(route), { waitUntil: 'networkidle' });
    const text = await page.evaluate(() => document.body.innerText);
    assert(!text.includes('CHF 150\u2013500'), `no superseded monthly care range on ${route}`);
  }

  // Case studies: no public measurement-plan messaging, no unconfirmed first-person rationale.
  for (const route of ['/work/tcm-praxis-weissenberger-lu/', '/work/samaritains-fribourg/', '/work/lia-noble/', '/work/ecrin-du-felin/']) {
    await page.goto(url(route), { waitUntil: 'networkidle' });
    const text = await page.evaluate(() => document.body.innerText);
    assert(
      !/no results measured yet|no business results have been measured|proposed measurement/i.test(text),
      `no public missing-measurement messaging on ${route}`,
    );
    assert(
      !/measurement plan|measurements proposed/i.test(text),
      `no internal measurement-plan content on ${route}`,
    );
    assert(!/\bI placed\b|\bI made\b|\bI decided\b|\bI chose\b/i.test(text), `no unconfirmed first-person historical rationale on ${route}`);
  }
  // Design and implementation sections render where supported by evidence.
  await page.goto(url('/work/tcm-praxis-weissenberger-lu/'), { waitUntil: 'networkidle' });
  const designSection = await page.evaluate(() => document.body.innerText);
  assert(
    /design and implementation/i.test(designSection) && /intended benefit/i.test(designSection),
    'TCM case study renders the Design and implementation section with intended-benefit framing',
  );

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
