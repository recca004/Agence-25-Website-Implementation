const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const root = process.cwd();
const outRoot = path.join(root, 'test-results', 'impeccable', 'baseline');
const allRoutes = [
  '/', '/services/', '/services/web-design/', '/services/online-booking/', '/services/e-commerce/',
  '/services/ai-automation/', '/services/website-care/', '/work/', '/work/tcm-praxis-weissenberger-lu/',
  '/work/samaritains-fribourg/', '/work/lia-noble/', '/work/ecrin-du-felin/', '/process/', '/about/',
  '/contact/', '/privacy-policy/', '/legal-notice/', '/impeccable-missing-route/',
];
const keyRoutes = new Set(['/', '/services/', '/services/web-design/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/process/', '/about/', '/contact/', '/impeccable-missing-route/']);
const supplementalRoutes = allRoutes.filter((route) => !keyRoutes.has(route));
const themes = ['dark', 'light'];

function slug(route) {
  return route === '/' ? 'home' : route.replace(/^\//, '').replace(/\/$/, '').replaceAll('/', '__');
}
function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}
function urlFor(base, route) {
  return base.replace(/\/$/, '') + route;
}
async function collectMetrics(page, consoleMessages) {
  const metrics = await page.evaluate(() => {
    const de = document.documentElement;
    const body = document.body;
    const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : null);
    const interactive = [...document.querySelectorAll('a,button,input,select,textarea,[role="button"]')];
    const smallTargets = interactive.filter((el) => {
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden' && r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24);
    }).map((el) => ({ tag: el.tagName.toLowerCase(), text: text(el).slice(0, 80), width: Math.round(el.getBoundingClientRect().width), height: Math.round(el.getBoundingClientRect().height) }));
    const wideEls = [...document.querySelectorAll('body *')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > window.innerWidth + 2 && getComputedStyle(el).position !== 'fixed';
    }).slice(0, 12).map((el) => ({ tag: el.tagName.toLowerCase(), className: String(el.className).slice(0, 120), width: Math.round(el.getBoundingClientRect().width) }));
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const imgs = [...document.querySelectorAll('img')];
    return {
      title: document.title,
      dataTheme: de.dataset.theme || null,
      colorScheme: getComputedStyle(de).colorScheme,
      viewport: { width: window.innerWidth, height: window.innerHeight },
      scrollWidth: de.scrollWidth,
      clientWidth: de.clientWidth,
      horizontalOverflow: de.scrollWidth > de.clientWidth + 1,
      scrollHeight: Math.max(de.scrollHeight, body ? body.scrollHeight : 0),
      h1s: [...document.querySelectorAll('h1')].map((el) => text(el)),
      h1Count: document.querySelectorAll('h1').length,
      sectionIds: [...document.querySelectorAll('section[id]')].map((el) => el.id),
      headerPresent: !!document.querySelector('header'),
      footerPresent: !!document.querySelector('footer'),
      mainPresent: !!document.querySelector('main'),
      canvasCount: document.querySelectorAll('canvas').length,
      imageCount: imgs.length,
      imagesWithoutAlt: imgs.filter((img) => !img.hasAttribute('alt')).map((img) => img.getAttribute('src') || '').slice(0, 10),
      brokenImages: imgs.filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.getAttribute('src') || '').slice(0, 10),
      linkCount: document.querySelectorAll('a[href]').length,
      buttonCount: document.querySelectorAll('button').length,
      smallTargets: smallTargets.slice(0, 20),
      wideElements: wideEls,
      duplicateIds,
      bodyTextLength: body ? body.innerText.length : 0,
      careerFigures: ['100+', '60+', '20+', '5 countries'].filter((n) => body && body.innerText.includes(n)),
      previewDisclaimer: body ? body.innerText.includes('This is a website preview. Enquiries are not sent.') : false,
    };
  });
  metrics.consoleErrors = consoleMessages.filter((m) => m.type === 'error').map((m) => m.text).slice(0, 20);
  metrics.consoleWarnings = consoleMessages.filter((m) => m.type === 'warning').map((m) => m.text).slice(0, 20);
  return metrics;
}

async function captureEnv(browser, env, base, widths) {
  const records = [];
  for (const theme of themes) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 1 });
    await context.addInitScript((selectedTheme) => {
      try { window.localStorage.setItem('agence25-theme', selectedTheme); } catch (_) {}
    }, theme);
    const page = await context.newPage();
    const consoleMessages = [];
    page.on('console', (msg) => consoleMessages.push({ type: msg.type(), text: msg.text() }));
    page.on('pageerror', (err) => consoleMessages.push({ type: 'error', text: `pageerror: ${err.message}` }));
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 500 ? 844 : 950 });
      for (const route of supplementalRoutes) {
        consoleMessages.length = 0;
        const dir = path.join(outRoot, env, 'viewport', theme, String(width));
        ensure(dir);
        const file = path.join(dir, `${slug(route)}.jpg`);
        const started = Date.now();
        let status = null;
        let error = null;
        try {
          const response = await page.goto(urlFor(base, route), { waitUntil: 'domcontentloaded', timeout: 45000 });
          status = response ? response.status() : null;
          await page.waitForTimeout(950);
          await page.screenshot({ path: file, type: 'jpeg', quality: 84, fullPage: false });
        } catch (err) {
          error = err.message;
        }
        const metrics = await collectMetrics(page, consoleMessages).catch((err) => ({ metricsError: err.message }));
        records.push({
          env, base, route, width, theme, kind: 'viewport', status, error,
          durationMs: Date.now() - started,
          screenshot: path.relative(root, file).split(path.sep).join('/'),
          ...metrics,
        });
        console.log(`${env} ${theme} ${width} ${route} ${error ? 'ERROR' : 'ok'}`);
      }
    }
    await context.close();
  }
  return records;
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const added = [];
  try {
    added.push(...await captureEnv(browser, 'hosted', 'https://recca004.github.io/Agence-25-Website-Implementation', [390, 768, 1024, 1280, 1440, 1920]));
  } finally {
    await browser.close();
  }
  const metricsPath = path.join(outRoot, 'metrics.json');
  const existing = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
  const all = existing.concat(added);
  fs.writeFileSync(metricsPath, JSON.stringify(all, null, 2));
  const summary = {
    records: all.length,
    supplementalRecordsAdded: added.length,
    errors: all.filter((r) => r.error || (r.status && r.status >= 400 && !r.route.includes('missing'))).length,
    horizontalOverflow: all.filter((r) => r.horizontalOverflow).map((r) => `${r.env}/${r.theme}/${r.width}${r.route}`),
    brokenImages: all.filter((r) => (r.brokenImages || []).length).map((r) => `${r.env}/${r.theme}/${r.width}${r.route}`),
    consoleErrors: all.filter((r) => (r.consoleErrors || []).length).map((r) => `${r.env}/${r.theme}/${r.width}${r.route}`),
  };
  fs.writeFileSync(path.join(outRoot, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));
})();
