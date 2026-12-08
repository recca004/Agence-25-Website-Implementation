import { useCallback, useEffect, useState } from 'react';
import { ProjectItem } from './data/projects';
import { AppRoute, parseRoute } from './utils/navigation';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { EnquiryModal } from './components/EnquiryModal';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname),
  );
  const [activeHomeSection, setActiveHomeSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryService, setEnquiryService] = useState<string | undefined>(undefined);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update page title per route
  useEffect(() => {
    if (currentRoute === 'about') {
      document.title = 'About — Agence 25';
    } else if (currentRoute === 'services') {
      document.title = 'Services — Agence 25';
    } else {
      document.title = 'Agence 25 — Web Design, E-commerce, Online Booking & AI Automation';
    }
  }, [currentRoute]);

  // Observe active section on Homepage to adapt header contrast & active underline
  useEffect(() => {
    if (currentRoute !== 'home') return;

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

  const navigate = useCallback((href: string) => {
    const [rawPath, hash] = href.split('#');
    const targetPath = rawPath || '/';
    const targetRoute = parseRoute(targetPath);

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', href);
      setCurrentRoute(targetRoute);
    } else if (hash) {
      window.history.pushState({}, '', href);
    }

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenEnquiry = useCallback((preselected?: string) => {
    setEnquiryService(preselected);
    setEnquiryOpen(true);
  }, []);

  const isLightHeaderSurface =
    currentRoute === 'about' ||
    currentRoute === 'services' ||
    (currentRoute === 'home' &&
      (activeHomeSection === 'process' || activeHomeSection === 'about'));

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        currentRoute={currentRoute}
        activeHomeSection={activeHomeSection}
        isLightSurface={isLightHeaderSurface}
        onNavigate={navigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {currentRoute === 'home' && (
        <HomePage
          activeHomeSection={activeHomeSection}
          onNavigate={navigate}
          onSelectProject={setSelectedProject}
          onOpenEnquiry={handleOpenEnquiry}
        />
      )}

      {currentRoute === 'about' && (
        <AboutPage onSelectProject={setSelectedProject} />
      )}

      {currentRoute === 'services' && (
        <ServicesPage onNavigate={navigate} />
      )}

      <SiteFooter
        onNavigate={navigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={() => handleOpenEnquiry()}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        preselectedService={enquiryService}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
