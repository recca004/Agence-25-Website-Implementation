const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'impeccable', 'audit');
fs.mkdirSync(OUT, { recursive: true });
const routes = ['/', '/about/', '/work/', '/work/tcm-praxis-weissenberger-lu/', '/work/samaritains-fribourg/', '/work/lia-noble/', '/work/ecrin-du-felin/', '/services/', '/services/web-design/', '/services/online-booking/', '/services/e-commerce/', '/services/ai-automation/', '/services/website-care/', '/process/', '/contact/', '/privacy-policy/', '/legal-notice/', '/impeccable-missing-route/'];
const routeSet = new Set(routes.slice(0, 17));
const norm = (p) => {
  let clean = (p || '/').split('?')[0].replace(/^\/Agence-25-Website-Implementation/, '') || '/';
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (!clean.endsWith('/')) clean += '/';
  return clean;
};
(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const links = [];
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 40000 });
    await page.waitForTimeout(250);
    const found = await page.$$eval('a[href]', (as) => as.map((a) => ({ href: a.getAttribute('href'), text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80) })));
    for (const link of found) if (link.href && !/^(https?:|mailto:|tel:)/.test(link.href)) links.push({ source: route, ...link });
  }
  const unique = new Map();
  for (const link of links) {
    const [rawPath, hash] = link.href.split('#');
    const targetPath = norm(rawPath || link.source);
    const key = `${link.source}|${link.href}|${targetPath}|${hash || ''}`;
    if (!unique.has(key)) unique.set(key, { ...link, targetPath, hash: hash || '' });
  }
  const targetCache = new Map();
  const checks = [];
  for (const item of unique.values()) {
    const routeExists = routeSet.has(item.targetPath);
    let status = 0;
    let hashExists = true;
    if (routeExists) {
      if (!targetCache.has(item.targetPath)) {
        const resp = await page.goto(BASE + item.targetPath, { waitUntil: 'networkidle', timeout: 40000 }).catch(() => null);
        await page.waitForTimeout(350);
        const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map((el) => el.id));
        targetCache.set(item.targetPath, { status: resp?.status() || 0, ids: new Set(ids) });
      }
      const cached = targetCache.get(item.targetPath);
      status = cached.status;
      if (item.hash) hashExists = cached.ids.has(item.hash);
    }
    checks.push({ ...item, routeExists, status, hashExists, pass: routeExists && status > 0 && status < 400 && hashExists });
  }
  await browser.close();
  const report = { generatedAt: new Date().toISOString(), pagesScanned: routes.length, uniqueRenderedLinkChecks: checks.length, failures: checks.filter((x) => !x.pass), checks };
  fs.writeFileSync(path.join(OUT, 'link-audit-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ pagesScanned: report.pagesScanned, uniqueRenderedLinkChecks: report.uniqueRenderedLinkChecks, failures: report.failures.length }, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
