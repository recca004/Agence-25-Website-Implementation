import { ProjectItem } from '../data/projects';
import { HeroAndWorkSection } from '../components/home/HeroAndWorkSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { AboutTeaserSection } from '../components/home/AboutTeaserSection';
import { FaqAndContactSection } from '../components/home/FaqAndContactSection';

interface HomePageProps {
  activeHomeSection: string;
  onNavigate: (path: string) => void;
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
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrbitServiceClick = (serviceId: string) => {
    // Navigate smoothly to Services section on Home or /services/
    if (serviceId) {
      scrollToSection('services');
    }
  };

  return (
    <main id="main-content">
      <HeroAndWorkSection
        activeHomeSection={activeHomeSection}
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
