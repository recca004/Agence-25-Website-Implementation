import { sitePath } from '../utils/sitePath';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  return (
    <main id="main-content" className="bg-[#050B17] text-white pt-[72px]">
      {/* Intro Header */}
      <section
        aria-labelledby="work-page-heading"
        className="relative py-16 sm:py-24 overflow-hidden border-b border-[#1E2E4A]"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="dark"
          className="absolute right-0 top-0 w-[640px] max-w-[90vw] opacity-75"
        />

        <div className="container-agence relative z-10 max-w-3xl space-y-5">
          <div className="flex items-center gap-3">
            <p className="font-label uppercase text-[#D1D5DB]">
              SELECTED WORK
            </p>
            <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
          </div>

          <h1
            id="work-page-heading"
            className="font-extrabold tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: 'var(--h1-size)' }}
          >
            <span className="block text-white">Different businesses.</span>
            <span className="block text-[#25A4F0]">Real digital impact.</span>
          </h1>

          <p className="text-[#D1D5DB] text-base leading-[1.55] max-w-2xl">
            From business websites to online booking and personal platforms. Explore our selected
            projects and see how structure, clarity, and practical design support each business.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section aria-label="Selected projects" className="py-16 sm:py-24">
        <div className="container-agence grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="group rounded-none bg-[#0A1428] border border-[#1E2E4A] hover:border-[#25A4F0] overflow-hidden flex flex-col transition-colors duration-200"
            >
              <a
                href={sitePath(project.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(project.route);
                }}
                aria-label={`View ${project.title}`}
                className="block aspect-[16/10] bg-[#050B17] overflow-hidden border-b border-[#1E2E4A]"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </a>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <span className="font-label text-[#9CA3AF] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="font-label text-[#25A4F0] uppercase">
                      {project.subtitle}
                    </p>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">{project.title}</h2>
                  <p className="text-base text-[#D1D5DB] leading-[1.55]">
                    {project.scopeSummary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1E2E4A] flex items-center justify-between gap-4">
                  <a
                    href={sitePath(project.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(project.route);
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-white hover:text-[#25A4F0] transition-colors"
                  >
                    <span>View project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Final Project Enquiry CTA */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8] text-[#0B1220] border-t border-[#D9E5EF]">
        <div className="container-agence flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-label uppercase text-[#334155]">
              START A PROJECT
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
              Have a project in mind?
            </h2>
            <p className="text-base text-[#334155] leading-[1.55]">
              Tell us about your business, your goals, and what you need. We’ll get back to you
              with a clear next step.
            </p>
          </div>

          <a
            href={sitePath('/contact/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact/');
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-base font-semibold whitespace-nowrap self-start md:self-center transition-colors"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
