import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join } from 'node:path';

// Known app routes (17 routes) get their own entry point for direct requests and refreshes.
const routes = [
  '/',
  '/about/',
  '/work/',
  '/services/',
  '/process/',
  '/contact/',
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
const html = await readFile(join(dist, 'index.html'), 'utf8');
if (!html.includes('</head>')) throw new Error('Build HTML is missing its head');

const preview = html.includes('name="robots"')
  ? html
  : html.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>');

for (const route of routes) {
  const dir = join(dist, route.slice(1));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), preview);
}

await writeFile(join(dist, '404.html'), preview);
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

console.log(`Prepared ${routes.length} preview routes, 4 project images, and a 404 fallback.`);
