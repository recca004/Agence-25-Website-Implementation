import { readFile, writeFile, mkdir, access, rm, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';

// Known app routes (18 routes) get their own entry point for direct requests and refreshes.
const routes = [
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
const { renderRoute, getRouteMeta, parseRoute } = serverEntry;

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

function injectRoute(html, routeMeta, renderedApp, fontPreloads) {
  let out = html;
  out = out.replace('</head>', `    ${fontPreloads}
  </head>`);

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
  if (rendered.includes('Loading page')) {
    throw new Error(`Prerendered fallback leaked into static output for ${logicalPath}`);
  }
  if (rendered.length < 500) {
    throw new Error(`Prerendered output suspiciously small (${rendered.length} chars) for ${logicalPath}`);
  }
  return rendered;
}

const fontPreloads = await resolveFontPreloads();

let totalBytes = 0;
for (const route of routes) {
  const routeMeta = getRouteMeta(parseRoute(route));
  const renderedApp = await renderRouteHtml(route);
  const html = injectRoute(shell, routeMeta, renderedApp, fontPreloads);
  const dir = join(dist, route.slice(1));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
  totalBytes += html.length;
}

// 404 fallback: static not-found content for unknown paths on static hosting.
const notFoundMeta = getRouteMeta(parseRoute('/404'));
const notFoundApp = await renderRouteHtml('/404');
await writeFile(join(dist, '404.html'), injectRoute(shell, notFoundMeta, notFoundApp, fontPreloads));
await writeFile(join(dist, '.nojekyll'), '');

for (const route of routes) {
  await access(join(dist, route.slice(1), 'index.html'));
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

await rm(ssrOutDir, { recursive: true, force: true });

console.log(
  `Prerendered ${routes.length} preview routes plus a 404 fallback ` +
  `(${Math.round(totalBytes / 1024)} kB static HTML), verified 4 project images and indexing protection.`,
);
