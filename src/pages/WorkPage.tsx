import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { sitePath } from '../utils/navigation';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* Intro Header */}
      <section
        aria-labelledby="work-page-heading"
        className="section section-page-intro border-b border-[var(--theme-border)]"
      >
        <div className="container-wide split-head mb-0">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                SELECTED WORK
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="work-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="block text-[var(--theme-text)]">Different businesses.</span>
              <span className="block text-[var(--theme-accent)]">Real digital impact.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              From business websites to online booking and personal platforms. Explore our selected
              projects and see how structure, clarity, and practical design support each business.
            </p>
          </div>
        </div>
      </section>

      {/* Wide 2-Column Projects Grid with clean hairline framing */}
      <section aria-label="Selected projects" className="section">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {PROJECTS.map((project, idx) => {
            const deliveredServices = project.confirmedServices
              .map((slug) => getServiceBySlug(slug)?.overviewTitle)
              .filter((label): label is string => Boolean(label));
            const linkLabel = project.designDecision ? 'Read case study' : 'View project overview';

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between pb-6 border-b border-[var(--theme-border)]"
              >
                <div className="space-y-5">
                  <a
                    href={sitePath(project.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(project.route);
                    }}
                    aria-label={`${linkLabel}: ${project.title}`}
                    className="block aspect-[16/10] bg-[var(--theme-surface)] overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-accent)] transition-colors"
                  >
                    <img
                      src={sitePath(project.image)}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>

                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-label text-[var(--theme-accent-text)] tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="font-label text-[var(--theme-text-muted)] uppercase">
                        {project.industry}
                      </p>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--theme-text)]">
                      {project.title}
                    </h2>
                    <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-xl">
                      {project.scopeSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-between gap-4">
                  <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                    Delivered: {deliveredServices.join(' · ')}
                  </p>

                  <a
                    href={sitePath(project.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(project.route);
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
                  >
                    <span>{linkLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Final Project Enquiry CTA */}
      <section className="section section-cta bg-[var(--theme-surface)] text-[var(--theme-text)] border-t border-[var(--theme-border)]">
        <div className="container-standard flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-label uppercase text-[var(--theme-accent-text)]">
              DISCUSS A SIMILAR PROJECT
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
              Planning a similar website or booking setup?
            </h2>
            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
              Tell us about your business, your goals, and what you need. We’ll get back to you
              with a clear next step.
            </p>
          </div>

          <a
            href={sitePath('/start-a-project/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/start-a-project/');
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-base font-semibold whitespace-nowrap self-start md:self-center transition-colors"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
