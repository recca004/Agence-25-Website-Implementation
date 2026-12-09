import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { sitePath } from '../utils/navigation';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigate: (path: string, preselectedService?: string) => void;
}

export function ProjectDetailPage({ project, onNavigate }: ProjectDetailPageProps) {
  const confirmedServices = project.confirmedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      {/* Hero / Project Introduction (Wide 1760px container) */}
      <section
        aria-labelledby="project-detail-heading"
        className="section bg-[#050B17] text-white border-b border-[#1E2E4A]"
      >
        <div className="container-wide space-y-10">
          <div>
            <a
              href={sitePath('/work/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/');
              }}
              className="inline-flex items-center gap-2 min-h-[40px] font-label uppercase text-[#D1D5DB] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to all projects</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-label uppercase text-[#25A4F0]">{project.subtitle}</p>

              <h1
                id="project-detail-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                {project.title}
              </h1>

              <p className="text-base text-[#D1D5DB] leading-[1.55] max-w-xl">
                {project.scopeSummary}
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-[#1E2E4A] text-sm">
                <div>
                  <dt className="font-label uppercase text-[#9CA3AF]">Client</dt>
                  <dd className="font-semibold text-white mt-1">{project.client}</dd>
                </div>
                <div>
                  <dt className="font-label uppercase text-[#9CA3AF]">Industry</dt>
                  <dd className="font-semibold text-white mt-1">{project.industry}</dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="font-label uppercase text-[#9CA3AF]">Location</dt>
                    <dd className="font-semibold text-white mt-1">{project.location}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#1E2E4A] bg-[#0A1428]">
                <img
                  src={sitePath(project.image)}
                  alt={project.imageAlt}
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview & Documented Details */}
      <section className="section bg-[#FAFAF8]">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <p className="font-label uppercase text-[#334155]">01 / PROJECT SCOPE</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">Scope overview</h2>
              <p className="text-base text-[#334155] leading-[1.55] max-w-2xl">
                {project.scopeSummary}
              </p>
            </div>

            {project.businessChallenge && (
              <div className="space-y-3 pt-8 border-t border-[#D9E5EF]">
                <p className="font-label uppercase text-[#334155]">02 / BUSINESS CHALLENGE</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                  Business challenge
                </h2>
                <p className="text-base text-[#334155] leading-[1.55] max-w-2xl">
                  {project.businessChallenge}
                </p>
              </div>
            )}

            {project.designDecision && (
              <div className="space-y-5 pt-8 border-t border-[#D9E5EF]">
                <p className="font-label uppercase text-[#334155]">
                  {project.businessChallenge ? '03' : '02'} / DESIGN DECISION &amp; INTENDED BENEFITS
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                  Design decision and intended benefits
                </h2>
                <p className="text-base text-[#334155] leading-[1.55] max-w-2xl">
                  {project.designDecision.decision}
                </p>
                <p className="text-sm font-semibold text-[#006DAA]">
                  Intended benefit: {project.designDecision.intendedBenefit}
                </p>
                <div className="hairline-grid bg-[#D9E5EF] border border-[#D9E5EF] grid-cols-1 sm:grid-cols-3">
                  {project.designDecision.points.map((pt) => (
                    <div key={pt.title} className="bg-white p-5 space-y-1.5">
                      <h3 className="text-sm font-extrabold text-[#0B1220]">{pt.title}</h3>
                      <p className="text-sm text-[#334155] leading-relaxed">{pt.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Services Used & Project Enquiry CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#D9E5EF] p-6 space-y-4">
              <p className="font-label uppercase text-[#334155]">SERVICES PROVIDED</p>
              <div className="space-y-2.5">
                {confirmedServices.map((svc) => (
                  <a
                    key={svc.id}
                    href={sitePath(svc.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.route);
                    }}
                    className="flex items-center justify-between min-h-[44px] px-4 py-2.5 bg-[#E8F5FD] hover:bg-[#D9EEF9] border border-[#CBE6FA] text-sm font-semibold text-[#0B1220] hover:text-[#006DAA] transition-colors"
                  >
                    <span>{svc.overviewTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-[#050B17] border border-[#1E2E4A] text-white p-6 space-y-4">
              <h3 className="text-lg font-extrabold">Interested in a similar project?</h3>
              <p className="text-sm text-[#D1D5DB] leading-[1.55]">
                Tell us about your goals and we’ll discuss the right structure and next step.
              </p>
              <a
                href={sitePath('/contact/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact/', confirmedServices[0]?.formOptionLabel);
                }}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Projects */}
      <section
        aria-labelledby="related-projects-heading"
        className="section bg-[#E8F5FD] border-t border-[#CBE6FA]"
      >
        <div className="container-standard space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-projects-heading" className="text-2xl sm:text-3xl font-extrabold">
              Explore other projects
            </h2>
            <a
              href={sitePath('/work/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/');
              }}
              className="inline-flex items-center gap-2 min-h-[40px] font-label uppercase text-[#006DAA] hover:text-[#0B1220]"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <a
                key={rel.id}
                href={sitePath(rel.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(rel.route);
                }}
                className="group bg-white border border-[#D9E5EF] hover:border-[#0693E3] overflow-hidden flex flex-col transition-colors"
              >
                <div className="aspect-[16/10] bg-[#050B17] overflow-hidden border-b border-[#D9E5EF]">
                  <img
                    src={sitePath(rel.image)}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-extrabold text-[#0B1220]">{rel.title}</h3>
                    <p className="font-label uppercase text-[#334155] mt-1">{rel.subtitle}</p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#0693E3] shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
