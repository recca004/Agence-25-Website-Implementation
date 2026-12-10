async function measureHomepageViewport(page) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(80);
  return page.evaluate(() => {
    const rect = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height, top: r.top, right: r.right, bottom: r.bottom, left: r.left };
    };
    const hero = document.querySelector('#hero');
    const header = document.querySelector('header');
    const grid = document.querySelector('.hero-grid');
    const strip = hero?.querySelector(':scope > div:last-child');
    const work = document.querySelector('#work');
    const h1 = hero?.querySelector('h1');
    const layer = document.querySelector('.hero-artwork-layer');
    const stage = document.querySelector('[data-hero-visual-stage]');
    const heroStyle = hero ? getComputedStyle(hero) : null;
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const buttons = [...(hero?.querySelectorAll('a') || [])]
      .filter((a) => /See our work|Start a project/i.test(a.textContent || ''))
      .map((a) => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' '), rect: rect(a) }));
    const movingLayer = [...document.querySelectorAll('div.pointer-events-none.absolute.inset-0')]
      .find((el) => el.classList.contains('z-[25]'));
    const cards = [...document.querySelectorAll('div.pointer-events-none.absolute.inset-0 > a')]
      .map((el) => rect(el));
    const probeApi = window.__AGENCE25_HERO_SCULPTURE_PROBE__;
    const h1Rect = rect(h1);
    const lineHeight = h1Style ? Number.parseFloat(h1Style.lineHeight) : 0;
    return {
      viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio },
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      header: rect(header),
      hero: rect(hero),
      heroStyle: heroStyle ? {
        paddingTop: Number.parseFloat(heroStyle.paddingTop),
        minHeight: heroStyle.minHeight,
        maxHeight: heroStyle.maxHeight,
        overflowY: heroStyle.overflowY,
      } : null,
      grid: rect(grid),
      strip: rect(strip),
      work: rect(work),
      h1: h1Rect ? { ...h1Rect, lineHeight, lines: lineHeight ? Math.round(h1Rect.height / lineHeight) : 0, fontSize: h1Style ? Number.parseFloat(h1Style.fontSize) : 0 } : null,
      buttons,
      layer: rect(layer),
      stage: rect(stage),
      cards,
      movingCardCount: cards.length,
      isDesktopInteractive: Boolean(movingLayer),
      canvasCount: document.querySelectorAll('canvas').length,
      sculpture: probeApi ? {
        rendered: probeApi.measureRenderedBounds(),
        rotationBounds: probeApi.measureRotationBounds(),
        framing: probeApi.getFraming(),
      } : null,
    };
  });
}

function validateHomepageViewport(probe, options = {}) {
  const { desktop = true, expectInteractive = true, expectSculpture = true, label = 'homepage' } = options;
  const issues = [];
  const add = (key, message, details) => issues.push({ key, message, details });
  if (!probe || probe.error) {
    add('measurement-missing', `${label}: homepage measurement missing`, probe && probe.error);
    return issues;
  }
  if (probe.overflow > 1) add('horizontal-overflow', `${label}: horizontal overflow`, probe.overflow);
  if (!probe.header || Math.abs(probe.header.height - 72) > 1) add('header-height', `${label}: fixed header height is not 72px`, probe.header);
  if (Boolean(probe.isDesktopInteractive) !== Boolean(expectInteractive)) add('interactive-mode', `${label}: desktop interactive Hero-to-Work mode does not match the expected breakpoint/motion state`, { expected: expectInteractive, actual: probe.isDesktopInteractive, movingCards: probe.movingCardCount });
  if (!probe.hero || !probe.strip || !probe.work) {
    add('hero-structure-missing', `${label}: hero, strip, or work section measurement missing`, null);
    return issues;
  }
  if (probe.heroStyle?.maxHeight !== 'none') add('hero-max-height', `${label}: hero must not use a fixed maximum height`, probe.heroStyle);
  if (probe.heroStyle?.overflowY === 'hidden') add('hero-overflow-clipping', `${label}: hero clips its own vertical overflow`, probe.heroStyle);

  if (desktop) {
    if (Math.abs((probe.heroStyle?.paddingTop || 0) - 72) > 1) add('header-offset', `${label}: hero top offset does not equal the actual header height`, probe.heroStyle);
    if (Math.abs(probe.hero.height - probe.viewport.height) > 2) add('hero-viewport-fit', `${label}: desktop hero height does not fit the available viewport`, { hero: probe.hero.height, viewport: probe.viewport.height });
    if (probe.strip.bottom > probe.viewport.height + 1) add('strip-initially-visible', `${label}: information strip extends below the initial viewport`, { stripBottom: probe.strip.bottom, viewport: probe.viewport.height });
    if (Math.abs(probe.work.top - probe.viewport.height) > 2) add('work-boundary', `${label}: Selected Work does not begin at the initial viewport boundary`, { workTop: probe.work.top, viewport: probe.viewport.height });
    for (const button of probe.buttons) {
      if (!button.rect || button.rect.bottom > probe.viewport.height + 1 || button.rect.top < 72 || button.rect.width < 20) add('hero-button-visible', `${label}: hero button is not visible and reachable at initial load`, button);
    }
    if (probe.buttons.length < 2) add('hero-button-count', `${label}: fewer than two hero CTAs were measured`, probe.buttons.length);
    if (probe.layer && Math.abs(probe.strip.top - probe.layer.bottom) > 1.5) add('artwork-strip-gap', `${label}: unnecessary gap remains between artwork layer and information strip`, { layerBottom: probe.layer.bottom, stripTop: probe.strip.top });
    if (!probe.h1 || probe.h1.lines < 4 || probe.h1.lines > 5) add('hero-heading-composition', `${label}: homepage heading should compose to four or five desktop lines`, probe.h1);
    if (expectInteractive) {
      if (probe.cards.length !== 4) add('preview-count', `${label}: expected four initial desktop portfolio previews`, probe.cards.length);
      for (const card of probe.cards) {
        if (!card) continue;
        if (card.right > probe.viewport.width + 2) add('preview-viewport-boundary', `${label}: portfolio preview leaves the viewport`, card);
        if (probe.stage && card.right > probe.stage.right + 10) add('preview-intended-area', `${label}: portfolio preview leaves its intended visual area`, { card, stage: probe.stage });
        if (probe.strip && card.bottom > probe.strip.top + 2) add('preview-vertical-area', `${label}: portfolio preview intrudes into the information strip`, { card, strip: probe.strip });
        if (card.width < 95 || card.width > 235) add('preview-size', `${label}: portfolio preview size is outside the approved approximate range`, card);
      }
    }
    if (expectSculpture) {
      if (!probe.sculpture) add('sculpture-probe-missing', `${label}: projected sculpture measurement is unavailable`, null);
      else {
        if (!probe.sculpture.rendered.withinCanvas) add('sculpture-current-clipping', `${label}: current projected sculpture bounds clip the canvas`, probe.sculpture.rendered);
        const worstY = probe.sculpture.rotationBounds.maxAbsY * probe.sculpture.framing.framingScale;
        if (worstY > 0.92) add('sculpture-rotation-clipping', `${label}: fitted sculpture can clip vertically during the permitted rotation range`, { worstY, bounds: probe.sculpture.rotationBounds, framing: probe.sculpture.framing });
        const worstXEdge = Math.abs(probe.sculpture.framing.centerNdcX || 0) + (probe.sculpture.framing.radiusX || 0) * probe.sculpture.framing.framingScale;
        if (worstXEdge > 0.95) add('sculpture-horizontal-clipping', `${label}: fitted sculpture can clip horizontally during the permitted rotation range`, { worstXEdge, framing: probe.sculpture.framing });
      }
    }
  }
  return issues;
}

async function measureServicesOverview(page) {
  return page.evaluate(() => {
    const rect = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height, top: r.top, right: r.right, bottom: r.bottom, left: r.left };
    };
    const intro = document.querySelector('#services-intro');
    const artwork = document.querySelector('[data-services-overview-artwork] [data-service-illustration="connected-services"]');
    const together = document.querySelector('#services-together');
    const shortcut = [...(intro?.querySelectorAll('a') || [])].find((a) => /Website design/i.test(a.textContent || ''));
    const introText = intro?.textContent || '';
    return {
      viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio },
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      intro: rect(intro),
      artwork: rect(artwork),
      artworkVisible: artwork ? getComputedStyle(artwork).display !== 'none' && rect(artwork).width > 0 : false,
      oldPanels: /Self-service appointments|Product discovery\s*&?\s*checkout/i.test(introText),
      oldImages: intro ? intro.querySelectorAll('img').length : 99,
      shortcut: rect(shortcut),
      togetherPresent: Boolean(together),
      togetherTcmImages: together ? together.querySelectorAll('img[alt*="TCM"],img[alt*="Weissenberger"]').length : 0,
      connectedServiceCount: document.querySelectorAll('[data-service-illustration="connected-services"]').length,
    };
  });
}

function validateServicesOverview(probe, options = {}) {
  const { desktop = true, label = 'services overview' } = options;
  const issues = [];
  const add = (key, message, details) => issues.push({ key, message, details });
  if (!probe || probe.error) {
    add('measurement-missing', `${label}: services measurement missing`, probe && probe.error);
    return issues;
  }
  if (probe.overflow > 1) add('horizontal-overflow', `${label}: horizontal overflow`, probe.overflow);
  if (probe.oldPanels) add('old-info-panels-present', `${label}: obsolete booking/shop information panels remain in the Services introduction`, null);
  if (probe.oldImages !== 0) add('old-project-preview-present', `${label}: project screenshot remains in the Services introduction`, probe.oldImages);
  if (!probe.togetherPresent || probe.togetherTcmImages < 1) add('connected-case-missing', `${label}: real TCM connected-services case example is not preserved`, { present: probe.togetherPresent, images: probe.togetherTcmImages });
  if (desktop) {
    if (!probe.artworkVisible || !probe.artwork || probe.artwork.width < 300 || probe.artwork.height < 150) add('overview-artwork-visibility', `${label}: connected-services overview artwork is not visible at desktop size`, probe.artwork);
    if (probe.connectedServiceCount !== 1) add('overview-artwork-count', `${label}: exactly one connected-services overview illustration is expected`, probe.connectedServiceCount);
  }
  return issues;
}

module.exports = {
  measureHomepageViewport,
  validateHomepageViewport,
  measureServicesOverview,
  validateServicesOverview,
};
