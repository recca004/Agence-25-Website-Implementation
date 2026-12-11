import { AppRoute, getCanonicalPath } from '../utils/navigation';
import { getProjectBySlug } from './projects';
import { getServiceBySlug } from './services';

/**
 * Single source of truth for per-route metadata. Used by the client runtime
 * (document.title / meta management in App.tsx) and by the build-time
 * prerendering script, so generated HTML and client navigation never diverge.
 * Open Graph fields reuse the same approved copy — no separate marketing claims.
 */
export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle: string;
  ogDescription: string;
}

export function getRouteMeta(route: AppRoute): RouteMeta {
  const base = (() => {
    switch (route.name) {
      case 'home':
        return {
          title: 'Agence 25 — Web Design, E-commerce, Online Booking & AI Automation',
          description:
            'Independent digital agency in Zürich designing and building websites, e-commerce stores, online booking systems, and AI automation.',
        };
      case 'about':
        return {
          title: 'About — Agence 25',
          description:
            'Meet Mario, founder of Agence 25 in Zürich. Learn about our personal, hands-on approach to websites, booking systems, and AI automation.',
        };
      case 'work':
        return {
          title: 'Selected Work — Agence 25',
          description:
            'Explore selected client projects from Agence 25 across health & wellness, training services, personal websites, and showcase platforms.',
        };
      case 'project': {
        const proj = getProjectBySlug(route.slug);
        return {
          title: proj ? `${proj.title} — Agence 25` : 'Project — Agence 25',
          description: proj ? proj.scopeSummary : 'Selected project overview from Agence 25.',
        };
      }
      case 'services':
        return {
          title: 'Services — Agence 25',
          description:
            'Website design & redesign, online booking, e-commerce, AI automation, and ongoing website care for Swiss businesses.',
        };
      case 'service': {
        const svc = getServiceBySlug(route.slug);
        return {
          title: svc ? `${svc.overviewTitle} — Agence 25` : 'Service — Agence 25',
          description: svc ? svc.overviewDescription : 'Digital services from Agence 25 in Zürich.',
        };
      }
      case 'process':
        return {
          title: 'Process — Agence 25',
          description:
            'Our five-stage process from research and strategy through design, development, testing, launch, and ongoing support.',
        };
      case 'contact':
        return {
          title: 'Contact — Agence 25',
          description:
            'Get in touch with Agence 25 in Zürich — questions, existing-client support, partnerships, or working together.',
        };
      case 'start-a-project':
        return {
          title: 'Start a project — Agence 25',
          description:
            'Tell Agence 25 about your website, e-commerce, booking or AI automation project in Zürich. Available in German, French, and English.',
        };
      case 'privacy-policy':
        return {
          title: 'Privacy policy — Agence 25',
          description:
            'Privacy policy and Swiss FADP data protection information for the Agence 25 website.',
        };
      case 'legal-notice':
        return {
          title: 'Legal notice — Agence 25',
          description:
            'Publisher and legal notice information for Agence 25 in Zürich, Switzerland.',
        };
      case 'not-found':
        return {
          title: 'Page Not Found — Agence 25',
          description: 'The requested page could not be found on Agence 25.',
        };
    }
  })();

  return {
    ...base,
    canonicalPath: getCanonicalPath(route),
    ogTitle: base.title,
    ogDescription: base.description,
  };
}
