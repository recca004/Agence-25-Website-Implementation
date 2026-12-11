import { getSiteBase, sitePath, stripSiteBase } from './sitePath';
import { Locale, stripLocalePrefix } from '../i18n/locale';

export { getSiteBase, sitePath, stripSiteBase };

export type AppRoute =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'work' }
  | { name: 'project'; slug: 'tcm-praxis-weissenberger-lu' | 'samaritains-fribourg' | 'lia-noble' | 'ecrin-du-felin' }
  | { name: 'services' }
  | { name: 'service'; slug: 'web-design' | 'online-booking' | 'e-commerce' | 'ai-automation' | 'website-care' }
  | { name: 'process' }
  | { name: 'contact' }
  | { name: 'start-a-project' }
  | { name: 'privacy-policy' }
  | { name: 'legal-notice' }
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

/**
 * Parse a browser pathname into the route and its locale. The locale prefix
 * (/fr/, /de/) is stripped before matching; English is the unprefixed default.
 */
export function parseRouteWithLocale(pathname: string): { route: AppRoute; locale: Locale } {
  const withoutBase = stripSiteBase(pathname);
  const { locale, path } = stripLocalePrefix(withoutBase);
  return { route: parseRouteStripped(path), locale };
}

export function parseRoute(pathname: string): AppRoute {
  return parseRouteWithLocale(pathname).route;
}

/** Just the locale encoded in a browser pathname (base path aware). */
export function parseRouteLocale(pathname: string): Locale {
  return stripLocalePrefix(stripSiteBase(pathname)).locale;
}

function parseRouteStripped(stripped: string): AppRoute {
  const normalized = stripped.replace(/\/+$/, '') || '/';

  if (normalized === '/') return { name: 'home' };
  if (normalized === '/about') return { name: 'about' };
  if (normalized === '/work') return { name: 'work' };
  if (normalized === '/services') return { name: 'services' };
  if (normalized === '/process') return { name: 'process' };
  if (normalized === '/contact') return { name: 'contact' };
  if (normalized === '/start-a-project') return { name: 'start-a-project' };
  if (normalized === '/privacy-policy') return { name: 'privacy-policy' };
  if (normalized === '/legal-notice') return { name: 'legal-notice' };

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

  return { name: 'not-found', path: stripped };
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
    case 'start-a-project':
      return '/start-a-project/';
    case 'privacy-policy':
      return '/privacy-policy/';
    case 'legal-notice':
      return '/legal-notice/';
    case 'not-found':
      return route.path;
  }
}
