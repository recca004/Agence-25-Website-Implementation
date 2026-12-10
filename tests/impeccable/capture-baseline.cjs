const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const root = process.cwd();
const outRoot = path.join(root, 'test-results', 'impeccable', 'baseline');
const routes = [
  '/',
  '/services/',
  '/services/web-design/',
  '/services/online-booking/',
  '/services/e-commerce/',
  '/services/ai-automation/',
  '/services/website-care/',
  '/work/',
  '/work/tcm-praxis-weissenberger-lu/',
  '/work/samaritains-fribourg/',
  '/work/lia-noble/',
  '/work/ecrin-du-felin/',
  '/process/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/legal-notice/',
  '/impeccable-missing-route/',
];
const widths = [390, 768, 1024, 1280, 1440, 1920];
const themes = ['dark', 'light'];
const hostedKeyRoutes = new Set(['/', '/services/', '/services/web-design/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/process/', '/about/', '/contact/', '/impeccable-missing-route/']);
const fullPageRoutes = new Set(['/', '/services/', '/services/web-design/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/process/', '/about/', '/contact/', '/impeccable-missing-route/']);
const fullPageWidths = new Set([390, 768, 1440]);

function slug(route) {
  return route === '/' ? 'home' : route.replace(/^\//, '').replace(/\/$/, '').replaceAll('/', '__');
}
function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}
function urlFor(base, route) {
  return base.replace(/\/$/, '') + route;
}
async function settle(page, fullPage) {
  await page.waitForTimeout(1400);
  if (fullPage) {
    await page.evaluate(async () => {
      const step = Math.max(360, Math.floor(window.innerHeight * 0.72));
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 90));
      }
      window.scrollTo(0, 0);
      await new Promise((resolve) => setTimeout(resolve, 160));
    });
  }
}
async function collectMetrics(page, consoleMessages) {
  const metrics = await page.evaluate(() => {
    const de = document.documentElement;
    const body = document.body;
    const rectOf = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
    };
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
      headerRect: rectOf(document.querySelector('header')),
      footerRect: rectOf(document.querySelector('footer')),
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

async function captureSet(browser, env, base, routesToCapture, widthList, captureFullPages) {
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
    for (const width of widthList) {
      await page.setViewportSize({ width, height: width < 500 ? 844 : 950 });
      for (const route of routesToCapture) {
        consoleMessages.length = 0;
        const fullPage = captureFullPages && fullPageRoutes.has(route) && fullPageWidths.has(width);
        const kind = fullPage ? 'fullpage' : 'viewport';
        const dir = path.join(outRoot, env, kind, theme, String(width));
        ensure(dir);
        const file = path.join(dir, `${slug(route)}.jpg`);
        const started = Date.now();
        let status = null;
        let error = null;
        try {
          const response = await page.goto(urlFor(base, route), { waitUntil: 'domcontentloaded', timeout: 45000 });
          status = response ? response.status() : null;
          await settle(page, fullPage);
          await page.screenshot({ path: file, type: 'jpeg', quality: 84, fullPage });
        } catch (err) {
          error = err.message;
        }
        const metrics = await collectMetrics(page, consoleMessages).catch((err) => ({ metricsError: err.message }));
        records.push({
          env,
          base,
          route,
          width,
          theme,
          kind,
          status,
          error,
          durationMs: Date.now() - started,
          screenshot: path.relative(root, file).replaceAll('\\', '/'),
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
  ensure(outRoot);
  const browser = await chromium.launch({ headless: true });
  const all = [];
  try {
    all.push(...await captureSet(browser, 'local', 'http://localhost:3000', routes, widths, true));
    const hostedWidths = [390, 768, 1024, 1280, 1440, 1920];
    all.push(...await captureSet(browser, 'hosted', 'https://recca004.github.io/Agence-25-Website-Implementation', routes.filter((r) => hostedKeyRoutes.has(r)), hostedWidths, false));
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(outRoot, 'metrics.json'), JSON.stringify(all, null, 2));
  const summary = {
    records: all.length,
    errors: all.filter((r) => r.error || (r.status && r.status >= 400 && !r.route.includes('missing'))).length,
    horizontalOverflow: all.filter((r) => r.horizontalOverflow).map((r) => `${r.env}/${r.theme}/${r.width}${r.route}`),
    brokenImages: all.filter((r) => (r.brokenImages || []).length).map((r) => `${r.env}/${r.theme}/${r.width}${r.route}`),
    consoleErrors: all.filter((r) => (r.consoleErrors || []).length).map((r) => `${r.env}/${r.theme}/${r.width}${r.route}`),
  };
  fs.writeFileSync(path.join(outRoot, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));
})();
