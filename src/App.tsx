import { useCallback, useEffect, useState } from 'react';
import { getProjectBySlug, ProjectItem } from './data/projects';
import { getServiceBySlug } from './data/services';
import { AppRoute, parseRoute, sitePath } from './utils/navigation';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { LegalNoticePage } from './pages/LegalNoticePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { EnquiryModal } from './components/EnquiryModal';

function getRouteMeta(route: AppRoute): { title: string; description: string } {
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
        description: proj
          ? proj.scopeSummary
          : 'Selected project overview from Agence 25.',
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
        description: svc
          ? svc.overviewDescription
          : 'Digital services from Agence 25 in Zürich.',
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
          'Start a project enquiry with Agence 25 in Zürich. Available in German, French, and English.',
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
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname),
  );
  const [activeHomeSection, setActiveHomeSection] = useState<string>('hero');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryService, setEnquiryService] = useState<string | undefined>(undefined);
  const [contactPreselectedService, setContactPreselectedService] = useState<string | undefined>(
    undefined,
  );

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
      setCurrentRoute(parseRoute(window.location.pathname));
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToHash]);

  // Update page title, meta description, and draft legal robots meta tag per route
  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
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
  }, [currentRoute]);

  // Observe active section on Homepage to adapt header contrast & active underline
  useEffect(() => {
    if (currentRoute.name !== 'home') return;

    const sectionIds = ['hero', 'work', 'services', 'process', 'about', 'faq', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHomeSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentRoute]);

  const navigate = useCallback((href: string, preselectedService?: string) => {
    const [rawPath, hash] = href.split('#');
    const logicalPath = rawPath || '/';
    const targetRoute = parseRoute(logicalPath);
    const fullBrowserHref = `${sitePath(logicalPath)}${hash ? `#${hash}` : ''}`;

    setContactPreselectedService(preselectedService);

    const currentFull = `${window.location.pathname}${window.location.hash}`;
    if (currentFull !== fullBrowserHref) {
      window.history.pushState({}, '', fullBrowserHref);
      setCurrentRoute(targetRoute);
    }

    if (hash) {
      scrollToHash(hash);
    } else {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [scrollToHash]);

  const handleSelectProject = useCallback(
    (project: ProjectItem) => {
      navigate(project.route);
    },
    [navigate],
  );

  const handleOpenEnquiry = useCallback((preselected?: string) => {
    setEnquiryService(preselected);
    setEnquiryOpen(true);
  }, []);

  const resolvedProject =
    currentRoute.name === 'project' ? getProjectBySlug(currentRoute.slug) : undefined;
  const resolvedService =
    currentRoute.name === 'service' ? getServiceBySlug(currentRoute.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--theme-background)] text-[var(--theme-text)] transition-colors duration-200">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        currentRoute={currentRoute}
        activeHomeSection={activeHomeSection}
        onNavigate={navigate}
      />

      {currentRoute.name === 'home' && (
        <HomePage
          activeHomeSection={activeHomeSection}
          onNavigate={navigate}
          onSelectProject={handleSelectProject}
          onOpenEnquiry={handleOpenEnquiry}
        />
      )}

      {currentRoute.name === 'about' && <AboutPage onNavigate={navigate} />}

      {currentRoute.name === 'work' && <WorkPage onNavigate={navigate} />}

      {currentRoute.name === 'project' &&
        (resolvedProject ? (
          <ProjectDetailPage project={resolvedProject} onNavigate={navigate} />
        ) : (
          <NotFoundPage requestedPath={window.location.pathname} onNavigate={navigate} />
        ))}

      {currentRoute.name === 'services' && <ServicesPage onNavigate={navigate} />}

      {currentRoute.name === 'service' &&
        (resolvedService ? (
          <ServiceDetailPage service={resolvedService} onNavigate={navigate} />
        ) : (
          <NotFoundPage requestedPath={window.location.pathname} onNavigate={navigate} />
        ))}

      {currentRoute.name === 'process' && <ProcessPage onNavigate={navigate} />}

      {currentRoute.name === 'contact' && (
        <ContactPage preselectedService={contactPreselectedService} onNavigate={navigate} />
      )}

      {currentRoute.name === 'privacy-policy' && <PrivacyPolicyPage onNavigate={navigate} />}

      {currentRoute.name === 'legal-notice' && <LegalNoticePage onNavigate={navigate} />}

      {currentRoute.name === 'not-found' && (
        <NotFoundPage requestedPath={currentRoute.path} onNavigate={navigate} />
      )}

      <SiteFooter currentRoute={currentRoute} onNavigate={navigate} />

      <EnquiryModal
        isOpen={enquiryOpen}
        preselectedService={enquiryService}
        onClose={() => setEnquiryOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
