export type AppRoute =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'work' }
  | { name: 'project'; slug: 'tcm-praxis-weissenberger-lu' | 'samaritains-fribourg' | 'lia-noble' | 'ecrin-du-felin' }
  | { name: 'services' }
  | { name: 'service'; slug: 'web-design' | 'online-booking' | 'e-commerce' | 'ai-automation' | 'website-care' }
  | { name: 'process' }
  | { name: 'contact' }
  | { name: 'not-found'; path: string };

const PROJECT_SLUGS = new Set([
  'tcm-praxis-weissenberger-lu',
  'samaritains-fribourg',
  'lia-noble',
  'ecrin-du-felin',
]);

const SERVICE_SLUGS = new Set([
  'web-design',
  'online-booking',
  'e-commerce',
  'ai-automation',
  'website-care',
]);

export function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/') return { name: 'home' };
  if (normalized === '/about') return { name: 'about' };
  if (normalized === '/work') return { name: 'work' };
  if (normalized === '/services') return { name: 'services' };
  if (normalized === '/process') return { name: 'process' };
  if (normalized === '/contact') return { name: 'contact' };

  if (normalized.startsWith('/work/')) {
    const slug = normalized.slice('/work/'.length);
    if (PROJECT_SLUGS.has(slug)) {
      return {
        name: 'project',
        slug: slug as Extract<AppRoute, { name: 'project' }>['slug'],
      };
    }
  }

  if (normalized.startsWith('/services/')) {
    const slug = normalized.slice('/services/'.length);
    if (SERVICE_SLUGS.has(slug)) {
      return {
        name: 'service',
        slug: slug as Extract<AppRoute, { name: 'service' }>['slug'],
      };
    }
  }

  return { name: 'not-found', path: pathname };
}

export function getCanonicalPath(route: AppRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'about':
      return '/about/';
    case 'work':
      return '/work/';
    case 'project':
      return `/work/${route.slug}/`;
    case 'services':
      return '/services/';
    case 'service':
      return `/services/${route.slug}/`;
    case 'process':
      return '/process/';
    case 'contact':
      return '/contact/';
    case 'not-found':
      return route.path;
  }
}
