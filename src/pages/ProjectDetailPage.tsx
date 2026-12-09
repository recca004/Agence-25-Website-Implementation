import { sitePath } from '../utils/sitePath';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';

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
      {/* Hero / Project Introduction */}
      <section
        aria-labelledby="project-detail-heading"
        className="relative py-14 sm:py-20 bg-[#050B17] text-white overflow-hidden border-b border-[#1E2E4A]"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="dark"
          className="absolute right-0 top-0 w-[600px] max-w-[90vw] opacity-70"
        />

        <div className="container-agence relative z-10 space-y-8">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-label uppercase text-[#25A4F0]">
                {project.subtitle}
              </p>

              <h1
                id="project-detail-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                {project.title}
              </h1>

              <p className="text-base text-[#D1D5DB] leading-[1.55]">
                {project.scopeSummary}
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1E2E4A] text-sm">
                <div>
                  <dt className="font-label uppercase text-[#9CA3AF]">
                    Client
                  </dt>
                  <dd className="font-semibold text-white mt-1">{project.client}</dd>
                </div>
                <div>
                  <dt className="font-label uppercase text-[#9CA3AF]">
                    Industry
                  </dt>
                  <dd className="font-semibold text-white mt-1">{project.industry}</dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="font-label uppercase text-[#9CA3AF]">
                      Location
                    </dt>
                    <dd className="font-semibold text-white mt-1">{project.location}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-none overflow-hidden border border-[#1E2E4A] bg-[#0A1428]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Structure (Draft awaiting detailed case study approval) */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="container-agence grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <p className="font-label uppercase text-[#334155]">
                01 / PROJECT SCOPE
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">Scope overview</h2>
              <p className="text-base text-[#334155] leading-[1.55]">{project.scopeSummary}</p>
            </div>

            <div className="space-y-3 pt-8 border-t border-[#D9E5EF]">
              <p className="font-label uppercase text-[#334155]">
                02 / BUSINESS CHALLENGE
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                Business challenge
              </h2>
              {project.businessChallenge ? (
                <p className="text-base text-[#334155] leading-[1.55]">
                  {project.businessChallenge}
                </p>
              ) : (
                <p className="text-sm text-[#334155] bg-[#E8F5FD] border border-[#CBE6FA] rounded-none p-4 leading-[1.55]">
                  Documented business challenge pending owner confirmation for this case study.
                </p>
              )}
            </div>

            <div className="space-y-4 pt-8 border-t border-[#D9E5EF]">
              <p className="font-label uppercase text-[#334155]">
                03 / DESIGN DECISION &amp; INTENDED BENEFITS
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                Design decision and intended benefits
              </h2>

              {project.designDecision ? (
                <div className="space-y-5">
                  <p className="text-base text-[#334155] leading-[1.55]">
                    {project.designDecision.decision}
                  </p>
                  <p className="text-sm font-semibold text-[#006DAA]">
                    Intended benefit: {project.designDecision.intendedBenefit}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {project.designDecision.points.map((pt) => (
                      <div
                        key={pt.title}
                        className="rounded-none bg-white border border-[#D9E5EF] p-5 space-y-1.5"
                      >
                        <h3 className="text-sm font-extrabold text-[#0B1220]">{pt.title}</h3>
                        <p className="text-xs text-[#334155] leading-relaxed">{pt.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#334155] bg-[#E8F5FD] border border-[#CBE6FA] rounded-none p-4 leading-[1.55]">
                  Design rationale and detailed case study copy are pending confirmation with Mario.
                </p>
              )}
            </div>
          </div>

          {/* Sidebar: Confirmed Services & Draft Documentation Note */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-none bg-white border border-[#D9E5EF] p-6 space-y-4">
              <p className="font-label uppercase text-[#334155]">
                CONFIRMED SERVICES USED
              </p>
              <div className="space-y-2.5">
                {confirmedServices.map((svc) => (
                  <a
                    key={svc.id}
                    href={sitePath(svc.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.route);
                    }}
                    className="flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-none bg-[#E8F5FD] hover:bg-[#D9EEF9] border border-[#CBE6FA] text-sm font-semibold text-[#0B1220] hover:text-[#006DAA] transition-colors"
                  >
                    <span>{svc.overviewTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-none bg-[#E8F5FD] border border-[#CBE6FA] p-6 space-y-3">
              <div className="flex items-center gap-2 font-label uppercase text-[#006DAA]">
                <Info className="w-4 h-4" aria-hidden="true" />
                <span>Draft structure notice</span>
              </div>
              <ul className="space-y-2 text-xs text-[#334155] leading-relaxed list-disc pl-4">
                {project.missingNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-none bg-[#050B17] border border-[#1E2E4A] text-white p-6 space-y-4">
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
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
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
        className="py-16 sm:py-20 bg-[#E8F5FD] border-t border-[#CBE6FA]"
      >
        <div className="container-agence space-y-8">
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
                className="group rounded-none bg-white border border-[#D9E5EF] hover:border-[#0693E3] overflow-hidden flex flex-col transition-colors"
              >
                <div className="aspect-[16/10] bg-[#050B17] overflow-hidden border-b border-[#D9E5EF]">
                  <img
                    src={rel.image}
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
