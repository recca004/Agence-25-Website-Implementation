import { ProjectItem } from '../data/projects';
import { getServiceById, ServiceId } from '../data/services';
import { HeroAndWorkSection } from '../components/home/HeroAndWorkSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { AboutTeaserSection } from '../components/home/AboutTeaserSection';
import { FaqAndContactSection } from '../components/home/FaqAndContactSection';

interface HomePageProps {
  activeHomeSection: string;
  onNavigate: (path: string, preselectedService?: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function HomePage({
  activeHomeSection,
  onNavigate,
  onSelectProject,
  onOpenEnquiry,
}: HomePageProps) {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const handleOrbitServiceClick = (serviceId: string) => {
    const svc = getServiceById(serviceId as ServiceId);
    onNavigate(svc ? svc.route : '/services/');
  };

  return (
    <main id="main-content">
      <HeroAndWorkSection
        activeHomeSection={activeHomeSection}
        onNavigate={onNavigate}
        onSelectProject={onSelectProject}
        onNavigateService={handleOrbitServiceClick}
        onJumpToSection={scrollToSection}
      />
      <ServicesSection onNavigate={onNavigate} />
      <ProcessSection onNavigate={onNavigate} />
      <AboutTeaserSection
        onNavigate={onNavigate}
        onOpenEnquiry={() => onOpenEnquiry()}
      />
      <FaqAndContactSection onOpenEnquiry={() => onOpenEnquiry()} />
    </main>
  );
}
