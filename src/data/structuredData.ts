import { AppRoute, getCanonicalPath } from '../utils/navigation';
import { Locale } from '../i18n/locale';
import { getServices, getServiceBySlug } from './services';
import { getRouteMeta } from './routeMeta';

/**
 * JSON-LD structured data, built strictly from verified visible website
 * content. No reviews, ratings, results, business identifiers, prices beyond
 * the published service guidance, or contact details are invented — owner-
 * dependent facts are simply absent until confirmed, which is valid schema.
 *
 * Types implemented per the v2 scope: Organization (as a ProfessionalService
 * business type), WebSite, Service on service detail pages, and
 * BreadcrumbList on inner pages.
 */

interface JsonLd {
  '@context': string;
  '@type': string | string[];
  [key: string]: unknown;
}

const BUSINESS_NAMES: Record<Locale, string> = {
  en: 'Agence 25',
  fr: 'Agence 25',
  de: 'Agence 25',
};

// Published on the public website footer and contact page in every language.
const BUSINESS_LOCALITY = { locality: 'Zürich', country: 'CH' };

function organizationNode(origin: string, locale: Locale): JsonLd {
  const meta = getRouteMeta({ name: 'home' }, locale);
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${origin}/#organization`,
    name: BUSINESS_NAMES[locale],
    url: `${origin}${locale === 'en' ? '/' : `/${locale}/`}`,
    description: meta.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS_LOCALITY.locality,
      addressCountry: BUSINESS_LOCALITY.country,
    },
  };
}

function websiteNode(origin: string, locale: Locale): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: BUSINESS_NAMES[locale],
    url: `${origin}/`,
    inLanguage: ['en', 'fr', 'de-CH'],
    publisher: { '@id': `${origin}/#organization` },
  };
}

function localizedPath(locale: Locale, neutral: string): string {
  if (locale === 'en') return neutral;
  const clean = neutral.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

function breadcrumbNode(
  origin: string,
  locale: Locale,
  items: { name: string; neutral: string }[],
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${origin}${localizedPath(locale, item.neutral)}`,
    })),
  };
}

const HOME_LABELS: Record<Locale, string> = { en: 'Home', fr: 'Accueil', de: 'Startseite' };
const WORK_LABELS: Record<Locale, string> = { en: 'Work', fr: 'Réalisations', de: 'Referenzen' };
const SERVICES_LABELS: Record<Locale, string> = { en: 'Services', fr: 'Services', de: 'Leistungen' };

/**
 * Structured data graph for one localized route. Returns an array of JSON-LD
 * nodes to be embedded as a single script tag.
 */
export function getStructuredData(route: AppRoute, locale: Locale, origin: string): JsonLd[] {
  const nodes: JsonLd[] = [organizationNode(origin, locale), websiteNode(origin, locale)];
  const home = { name: HOME_LABELS[locale], neutral: '/' };

  if (route.name === 'service' && 'slug' in route) {
    const service = getServiceBySlug(route.slug, locale);
    if (service) {
      const serviceUrl = `${origin}${localizedPath(locale, `/services/${service.slug}/`)}`;
      nodes.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: service.overviewTitle,
        description: service.heroSubtitle,
        url: serviceUrl,
        provider: { '@id': `${origin}/#organization` },
      });
      nodes.push(
        breadcrumbNode(origin, locale, [
          home,
          { name: SERVICES_LABELS[locale], neutral: '/services/' },
          { name: service.overviewTitle, neutral: `/services/${service.slug}/` },
        ]),
      );
    }
    return nodes;
  }

  if (route.name === 'services') {
    // ItemList of the five published services on the overview page.
    const services = getServices(locale);
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.overviewTitle,
        url: `${origin}${localizedPath(locale, `/services/${service.slug}/`)}`,
      })),
    });
    nodes.push(
      breadcrumbNode(origin, locale, [home, { name: SERVICES_LABELS[locale], neutral: '/services/' }]),
    );
    return nodes;
  }

  if (route.name === 'work') {
    nodes.push(breadcrumbNode(origin, locale, [home, { name: WORK_LABELS[locale], neutral: '/work/' }]));
    return nodes;
  }

  if (route.name === 'project' && 'slug' in route) {
    const meta = getRouteMeta(route, locale);
    const projectName = meta.title.split('—')[0].trim();
    nodes.push(
      breadcrumbNode(origin, locale, [
        home,
        { name: WORK_LABELS[locale], neutral: '/work/' },
        { name: projectName, neutral: `/work/${route.slug}/` },
      ]),
    );
    return nodes;
  }

  if (route.name !== 'home' && route.name !== 'not-found') {
    const meta = getRouteMeta(route, locale);
    const sectionName = meta.title.split('—')[0].trim();
    if (sectionName && sectionName !== BUSINESS_NAMES[locale]) {
      nodes.push(breadcrumbNode(origin, locale, [home, { name: sectionName, neutral: getCanonicalPath(route) }]));
    }
  }

  return nodes;
}
