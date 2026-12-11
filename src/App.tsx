import { ComponentType, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { getProjectBySlug, ProjectItem } from './data/projects';
import { getServiceBySlug } from './data/services';
import { AppRoute, parseRouteWithLocale, sitePath } from './utils/navigation';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { HTML_LANG, Locale, localePath, resolveLocaleInput, stripLocalePrefix } from './i18n/locale';
import { getRouteMeta } from './data/routeMeta';
import { trackPageView, trackServicePageView, trackCaseStudyView } from './lib/analytics/tracker';
import { getCanonicalPath } from './utils/navigation';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })));
const ProcessPage = lazy(() => import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const StartAProjectPage = lazy(() => import('./pages/StartAProjectPage').then((m) => ({ default: m.StartAProjectPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const LegalNoticePage = lazy(() => import('./pages/LegalNoticePage').then((m) => ({ default: m.LegalNoticePage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function RouteLoadingFallback() {
  const { t } = useI18n();
  return (
    <main id="main-content" className="min-h-[50vh] bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)]" aria-label={t.chrome.loading}>
      <div className="container-site py-16"><p className="font-label uppercase text-[var(--theme-text-secondary)]">{t.chrome.loading}</p></div>
    </main>
  );
}

export interface EagerPageComponents {
  HomePage: ComponentType<any>;
  AboutPage: ComponentType<any>;
  WorkPage: ComponentType<any>;
  ProjectDetailPage: ComponentType<any>;
  ServicesPage: ComponentType<any>;
  ServiceDetailPage: ComponentType<any>;
  ProcessPage: ComponentType<any>;
  ContactPage: ComponentType<any>;
  StartAProjectPage: ComponentType<any>;
  PrivacyPolicyPage: ComponentType<any>;
  LegalNoticePage: ComponentType<any>;
  NotFoundPage: ComponentType<any>;
}

interface AppProps {
  initialPath?: string;
  /** Statically imported page components used for build-time prerendering so
      no lazy component suspends and the output inlines without streaming patches.
      Client navigation always uses the lazily code-split components. */
  eagerPages?: EagerPageComponents;
}

export default function App({ initialPath, eagerPages }: AppProps) {
  const [parsed, setParsed] = useState(() =>
    parseRouteWithLocale(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')),
  );
  const currentRoute = parsed.route;
  const locale = parsed.locale;
  const setCurrentRoute = (route: AppRoute) =>
    setParsed((prev) => ({ ...prev, route }));
  const requestedBrowserPath =
    typeof window !== 'undefined' ? window.location.pathname : initialPath ?? '/';

  const Home = eagerPages?.HomePage ?? HomePage;
  const About = eagerPages?.AboutPage ?? AboutPage;
  const Work = eagerPages?.WorkPage ?? WorkPage;
  const ProjectDetail = eagerPages?.ProjectDetailPage ?? ProjectDetailPage;
  const Services = eagerPages?.ServicesPage ?? ServicesPage;
  const ServiceDetail = eagerPages?.ServiceDetailPage ?? ServiceDetailPage;
  const Process = eagerPages?.ProcessPage ?? ProcessPage;
  const Contact = eagerPages?.ContactPage ?? ContactPage;
  const StartAProject = eagerPages?.StartAProjectPage ?? StartAProjectPage;
  const PrivacyPolicy = eagerPages?.PrivacyPolicyPage ?? PrivacyPolicyPage;
  const LegalNotice = eagerPages?.LegalNoticePage ?? LegalNoticePage;
  const NotFound = eagerPages?.NotFoundPage ?? NotFoundPage;
  const scrollToHash = useCallback((hash: string, attempt = 0) => {
    const cleanId = hash.replace(/^#/, '');
    if (!cleanId) return;
    const el = document.getElementById(cleanId);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    if (attempt < 10) {
      window.setTimeout(() => scrollToHash(cleanId, attempt + 1), 40);
    }
  }, []);

  // Scroll to hash if landing directly with one (e.g. /#process)
  useEffect(() => {
    if (window.location.hash) {
      scrollToHash(window.location.hash);
    }
  }, [scrollToHash]);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setParsed(parseRouteWithLocale(window.location.pathname));
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToHash]);

  // Measurement events (no-op unless consented + configured — see tracker).
  useEffect(() => {
    const path = getCanonicalPath(currentRoute);
    trackPageView(path, locale);
    if (currentRoute.name === 'service') trackServicePageView(path, locale);
    if (currentRoute.name === 'project') trackCaseStudyView(path, locale);
  }, [currentRoute, locale]);

  // Keep the document language in sync during client-side language switches
  // (the static HTML carries the right lang at load, but client navigation
  // never reloads the document element).
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  // Update page title, meta description, and draft legal robots meta tag per route
  useEffect(() => {
    const meta = getRouteMeta(currentRoute, locale);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    const isDraftLegal =
      currentRoute.name === 'privacy-policy' || currentRoute.name === 'legal-notice';
    const existingRobots = document.querySelector('meta[name="robots"][data-managed="route"]');
    if (isDraftLegal) {
      const robotsEl = existingRobots || document.createElement('meta');
      robotsEl.setAttribute('name', 'robots');
      robotsEl.setAttribute('content', 'noindex, nofollow');
      robotsEl.setAttribute('data-managed', 'route');
      if (!existingRobots) {
        document.head.appendChild(robotsEl);
      }
    } else if (existingRobots) {
      existingRobots.remove();
    }
  }, [currentRoute, locale]);

  const navigate = useCallback((href: string, targetLocale?: Locale) => {
    const [rawPathWithQuery, hash] = href.split('#');
    const [rawPathOnly, query] = rawPathWithQuery.split('?');
    const neutralPath = rawPathOnly || '/';
    // Logical inputs are language-neutral; inputs that already carry an
    // explicit /fr/ or /de/ prefix pass through. English targets are
    // indistinguishable from neutral input by shape (English lives at the
    // root), so language switchers pass the target locale explicitly —
    // otherwise switching TO English would re-apply the active prefix.
    const logicalPath = targetLocale
      ? localePath(targetLocale, stripLocalePrefix(neutralPath).path)
      : resolveLocaleInput(locale, neutralPath);
    const targetParsed = parseRouteWithLocale(logicalPath);
    const fullBrowserHref = `${sitePath(logicalPath)}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;

    const currentFull = `${window.location.pathname}${window.location.hash}`;
    if (currentFull !== fullBrowserHref) {
      window.history.pushState({}, '', fullBrowserHref);
      setParsed(targetParsed);
    }

    if (hash) {
      scrollToHash(hash);
    } else {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [scrollToHash, locale]);

  const handleSelectProject = useCallback(
    (project: ProjectItem) => {
      navigate(project.route);
    },
    [navigate],
  );

  const resolvedProject =
    currentRoute.name === 'project' ? getProjectBySlug(currentRoute.slug, locale) : undefined;
  const resolvedService =
    currentRoute.name === 'service' ? getServiceBySlug(currentRoute.slug, locale) : undefined;

  return (
    <I18nProvider locale={locale}>
    <div className="min-h-screen flex flex-col bg-[var(--theme-background)] text-[var(--theme-text)] transition-colors duration-200">
      <SkipLink />

      <SiteHeader
        currentRoute={currentRoute}
        onNavigate={navigate}
      />

      <Suspense fallback={<RouteLoadingFallback />}>
      {currentRoute.name === 'home' && (
        <Home onNavigate={navigate} onSelectProject={handleSelectProject} />
      )}

      {currentRoute.name === 'about' && <About onNavigate={navigate} />}

      {currentRoute.name === 'work' && <Work onNavigate={navigate} />}

      {currentRoute.name === 'project' &&
        (resolvedProject ? (
          <ProjectDetail project={resolvedProject} onNavigate={navigate} />
        ) : (
          <NotFound requestedPath={requestedBrowserPath} onNavigate={navigate} />
        ))}

      {currentRoute.name === 'services' && <Services onNavigate={navigate} />}

      {currentRoute.name === 'service' &&
        (resolvedService ? (
          <ServiceDetail service={resolvedService} onNavigate={navigate} />
        ) : (
          <NotFound requestedPath={requestedBrowserPath} onNavigate={navigate} />
        ))}

      {currentRoute.name === 'process' && <Process onNavigate={navigate} />}

      {currentRoute.name === 'contact' && <Contact onNavigate={navigate} />}

      {currentRoute.name === 'start-a-project' && <StartAProject onNavigate={navigate} />}

      {currentRoute.name === 'privacy-policy' && <PrivacyPolicy onNavigate={navigate} />}

      {currentRoute.name === 'legal-notice' && <LegalNotice onNavigate={navigate} />}

      {currentRoute.name === 'not-found' && (
        <NotFound requestedPath={currentRoute.path} onNavigate={navigate} />
      )}

      </Suspense>

      <SiteFooter currentRoute={currentRoute} onNavigate={navigate} />
    </div>
    </I18nProvider>
  );
}

function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main-content" className="skip-link">
      {t.chrome.skipLink}
    </a>
  );
}
