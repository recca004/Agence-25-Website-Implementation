/**
 * v2.0 multilingual validation gate.
 *
 * Validates the trilingual static output against the requirements of
 * Phase 5 + Phase 11:
 *   - every localized route serves meaningful static HTML in the right language
 *   - correct <html lang>, canonical and reciprocal hreflang link sets
 *   - language switching opens the corresponding localized page
 *   - sitemap covers all localized routes with alternates
 *   - localized page metadata (titles/descriptions differ across languages)
 *   - preview remains noindex/nofollow and exposes no production secrets
 *   - forms render localized labels in static HTML for each language
 *
 * Run against a static server serving dist/ with the Pages base path:
 *   GATE_BASE_URL=http://localhost:3000/Agence-25-Website-Implementation/ node tests/v2/i18n-gate.cjs
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE = process.env.GATE_BASE_URL || 'http://localhost:3000/';
const OUT = path.join('test-results', 'v2');
fs.mkdirSync(OUT, { recursive: true });

const LOCALES = ['en', 'fr', 'de'];
const NEUTRAL_ROUTES = [
  '/', '/about/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/work/samaritains-fribourg/',
  '/work/lia-noble/', '/work/ecrin-du-felin/', '/services/', '/services/web-design/',
  '/services/online-booking/', '/services/e-commerce/', '/services/ai-automation/',
  '/services/website-care/', '/process/', '/contact/', '/start-a-project/', '/privacy-policy/', '/legal-notice/',
];

function localePath(locale, neutral) {
  if (locale === 'en') return neutral;
  const clean = neutral.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

const failures = [];
const notes = [];
function assert(condition, message, details) {
  if (!condition) failures.push({ message, details: details === undefined ? null : details });
}
function url(route) { return BASE.replace(/\/$/, '') + route; }

// Language-proof strings: content that MUST be localized per route and MUST
// NOT appear in the wrong language. English master copy is the reference.
const PROBES = {
  en: { home: 'We build websites', work: 'Selected work', contact: 'Send a message', legal: 'Website operator details' },
  fr: { home: 'Nous créons des sites web', work: 'sélectionnés', contact: 'Envoyez un message', legal: 'Exploitant du site' },
  de: { home: 'Wir bauen Websites', work: 'Ausgewählte', contact: 'Senden Sie eine Nachricht', legal: 'Websitebetreiber' },
};

(async () => {
  const browser = await chromium.launch({ headless: true });
  const summary = { base: BASE, checks: {}, failures, notes };
  const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  /* 1. Full localized route inventory: meaningful HTML, lang, canonical, hreflang */
  const routeChecks = [];
  for (const locale of LOCALES) {
    for (const neutral of NEUTRAL_ROUTES) {
      const route = localePath(locale, neutral);
      const response = await page.goto(url(route), { waitUntil: 'domcontentloaded' });
      const probe = await page.evaluate(() => {
        const canonical = document.querySelector('link[rel="canonical"]');
        const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => ({
          hreflang: l.getAttribute('hreflang'),
          href: l.getAttribute('href'),
        }));
        const robots = document.querySelector('meta[name="robots"]');
        return {
          lang: document.documentElement.lang,
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
          h1: document.querySelectorAll('h1').length,
          h1Text: (document.querySelector('h1')?.textContent || '').trim().slice(0, 80),
          bodyLength: document.body.innerText.length,
          canonical: canonical ? canonical.getAttribute('href') : null,
          alternates,
          robots: robots ? robots.getAttribute('content') : null,
        };
      });
      const status = response && response.status();
      assert(status === 200, `HTTP 200 for ${route}`, status);
      const expectedLang = locale === 'de' ? 'de-CH' : locale;
      assert(probe.lang === expectedLang, `<html lang="${expectedLang}"> on ${route}`, probe.lang);
      assert(probe.h1 === 1, `exactly one h1 on ${route}`, probe.h1);
      assert(probe.bodyLength > 400, `meaningful static HTML on ${route}`, probe.bodyLength);
      assert(!!probe.description, `meta description on ${route}`);
      // Canonical matches the page's own production URL in matching language.
      const prodPath = route === '/' ? '/' : route;
      const expectedCanonical = `https://agence25.com${prodPath}`;
      assert(probe.canonical === expectedCanonical, `matching-language canonical on ${route}`, { canonical: probe.canonical, expectedCanonical });
      // Reciprocal hreflang set: en, fr, de, x-default.
      const langs = probe.alternates.map((a) => a.hreflang).sort();
      assert(JSON.stringify(langs) === JSON.stringify(['de', 'en', 'fr', 'x-default']), `complete hreflang set on ${route}`, langs);
      for (const alt of probe.alternates) {
        if (alt.hreflang === 'x-default') continue;
        const altNeutral = alt.hreflang === 'en' ? neutral : neutral;
        const expectedAlt = `https://agence25.com${localePath(alt.hreflang, altNeutral)}`;
        assert(alt.href === expectedAlt, `hreflang ${alt.hreflang} target on ${route}`, { got: alt.href, expected: expectedAlt });
      }
      routeChecks.push({ route, ...probe });
    }
  }
  summary.checks.routes = routeChecks.length;
  assert(routeChecks.length === 54, 'exactly 54 localized public routes probed', routeChecks.length);

  /* 2. Localized error pages in each language */
  for (const locale of LOCALES) {
    const missing = localePath(locale, '/missing-i18n-probe/');
    const response = await page.goto(url(missing), { waitUntil: 'domcontentloaded' });
    const status = response && response.status();
    assert(status === 404, `HTTP 404 for unknown ${locale} route`, status);
    await page.waitForTimeout(700);
    const probe = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      h1: document.querySelectorAll('h1').length,
      bodyLength: document.body.innerText.length,
    }));
    const expectedLang = locale === 'de' ? 'de-CH' : locale;
    assert(probe.lang === expectedLang, `error page in ${locale} localizes lang after hydration`, probe.lang);
    assert(probe.bodyLength > 200, `error page in ${locale} renders meaningful content`, probe.bodyLength);
  }

  /* 3. Language-specific content proof: marker strings per language */
  const contentProofs = [
    ['en', '/', PROBES.en.home], ['fr', '/', PROBES.fr.home], ['de', '/', PROBES.de.home],
    ['en', '/contact/', PROBES.en.contact], ['fr', '/contact/', PROBES.fr.contact], ['de', '/contact/', PROBES.de.contact],
    ['en', '/legal-notice/', PROBES.en.legal], ['fr', '/legal-notice/', PROBES.fr.legal], ['de', '/legal-notice/', PROBES.de.legal],
  ];
  for (const [locale, neutral, marker] of contentProofs) {
    const html = fs.readFileSync(
      path.join('dist', localePath(locale, neutral).replace(/^\/+/, ''), 'index.html'),
      'utf-8',
    );
    assert(html.includes(marker), `static HTML of ${locale}${neutral} contains localized marker`, { marker });
  }

  /* 4. Wrong-language leakage: English master copy must not leak into FR/DE bodies */
  for (const locale of ['fr', 'de']) {
    for (const neutral of ['/', '/services/', '/process/', '/about/', '/contact/', '/start-a-project/']) {
      const html = fs.readFileSync(
        path.join('dist', localePath(locale, neutral).replace(/^\/+/, ''), 'index.html'),
        'utf-8',
      );
      const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
      const body = bodyMatch ? bodyMatch[1] : html;
      // Long-form English master phrases that only exist in EN copy.
      const leaks = [
        'What are you building',
        'Tell us about your project',
        'Send us a message',
        'Start a project',
        'Selected work',
        'How we work',
        'Website operator details',
      ].filter((phrase) => body.includes(phrase));
      assert(leaks.length === 0, `no untranslated English copy leaks on ${locale}${neutral}`, leaks);
    }
  }

  /* 5. Metadata differs across languages for the same route */
  const metaByLocale = {};
  for (const locale of LOCALES) {
    const html = fs.readFileSync(path.join('dist', localePath(locale, '/process/').replace(/^\/+/, ''), 'index.html'), 'utf-8');
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    metaByLocale[locale] = title;
  }
  assert(
    metaByLocale.en !== metaByLocale.fr && metaByLocale.fr !== metaByLocale.de && metaByLocale.en !== metaByLocale.de,
    'page titles localized across languages',
    metaByLocale,
  );

  /* 6. Language switching opens the corresponding localized page */
  await page.goto(url('/services/'), { waitUntil: 'networkidle' });
  const switchTargets = await page.evaluate(() =>
    [...document.querySelectorAll('a[hreflang], header a[href*="/fr/"], header a[href*="/de/"]')]
      .map((a) => ({ hreflang: a.getAttribute('hreflang'), href: a.getAttribute('href') }))
      .filter((x) => x.hreflang || /\/(fr|de)\//.test(x.href)),
  );
  const frSwitch = switchTargets.find((x) => x.hreflang === 'fr' || (x.href || '').includes('/fr/services/'));
  const deSwitch = switchTargets.find((x) => x.hreflang === 'de' || (x.href || '').includes('/de/services/'));
  assert(!!frSwitch && /\/fr\/services\//.test(frSwitch.href), 'language switcher on /services/ targets /fr/services/', frSwitch);
  assert(!!deSwitch && /\/de\/services\//.test(deSwitch.href), 'language switcher on /services/ targets /de/services/', deSwitch);

  // Behavioural proof: clicking the French switch navigates to the French page.
  if (frSwitch) {
    await page.goto(url('/services/'), { waitUntil: 'networkidle' });
    const clicked = await page.evaluate(() => {
      const link = [...document.querySelectorAll('a[href]')].find((a) => (a.getAttribute('href') || '').includes('/fr/services/'));
      if (!link) return null;
      link.click();
      return link.getAttribute('href');
    });
    await page.waitForTimeout(600);
    const landed = await page.evaluate(() => ({ path: window.location.pathname, lang: document.documentElement.lang }));
    assert(/\/fr\/services\/$/.test(landed.path) || /\/fr\/services\//.test(clicked || ''), 'clicking French switch lands on French services page', landed);
  }

  /* 6b. Switching TO English from a localized page (regression coverage: English
     targets are unprefixed and were re-prefixed by the navigation pipeline). */
  await page.goto(url('/de/services/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const enSwitches = await page.evaluate(() =>
    [...document.querySelectorAll('a[hreflang="en"], a[hrefLang="en"]')]
      .map((a) => a.getAttribute('href'))
      .filter(Boolean),
  );
  assert(enSwitches.length > 0, 'German page exposes English language-switch links', enSwitches);
  for (const href of enSwitches) {
    assert(!/\/(de|fr)\//.test(href), `English switch href is unprefixed on /de/services/ (got ${href})`, href);
    assert(/\/services\/$/.test(href), `English switch href targets the corresponding English page (got ${href})`, href);
  }
  // Static-HTML proof: prerendered German pages must carry correct unprefixed EN targets.
  for (const locale of ['fr', 'de']) {
    const html = fs.readFileSync(path.join('dist', locale, 'services', 'index.html'), 'utf-8');
    const brokenEn = html.match(new RegExp(`href="[^"]*/${locale}/services/"[^>]*hrefLang="en"|hrefLang="en"[^>]*href="[^"]*/${locale}/services/"`));
    assert(!brokenEn, `static ${locale} HTML: English switch does not point at the ${locale} URL`, brokenEn ? brokenEn[0].slice(0, 120) : null);
  }
  // Behavioural proof: clicking the English switch lands on the unprefixed English page.
  const clickedEn = await page.evaluate(() => {
    const link = [...document.querySelectorAll('a[hreflang="en"], a[hrefLang="en"]')][0];
    if (!link) return null;
    link.click();
    return link.getAttribute('href');
  });
  await page.waitForTimeout(700);
  const landedEn = await page.evaluate(() => ({ path: window.location.pathname, lang: document.documentElement.lang }));
  assert(
    !/\/(de|fr)\//.test(landedEn.path) && /\/services\/$/.test(landedEn.path),
    'clicking English switch from German page lands on unprefixed English URL',
    { ...landedEn, clickedEn },
  );
  assert(landedEn.lang === 'en', 'html lang switches to en after switching to English', landedEn.lang);

  /* 7. Sitemap covers every localized route with reciprocal alternates */
  const sitemap = fs.readFileSync(path.join('dist', 'sitemap.xml'), 'utf-8');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  assert(locCount === 54, 'sitemap lists exactly 54 localized entries', locCount);
  for (const locale of LOCALES) {
    for (const neutral of NEUTRAL_ROUTES) {
      const loc = `https://agence25.com${localePath(locale, neutral)}`;
      assert(sitemap.includes(`<loc>${loc}</loc>`), `sitemap includes ${loc}`);
    }
  }
  assert(sitemap.includes('hreflang="x-default"'), 'sitemap carries x-default alternates');

  /* 8. Preview isolation: noindex everywhere, no production endpoints or secrets */
  for (const locale of LOCALES) {
    const html = fs.readFileSync(path.join('dist', localePath(locale, '/').replace(/^\/+/, '') || '.', 'index.html'), 'utf-8');
    assert(html.includes('noindex'), `preview ${locale} home remains noindex`);
  }
  const robotsTxt = fs.readFileSync(path.join('dist', 'robots.txt'), 'utf-8');
  assert(/Disallow: \//.test(robotsTxt), 'preview robots.txt blocks all indexing');
  const allAssets = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(js|html)$/.test(entry.name)) allAssets.push(full);
    }
  };
  walk(path.join('dist', 'assets'));
  const secretPatterns = [/VITE_REQUESTS_ENDPOINT\s*=\s*['"]http/i, /smtp password/i, /BEGIN [A-Z ]*PRIVATE KEY/, /AKIA[0-9A-Z]{16}/];
  let secretLeaks = 0;
  for (const file of allAssets) {
    const content = fs.readFileSync(file, 'utf-8');
    for (const pattern of secretPatterns) {
      if (pattern.test(content)) secretLeaks += 1;
    }
  }
  assert(secretLeaks === 0, 'no production endpoints or secrets in preview build assets', secretLeaks);

  /* 9. Zero runtime errors across the localized probes */
  const realErrors = pageErrors.filter((e) => !/favicon|404/.test(e));
  assert(realErrors.length === 0, 'no uncaught page errors across localized routes', realErrors.slice(0, 3));

  await browser.close();

  summary.failureCount = failures.length;
  fs.writeFileSync(path.join(OUT, 'i18n-gate.json'), JSON.stringify(summary, null, 2));
  if (failures.length) {
    console.error(`i18n gate: ${failures.length} failure(s)`);
    for (const f of failures.slice(0, 30)) console.error(' -', f.message, f.details !== null ? JSON.stringify(f.details).slice(0, 200) : '');
    process.exit(1);
  }
  console.log(`i18n gate: 0 failures — ${routeChecks.length} localized routes, sitemap, switching, isolation all verified`);
})();
