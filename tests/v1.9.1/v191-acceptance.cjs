const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9.1');
fs.mkdirSync(OUT, { recursive: true });

const routes = ['/','/about/','/work/','/work/tcm-praxis-weissenberger-lu/','/work/samaritains-fribourg/','/work/lia-noble/','/work/ecrin-du-felin/','/services/','/services/web-design/','/services/online-booking/','/services/e-commerce/','/services/ai-automation/','/services/website-care/','/process/','/contact/','/privacy-policy/','/legal-notice/'];
const serviceRoutes = ['/services/web-design/','/services/online-booking/','/services/e-commerce/','/services/ai-automation/','/services/website-care/'];
const homepageWidths = [320,360,390,430,480,600,768,820,1024,1100,1280,1366,1440,1600,1920,2560,3440];
const routeWidths = [320,390,768,1024,1280,1440,1920];

async function measureProcess(page) {
  return page.evaluate(() => {
    const outer = document.querySelector('#process .grid.grid-cols-1');
    if (!outer) return null;
    const box = outer.getBoundingClientRect();
    const cards = [...outer.querySelectorAll('[data-process-step]')].map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, left: r.left, relLeft: r.left - box.left, top: r.top, width: r.width, height: r.height };
    });
    const svg = outer.querySelector(':scope > svg');
    const circles = svg ? [...svg.querySelectorAll('circle')].map((circle) => {
      const cx = Number(circle.getAttribute('cx'));
      const cy = Number(circle.getAttribute('cy'));
      const point = svg.createSVGPoint();
      point.x = cx;
      point.y = cy;
      const screen = point.matrixTransform(circle.getScreenCTM());
      return { cx, cy, screenX: screen.x, screenY: screen.y, relX: screen.x - box.left, relY: screen.y - box.top };
    }) : [];
    const line = svg?.querySelector('path');
    const values = line ? (line.getAttribute('d') || '').match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [] : [];
    const ys = values.filter((_, i) => i % 2 === 1);
    return {
      boxWidth: box.width,
      cards,
      circles,
      xDeltas: cards.map((card, i) => circles[i] ? Math.abs(card.x - circles[i].screenX) : null),
      hasSvg: Boolean(svg),
      lineMaxY: ys.length ? Math.max(...ys) : null,
      fifthWidthDelta: cards[4] ? Math.abs(cards[4].width - box.width) : null,
    };
  });
}

async function measureServiceHero(page) {
  return page.evaluate(() => {
    const h1 = document.querySelector('#service-detail-heading');
    const description = h1?.nextElementSibling;
    const links = [...document.querySelectorAll('main a')];
    const primary = links.find((a) => a.textContent.trim() && !a.textContent.includes('Back to all services') && !a.textContent.includes('See our process'));
    const secondary = links.find((a) => a.textContent.includes('See our process'));
    const artwork = [...document.querySelectorAll('[data-service-illustration]')].find((el) => el.getBoundingClientRect().width > 0 && getComputedStyle(el).display !== 'none');
    if (!h1 || !description || !primary || !secondary || !artwork) return null;
    const hr = h1.getBoundingClientRect();
    const dr = description.getBoundingClientRect();
    const pr = primary.getBoundingClientRect();
    const sr = secondary.getBoundingClientRect();
    const ar = artwork.getBoundingClientRect();
    return {
      textColumnDelta: Math.max(Math.abs(hr.left - dr.left), Math.abs(dr.left - pr.left)),
      verticalOrder: hr.bottom <= dr.top && dr.bottom <= pr.top,
      ctasAdjacent: Math.abs(pr.bottom - sr.bottom) < 52 || Math.abs(pr.top - sr.top) < 20,
      artworkVisible: ar.width > 80 && ar.height > 40,
      artworkRightOfText: ar.left > hr.left + Math.min(360, hr.width * 0.7),
      artworkBelowCtas: ar.top >= Math.max(pr.bottom, sr.bottom) - 2,
      artworkSize: artwork.getAttribute('data-illustration-size'),
      artworkBox: { left: ar.left, top: ar.top, width: ar.width, height: ar.height },
    };
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const R = { homepageWidths: {}, routeOverflow: [], process: {}, serviceHeroes: {}, illustrations: {}, particles: {}, motion: {}, buttons: {}, errors: [], consoleErrors: [] };

  for (const width of homepageWidths) {
    for (const theme of ['dark', 'light']) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      page.on('pageerror', (e) => R.errors.push(`${width}/${theme}:${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') R.consoleErrors.push(`${width}/${theme}:${m.text()}`); });
      await page.addInitScript((t) => localStorage.setItem('agence25-theme', t), theme);
      await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(320);
      R.homepageWidths[`${width}-${theme}`] = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        canvasCount: document.querySelectorAll('canvas').length,
        ribbonPresent: document.body.innerHTML.includes('BlueRibbonBackdrop') || document.body.innerHTML.includes('ribbon-sweep'),
      }));
      await context.close();
    }
  }

  for (const width of routeWidths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    for (const route of routes) {
      const response = await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(90);
      R.routeOverflow.push({
        width,
        route,
        status: response?.status() || 0,
        h1Count: await page.locator('h1').count(),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
      });
    }
    await context.close();
  }

  for (const width of [390, 767, 768, 769, 1023, 1024, 1025, 1279, 1280, 1281, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 950 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.locator('#process').scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    R.process[width] = await measureProcess(page);
    await context.close();
  }

  for (const route of serviceRoutes) {
    for (const [label, width] of [['desktop', 1440], ['mobile', 390]]) {
      const context = await browser.newContext({ viewport: { width, height: 950 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(240);
      R.serviceHeroes[`${route}-${label}`] = await measureServiceHero(page);
      if (label === 'desktop') {
        R.illustrations[route] = await page.evaluate(() => [...document.querySelectorAll('[data-service-illustration]')].map((el) => ({
          service: el.getAttribute('data-service-illustration'),
          size: el.getAttribute('data-illustration-size'),
          shapeCount: el.querySelectorAll('rect,path,circle,ellipse').length,
          visible: el.getBoundingClientRect().width > 0,
        })));
      }
      await context.close();
    }
  }

  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto(BASE + '/services/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(250);
    R.illustrations.servicesOverview = await page.evaluate(() => [...document.querySelectorAll('#choose-a-service [data-service-illustration]')].map((el) => ({
      service: el.getAttribute('data-service-illustration'),
      size: el.getAttribute('data-illustration-size'),
      shapeCount: el.querySelectorAll('rect,path,circle,ellipse').length,
      visible: el.getBoundingClientRect().width > 0,
    })));
    R.particles.servicesIntro = await page.evaluate(() => {
      const field = document.querySelector('[data-particle-variant]');
      const circles = field ? [...field.querySelectorAll('circle')] : [];
      return {
        count: circles.length,
        edgeValues: circles.map((c) => Number(c.getAttribute('data-edge-fade') || 1)),
        fadedCount: circles.filter((c) => Number(c.getAttribute('data-edge-fade') || 1) < 0.8).length,
      };
    });
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(500);
    R.motion.canvasCount = await page.locator('canvas').count();
    R.motion.desktopMovingCards = await page.evaluate(() => [...document.querySelectorAll('div.pointer-events-none.absolute.inset-0')].filter((el) => el.className.includes('lg:block')).flatMap((el) => [...el.querySelectorAll(':scope > button')]).length);
    const target = page.locator('#services .particle-field-animated').first();
    await page.locator('#services').scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    R.motion.particleInitiallyUnpaused = await target.evaluate((el) => !el.classList.contains('particle-field-paused')).catch(() => false);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(700);
    R.motion.particlePausedOffscreen = await target.evaluate((el) => el.classList.contains('particle-field-paused')).catch(() => false);
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(450);
    R.motion.mobileWorkImages = await page.locator('#work img').count();
    R.motion.mobileMovingLayerVisible = await page.evaluate(() => {
      const el = [...document.querySelectorAll('div.pointer-events-none.absolute.inset-0')].find((node) => node.className.includes('lg:block'));
      return Boolean(el) && getComputedStyle(el).display !== 'none';
    });
    R.motion.reducedParticleAnimation = await page.locator('.particle-field-motion').first().evaluate((el) => getComputedStyle(el).animationName).catch(() => 'missing');
    await page.goto(BASE + '/services/web-design/', { waitUntil: 'networkidle', timeout: 30000 });
    R.motion.reducedServiceSignalAnimation = await page.locator('.service-signal').first().evaluate((el) => getComputedStyle(el).animationName).catch(() => 'missing');
    R.buttons.mobileHero = await page.evaluate(() => [...document.querySelectorAll('main a')].slice(0, 3).map((a) => {
      const r = a.getBoundingClientRect();
      return { text: a.textContent.trim(), width: r.width, height: r.height };
    }));
    await context.close();
  }

  R.buttons.standaloneTouchTargets = {};
  for (const width of [390, 768]) {
    const context = await browser.newContext({ viewport: { width, height: 950 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 30000 });
    const headerFooter = await page.evaluate(() => {
      const measure = (nodes) => nodes.map((a) => {
        const r = a.getBoundingClientRect();
        return { text: a.textContent.trim().replace(/\s+/g, ' '), width: r.width, height: r.height };
      }).filter((a) => a.width > 0 && a.height > 0);
      return {
        header: measure([...document.querySelectorAll('header nav a')]),
        footer: measure([...document.querySelectorAll('footer a')]),
      };
    });
    await page.goto(BASE + '/services/', { waitUntil: 'networkidle', timeout: 30000 });
    const budget = await page.evaluate(() => [...document.querySelectorAll('#service-budget a')].map((a) => {
      const r = a.getBoundingClientRect();
      return { text: a.textContent.trim().replace(/\s+/g, ' '), width: r.width, height: r.height };
    }).filter((a) => a.width > 0 && a.height > 0));
    R.buttons.standaloneTouchTargets[width] = { ...headerFooter, budget };
    await context.close();
  }

  await browser.close();

  const desktop = R.process[1440];
  const mobile = R.process[390];
  const desktopAlignmentPass = Boolean(desktop)
    && desktop.cards.length === 5
    && desktop.circles.length === 5
    && desktop.xDeltas.length === 5
    && desktop.xDeltas.every((x) => typeof x === 'number' && Number.isFinite(x) && x <= 2);
  const mobileGutterPass = Boolean(mobile?.hasSvg)
    && mobile.cards.length === 5
    && mobile.circles.length === 5
    && mobile.circles.every((circle, i) => circle.relX < mobile.cards[i].relLeft - 4 && circle.relX > mobile.cards[i].relLeft - 30)
    && mobile.lineMaxY !== null
    && mobile.lineMaxY <= mobile.circles[mobile.circles.length - 1].cy + 0.5;
  const tabletPass = [768, 1024].every((w) => R.process[w] && !R.process[w].hasSvg && R.process[w].cards.length === 5 && R.process[w].fifthWidthDelta <= 2);
  const heroPass = serviceRoutes.every((route) => {
    const d = R.serviceHeroes[`${route}-desktop`];
    const m = R.serviceHeroes[`${route}-mobile`];
    return d?.textColumnDelta <= 2 && d.verticalOrder && d.artworkVisible && d.artworkRightOfText && d.artworkSize === 'hero'
      && m?.verticalOrder && m.artworkVisible && m.artworkBelowCtas && m.artworkSize === 'compact';
  });
  const variantPass = serviceRoutes.every((route) => {
    const variants = R.illustrations[route] || [];
    const compact = variants.find((v) => v.size === 'compact');
    const hero = variants.find((v) => v.size === 'hero');
    return compact && hero && hero.shapeCount > compact.shapeCount;
  }) && (R.illustrations.servicesOverview || []).some((v) => v.size === 'standard' && v.shapeCount > 14);

  R.summary = {
    homepageOverflowFailures: Object.entries(R.homepageWidths).filter(([, v]) => v.overflow).map(([k]) => k),
    ribbonFailures: Object.entries(R.homepageWidths).filter(([, v]) => v.ribbonPresent).map(([k]) => k),
    routeOverflowFailures: R.routeOverflow.filter((r) => r.overflow || r.status !== 200 || r.h1Count !== 1),
    desktopAlignment: desktop?.xDeltas,
    desktopAlignmentPass,
    mobileGutterPass,
    tabletPass,
    heroPass,
    variantPass,
    particleEdgePass: (R.particles.servicesIntro?.count || 0) > 0 && R.particles.servicesIntro.fadedCount > 0,
    offscreenPausePass: R.motion.particleInitiallyUnpaused && R.motion.particlePausedOffscreen,
    reducedMotionPass: R.motion.reducedParticleAnimation === 'none' && R.motion.reducedServiceSignalAnimation === 'none',
    canvasCount: R.motion.canvasCount,
    mobileWorkImages: R.motion.mobileWorkImages,
    mobileDuplicateMovingLayer: R.motion.mobileMovingLayerVisible,
    minMobileButtonHeight: Math.min(...(R.buttons.mobileHero || []).map((b) => b.height)),
    standaloneTouchTargetPass: [390, 768].every((width) => {
      const groups = R.buttons.standaloneTouchTargets?.[width];
      if (!groups) return false;
      const footerPass = (groups.footer || []).length > 0 && groups.footer.every((item) => item.height >= 44);
      const budgetPass = (groups.budget || []).length > 0 && groups.budget.every((item) => item.height >= 44);
      const headerPass = width === 390 || ((groups.header || []).length > 0 && groups.header.every((item) => item.height >= 44));
      return footerPass && budgetPass && headerPass;
    }),
    errors: R.errors.length,
    consoleErrors: R.consoleErrors.length,
  };

  fs.writeFileSync(path.join(OUT, 'v191-acceptance-report.json'), JSON.stringify(R, null, 2));
  console.log(JSON.stringify(R.summary, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
