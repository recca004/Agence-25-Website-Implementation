import { AppRoute, getCanonicalPath } from '../utils/navigation';
import { Locale, localePath } from '../i18n/locale';
import { getProjectBySlug } from './projects';
import { getServiceBySlug } from './services';

/**
 * Single source of truth for per-route metadata, in every language. Used by
 * the client runtime (document.title / meta management in App.tsx) and by
 * the build-time prerendering script, so generated HTML and client
 * navigation never diverge. Open Graph fields reuse the same approved copy.
 * French and German metadata are pending owner review.
 */
export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle: string;
  ogDescription: string;
}

interface MetaCopy {
  home: { title: string; description: string };
  about: { title: string; description: string };
  work: { title: string; description: string };
  projectFallback: { title: string; description: string };
  services: { title: string; description: string };
  serviceFallback: { title: string; description: string };
  process: { title: string; description: string };
  contact: { title: string; description: string };
  startAProject: { title: string; description: string };
  privacy: { title: string; description: string };
  legal: { title: string; description: string };
  notFound: { title: string; description: string };
}

const META_EN: MetaCopy = {
  home: {
    title: 'Agence 25 — Web Design, E-commerce, Online Booking & AI Automation',
    description:
      'Independent digital agency in Zürich designing and building websites, e-commerce stores, online booking systems, and AI automation.',
  },
  about: {
    title: 'About — Agence 25',
    description:
      'Meet Mario, founder of Agence 25 in Zürich. Learn about our personal, hands-on approach to websites, booking systems, and AI automation.',
  },
  work: {
    title: 'Selected Work — Agence 25',
    description:
      'Explore selected client projects from Agence 25 across health & wellness, training services, personal websites, and showcase platforms.',
  },
  projectFallback: { title: 'Project — Agence 25', description: 'Selected project overview from Agence 25.' },
  services: {
    title: 'Services — Agence 25',
    description:
      'Website design & redesign, online booking, e-commerce, AI automation, and ongoing website care for Swiss businesses.',
  },
  serviceFallback: { title: 'Service — Agence 25', description: 'Digital services from Agence 25 in Zürich.' },
  process: {
    title: 'Process — Agence 25',
    description:
      'Our five-stage process from research and strategy through design, development, testing, launch, and ongoing support.',
  },
  contact: {
    title: 'Contact — Agence 25',
    description:
      'Get in touch with Agence 25 in Zürich — questions, existing-client support, partnerships, or working together.',
  },
  startAProject: {
    title: 'Start a project — Agence 25',
    description:
      'Tell Agence 25 about your website, e-commerce, booking or AI automation project in Zürich. Available in German, French, and English.',
  },
  privacy: {
    title: 'Privacy policy — Agence 25',
    description: 'Privacy policy and Swiss FADP data protection information for the Agence 25 website.',
  },
  legal: {
    title: 'Legal notice — Agence 25',
    description: 'Publisher and legal notice information for Agence 25 in Zürich, Switzerland.',
  },
  notFound: {
    title: 'Page Not Found — Agence 25',
    description: 'The requested page could not be found on Agence 25.',
  },
};

const META_FR: MetaCopy = {
  home: {
    title: 'Agence 25 — Conception web, e-commerce, réservation en ligne et automatisation IA',
    description:
      'Agence digitale indépendante à Zurich : conception et développement de sites web, boutiques en ligne, systèmes de réservation et automatisations IA.',
  },
  about: {
    title: 'À propos — Agence 25',
    description:
      'Rencontrez Mario, fondateur d’Agence 25 à Zurich. Découvrez notre approche personnelle et concrète des sites web, systèmes de réservation et automatisations IA.',
  },
  work: {
    title: 'Réalisations — Agence 25',
    description:
      'Découvrez des projets clients d’Agence 25 dans la santé et le bien-être, la formation, les sites personnels et les plateformes vitrines.',
  },
  projectFallback: { title: 'Projet — Agence 25', description: 'Aperçu d’un projet réalisé par Agence 25.' },
  services: {
    title: 'Services — Agence 25',
    description:
      'Conception et refonte de sites web, réservation en ligne, e-commerce, automatisation IA et maintenance continue pour les entreprises suisses.',
  },
  serviceFallback: { title: 'Service — Agence 25', description: 'Services digitaux d’Agence 25 à Zurich.' },
  process: {
    title: 'Processus — Agence 25',
    description:
      'Notre processus en cinq étapes, de la recherche et la stratégie à la conception, au développement, aux tests, au lancement et au support continu.',
  },
  contact: {
    title: 'Contact — Agence 25',
    description:
      'Contactez Agence 25 à Zurich — questions, support clients existants, partenariats ou collaboration.',
  },
  startAProject: {
    title: 'Démarrer un projet — Agence 25',
    description:
      'Parlez à Agence 25 de votre projet de site web, e-commerce, réservation ou automatisation IA à Zurich. Disponible en allemand, français et anglais.',
  },
  privacy: {
    title: 'Politique de confidentialité — Agence 25',
    description: 'Politique de confidentialité et informations sur la protection des données (LPD suisse) du site Agence 25.',
  },
  legal: {
    title: 'Mentions légales — Agence 25',
    description: 'Informations d’éditeur et mentions légales d’Agence 25 à Zurich, Suisse.',
  },
  notFound: {
    title: 'Page introuvable — Agence 25',
    description: 'La page demandée est introuvable sur Agence 25.',
  },
};

const META_DE: MetaCopy = {
  home: {
    title: 'Agence 25 — Webdesign, E-Commerce, Online-Buchung und KI-Automatisierung',
    description:
      'Unabhängige Digitalagentur in Zürich: Gestaltung und Entwicklung von Websites, Online-Shops, Buchungssystemen und KI-Automatisierung.',
  },
  about: {
    title: 'Über uns — Agence 25',
    description:
      'Lernen Sie Mario kennen, Gründer von Agence 25 in Zürich. Unser persönlicher, praxisnaher Ansatz für Websites, Buchungssysteme und KI-Automatisierung.',
  },
  work: {
    title: 'Ausgewählte Arbeiten — Agence 25',
    description:
      'Ausgewählte Kundenprojekte von Agence 25 aus Gesundheit und Wellness, Ausbildung, persönlichen Websites und Präsentationsplattformen.',
  },
  projectFallback: { title: 'Projekt — Agence 25', description: 'Überblick über ein ausgewähltes Projekt von Agence 25.' },
  services: {
    title: 'Leistungen — Agence 25',
    description:
      'Webdesign und Redesign, Online-Buchung, E-Commerce, KI-Automatisierung und laufende Website-Pflege für Schweizer Unternehmen.',
  },
  serviceFallback: { title: 'Leistung — Agence 25', description: 'Digitale Leistungen von Agence 25 in Zürich.' },
  process: {
    title: 'Prozess — Agence 25',
    description:
      'Unser fünfstufiger Prozess von Recherche und Strategie über Design, Entwicklung und Testing bis zu Launch und laufender Betreuung.',
  },
  contact: {
    title: 'Kontakt — Agence 25',
    description:
      'Kontaktieren Sie Agence 25 in Zürich — Fragen, Support für bestehende Kunden, Partnerschaften oder Zusammenarbeit.',
  },
  startAProject: {
    title: 'Projekt starten — Agence 25',
    description:
      'Erzählen Sie Agence 25 von Ihrem Website-, E-Commerce-, Buchungs- oder KI-Automatisierungsprojekt in Zürich. Auf Deutsch, Französisch und Englisch verfügbar.',
  },
  privacy: {
    title: 'Datenschutzerklärung — Agence 25',
    description: 'Datenschutzerklärung und Informationen zum Schweizer Datenschutzrecht (DSG) der Website von Agence 25.',
  },
  legal: {
    title: 'Impressum — Agence 25',
    description: 'Herausgeber- und Impressumsangaben von Agence 25 in Zürich, Schweiz.',
  },
  notFound: {
    title: 'Seite nicht gefunden — Agence 25',
    description: 'Die angeforderte Seite konnte auf Agence 25 nicht gefunden werden.',
  },
};

const META: Record<Locale, MetaCopy> = { en: META_EN, fr: META_FR, de: META_DE };

export function getRouteMeta(route: AppRoute, locale: Locale = 'en'): RouteMeta {
  const copy = META[locale];
  const base = (() => {
    switch (route.name) {
      case 'home':
        return copy.home;
      case 'about':
        return copy.about;
      case 'work':
        return copy.work;
      case 'project': {
        const proj = getProjectBySlug(route.slug, locale);
        return proj
          ? { title: `${proj.title} — Agence 25`, description: proj.scopeSummary }
          : copy.projectFallback;
      }
      case 'services':
        return copy.services;
      case 'service': {
        const svc = getServiceBySlug(route.slug, locale);
        return svc
          ? { title: `${svc.overviewTitle} — Agence 25`, description: svc.overviewDescription }
          : copy.serviceFallback;
      }
      case 'process':
        return copy.process;
      case 'contact':
        return copy.contact;
      case 'start-a-project':
        return copy.startAProject;
      case 'privacy-policy':
        return copy.privacy;
      case 'legal-notice':
        return copy.legal;
      case 'not-found':
        return copy.notFound;
    }
  })();

  return {
    ...base,
    canonicalPath: localePath(locale, getCanonicalPath(route)),
    ogTitle: base.title,
    ogDescription: base.description,
  };
}
