import { readFile, writeFile, mkdir, access, rm, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';

// Language-neutral app routes (18 per language). Every route is prerendered
// in English (root), French (/fr/) and Swiss Standard German (/de/) — 54
// public pages total, each with matching-language metadata, canonical and
// reciprocal hreflang alternates.
const neutralRoutes = [
  '/',
  '/about/',
  '/work/',
  '/services/',
  '/process/',
  '/contact/',
  '/start-a-project/',
  '/privacy-policy/',
  '/legal-notice/',
  '/work/tcm-praxis-weissenberger-lu/',
  '/work/samaritains-fribourg/',
  '/work/lia-noble/',
  '/work/ecrin-du-felin/',
  '/services/web-design/',
  '/services/online-booking/',
  '/services/e-commerce/',
  '/services/ai-automation/',
  '/services/website-care/',
];

const LOCALES = ['en', 'fr', 'de'];
const HTML_LANG = { en: 'en', fr: 'fr', de: 'de-CH' };
const HREFLANG = { en: 'en', fr: 'fr', de: 'de' };

function localePath(locale, path) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean;
  if (clean === '/') return `/${locale}/`;
  return `/${locale}${clean}`;
}

const localizedRoutes = [];
for (const locale of LOCALES) {
  for (const neutral of neutralRoutes) {
    localizedRoutes.push({ locale, logicalPath: localePath(locale, neutral), neutralPath: neutral });
  }
}

// The production canonical origin. Canonical and hreflang URLs are absolute
// production URLs on every build — the preview stays noindex/nofollow, so
// these never create duplicate-indexing risk and can be validated exactly as
// they will appear in production.
const SITE_ORIGIN = process.env.SITE_ORIGIN || 'https://agence25.com';
const SITE_ENV = process.env.SITE_ENV || (process.argv.includes('--production') ? 'production' : 'preview');

const dist = 'dist';
const ssrOutDir = 'dist-ssr';
const shell = await readFile(join(dist, 'index.html'), 'utf8');
if (!shell.includes('</head>')) throw new Error('Build HTML is missing its head');

// The client build already embedded the deployment base into its asset URLs;
// reuse exactly that base for the server build so prerendered links match.
const assetMatch = shell.match(/<script type="module" crossorigin src="([^"]*?)assets\//);
if (!assetMatch) throw new Error('Could not determine deployment base from built index.html');
const base = assetMatch[1] || '/';
console.log(`Preparing preview with deployment base "${base}"`);

// Build the server rendering bundle with the same base as the client build.
await viteBuild({
  base,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: ssrOutDir,
    emptyOutDir: true,
  },
});

const serverEntry = await import(pathToFileURL(join(process.cwd(), ssrOutDir, 'entry-server.js')).href);
const { renderRoute, getRouteMeta, parseRoute, getStructuredData } = serverEntry;

function escapeHtmlText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeHtmlAttribute(value) {
  return escapeHtmlText(value).replace(/"/g, '&quot;');
}

async function resolveFontPreloads() {
  const assetsDir = join(dist, 'assets');
  const files = await readdir(assetsDir);
  const wanted = ['inter-latin-wght-normal', 'geist-mono-latin-wght-normal'];
  const links = [];
  for (const prefix of wanted) {
    const file = files.find((f) => f.startsWith(prefix) && f.endsWith('.woff2'));
    if (!file) throw new Error('Primary font subset missing from build assets: ' + prefix);
    links.push(`<link rel="preload" as="font" type="font/woff2" href="${base}assets/${file}" crossorigin />`);
  }
  return links.join('\n    ');
}

function absoluteUrl(logicalPath) {
  return `${SITE_ORIGIN}${logicalPath}`;
}

function injectRoute(html, routeMeta, renderedApp, fontPreloads, routeContext) {
  let out = html;
  out = out.replace('</head>', `    ${fontPreloads}
  </head>`);

  // Language of the document.
  const langPattern = /<html lang="[^"]*">/;
  if (!langPattern.test(out)) throw new Error('Build HTML is missing its html lang attribute');
  out = out.replace(langPattern, `<html lang="${HTML_LANG[routeContext.locale]}">`);

  // Production canonical for this exact language version.
  const canonicalUrl = absoluteUrl(routeContext.logicalPath);
  const canonicalTag = `<link rel="canonical" href="${escapeHtmlAttribute(canonicalUrl)}" />`;
  // Reciprocal hreflang alternates across the three language versions plus x-default.
  const hreflangLinks = [
    ...LOCALES.map(
      (l) =>
        `  <link rel="alternate" hreflang="${HREFLANG[l]}" href="${escapeHtmlAttribute(absoluteUrl(localePath(l, routeContext.neutralPath)))}" />`,
    ),
    `  <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttribute(absoluteUrl(routeContext.neutralPath))}" />`,
  ].join('\n');
  const ogLocale = routeContext.locale === 'en' ? 'en_US' : routeContext.locale === 'fr' ? 'fr_CH' : 'de_CH';
  // JSON-LD structured data, built from verified visible content only
  // (Organization/ProfessionalService, WebSite, Service, BreadcrumbList).
  // Escaped for safe embedding: '<' must never appear raw inside a script tag.
  const structuredData = getStructuredData(parseRoute(routeContext.neutralPath), routeContext.locale, SITE_ORIGIN);
  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\u003c');
  const ogImageUrl = `${SITE_ORIGIN}/og-image.png`;
  out = out.replace(
    '</head>',
    `    ${canonicalTag}
${hreflangLinks}
    <meta property="og:url" content="${escapeHtmlAttribute(canonicalUrl)}" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:site_name" content="Agence 25" />
    <script type="application/ld+json">${jsonLd}</script>
  </head>`,
  );

  // Social sharing image: crawlers require an absolute URL; replace the
  // shell's build-relative reference with the production absolute URL.
  const ogImagePattern = /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/;
  if (!ogImagePattern.test(out)) throw new Error('Build HTML is missing its og:image');
  out = out.replace(
    ogImagePattern,
    `<meta property="og:image" content="${escapeHtmlAttribute(ogImageUrl)}" />`,
  );

  const titlePattern = /<title>[^<]*<\/title>/;
  if (!titlePattern.test(out)) throw new Error('Build HTML is missing its title element');
  out = out.replace(titlePattern, `<title>${escapeHtmlText(routeMeta.title)}</title>`);

  const descriptionPattern = /<meta\s+name="description"\s+content="[^"]*"\s*\/>/;
  if (!descriptionPattern.test(out)) throw new Error('Build HTML is missing its meta description');
  out = out.replace(
    descriptionPattern,
    `<meta name="description" content="${escapeHtmlAttribute(routeMeta.description)}" />`,
  );

  const ogTitlePattern = /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/;
  if (!ogTitlePattern.test(out)) throw new Error('Build HTML is missing its og:title');
  out = out.replace(
    ogTitlePattern,
    `<meta property="og:title" content="${escapeHtmlAttribute(routeMeta.ogTitle)}" />`,
  );

  const ogDescriptionPattern = /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/;
  if (!ogDescriptionPattern.test(out)) throw new Error('Build HTML is missing its og:description');
  out = out.replace(
    ogDescriptionPattern,
    `<meta property="og:description" content="${escapeHtmlAttribute(routeMeta.ogDescription)}" />`,
  );

  // Preview indexing protection is mandatory on every generated route.
  if (!out.includes('name="robots"')) {
    out = out.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  }

  const rootPattern = '<div id="root"></div>';
  if (!out.includes(rootPattern)) throw new Error('Build HTML is missing its empty root element');
  out = out.replace(rootPattern, `<div id="root">${renderedApp}</div>`);

  return out;
}

// React's static prerender emits complete Suspense content either inline
// or as a streaming patch (fallback plus a hidden segment plus scripts),
// depending on internal scheduling. For static hosting the patch form would
// leave the loading fallback visible without JavaScript, so normalize it into
// the identical inline boundary form React produces for completed boundaries.
function normalizePrerenderedHtml(rendered, logicalPath) {
  const segments = rendered.match(/<div hidden id="S:\d+">/g) || [];
  if (segments.length === 0) return rendered;
  if (segments.length > 1) {
    throw new Error(`Multiple suspense segments in ${logicalPath}; extend the normalizer deliberately`);
  }

  // Streaming bootstrap/patch scripts are meaningless in static output; the
  // application never renders script elements of its own.
  let out = rendered.replace(/<script>[\s\S]*?<\/script>/g, '');

  // Extract the hidden segment content with balanced-div scanning.
  const segOpen = out.match(/<div hidden id="S:0">/);
  if (!segOpen) throw new Error(`Suspense segment missing after script removal in ${logicalPath}`);
  const contentStart = segOpen.index + segOpen[0].length;
  let depth = 1;
  let cursor = contentStart;
  while (depth > 0) {
    const nextOpen = out.indexOf('<div', cursor);
    const nextClose = out.indexOf('</div>', cursor);
    if (nextClose === -1) throw new Error(`Unbalanced suspense segment in ${logicalPath}`);
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth += 1;
      cursor = nextOpen + 4;
    } else {
      depth -= 1;
      cursor = nextClose + 6;
    }
  }
  const segmentContent = out.slice(contentStart, cursor - 6);
  if (segmentContent.length < 400) {
    throw new Error(`Suspense segment content suspiciously small in ${logicalPath}`);
  }
  out = out.slice(0, segOpen.index) + out.slice(cursor);

  // Replace the fallback boundary span with the inline completed-boundary form.
  const openMarker = '<!--$?--><template id="B:0"></template>';
  const openIdx = out.indexOf(openMarker);
  if (openIdx === -1) throw new Error(`Fallback boundary marker missing in ${logicalPath}`);
  const closeIdx = out.indexOf('<!--/$-->', openIdx);
  if (closeIdx === -1) throw new Error(`Fallback boundary close missing in ${logicalPath}`);
  out =
    out.slice(0, openIdx) +
    '<!--$-->' +
    segmentContent +
    '<!--/$-->' +
    out.slice(closeIdx + '<!--/$-->'.length);

  if (out.includes('<template id="B:') || out.includes('hidden id="S:')) {
    throw new Error(`Streaming patch residue left in normalized output for ${logicalPath}`);
  }
  return out;
}

async function renderRouteHtml(logicalPath) {
  const rendered = normalizePrerenderedHtml(await renderRoute(logicalPath), logicalPath);
  for (const fallbackText of ['Loading page', 'Chargement de la page', 'Seite wird geladen']) {
    if (rendered.includes(fallbackText)) {
      throw new Error(`Prerendered fallback leaked into static output for ${logicalPath}`);
    }
  }
  if (rendered.length < 500) {
    throw new Error(`Prerendered output suspiciously small (${rendered.length} chars) for ${logicalPath}`);
  }
  return rendered;
}

const fontPreloads = await resolveFontPreloads();

let totalBytes = 0;
const sitemapEntries = [];
for (const routeContext of localizedRoutes) {
  const routeMeta = getRouteMeta(parseRoute(routeContext.logicalPath), routeContext.locale);
  const renderedApp = await renderRouteHtml(routeContext.logicalPath);
  const html = injectRoute(shell, routeMeta, renderedApp, fontPreloads, routeContext);
  const dir = join(dist, routeContext.logicalPath.slice(1));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
  totalBytes += html.length;
  sitemapEntries.push(routeContext);
}

// 404 fallbacks: one per language. The root 404.html (English) is what static
// hosts serve for unknown paths; the language variants ship for production
// host configuration.
for (const locale of LOCALES) {
  const logicalPath = localePath(locale, '/404');
  const notFoundMeta = getRouteMeta(parseRoute(logicalPath), locale);
  const notFoundApp = await renderRouteHtml(logicalPath);
  const context = { locale, logicalPath, neutralPath: '/404' };
  const html = injectRoute(shell, notFoundMeta, notFoundApp, fontPreloads, context);
  if (locale === 'en') {
    await writeFile(join(dist, '404.html'), html);
  } else {
    await writeFile(join(dist, locale, '404.html'), html);
  }
}
await writeFile(join(dist, '.nojekyll'), '');

// XML sitemap: every language version with its reciprocal alternates. The
// URLs are absolute production URLs — correct for the production submission
// and validatable in the preview build.
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${localizedRoutes
  .filter((r) => !r.neutralPath.startsWith('/404'))
  .map((r) => {
    const alternates = [
      ...LOCALES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${escapeHtmlAttribute(absoluteUrl(localePath(l, r.neutralPath)))}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtmlAttribute(absoluteUrl(r.neutralPath))}"/>`,
    ].join('\n');
    return `  <url>
    <loc>${escapeHtmlText(absoluteUrl(r.logicalPath))}</loc>
${alternates}
  </url>`;
  })
  .join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemapXml);

// robots.txt: the review environment stays fully excluded; the production
// configuration (allowing crawling and referencing the sitemap) is generated
// only for production builds — see docs/PRODUCTION-INTEGRATION.md.
const robotsTxt =
  SITE_ENV === 'production'
    ? `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`
    : `User-agent: *
Disallow: /
`;
await writeFile(join(dist, 'robots.txt'), robotsTxt);

for (const routeContext of localizedRoutes) {
  await access(join(dist, routeContext.logicalPath.slice(1), 'index.html'));
}

const projectImages = [
  'images/projects/tcm-praxis-weissenberger-lu.webp',
  'images/projects/samaritains-fribourg.webp',
  'images/projects/lia-noble.webp',
  'images/projects/ecrin-du-felin.webp',
];
for (const img of projectImages) {
  await access(join(dist, img));
}

for (const path of ['docs', 'assets/aistudio', '.env', '.env.example']) {
  let exists = false;
  try {
    await access(join(dist, path));
    exists = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (exists) throw new Error('Private project material in preview build: ' + path);
}

console.log(
  `Prerendered ${localizedRoutes.length} localized routes + ${LOCALES.length} error pages (${(totalBytes / 1024).toFixed(0)} kB static HTML)`,
);
await rm(ssrOutDir, { recursive: true, force: true });
