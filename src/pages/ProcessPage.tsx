import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { DETAILED_PROCESS_STAGES } from '../data/process';
import { sitePath } from '../utils/navigation';
import { ParticleFieldBackdrop } from '../components/artwork/ParticleFieldBackdrop';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* Intro Hero */}
      <section
        aria-labelledby="process-page-heading"
        className="section section-page-intro bg-[var(--theme-background)] border-b border-[var(--theme-border)]"
      >
        <div className="container-standard split-head mb-0">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                04 / PROCESS
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="process-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="block text-[var(--theme-text)]">A clear process</span>
              <span className="block text-[var(--theme-accent)]">from idea to impact.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              A structured and collaborative approach that turns your goals into a high-performing
              digital solution—with clear review points, direct feedback, and agreed support after
              launch.
            </p>
          </div>
        </div>
      </section>

      {/* Five Stages — Numbered editorial rows */}
      <section aria-label="Five project stages" className="section relative overflow-hidden">
        <ParticleFieldBackdrop
          variant="orbital"
          density={0.35}
          intensity={0.28}
          seed={64}
          className="hidden xl:block absolute right-0 top-0 w-[420px] h-[280px]"
        />
        <div className="container-standard relative z-10">
          <div className="process-page-timeline border-b border-[var(--theme-border)]">
            {DETAILED_PROCESS_STAGES.map((stage) => (
              <article
                key={stage.step}
                data-process-step
                className="numbered-row process-page-row grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <span className="font-label uppercase text-[var(--theme-accent-text)] tabular-nums block">
                    Stage {stage.step}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                    {stage.title}
                  </h2>
                  <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-md">
                    {stage.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h3 className="font-label uppercase text-[var(--theme-text-secondary)] mb-3">
                      What to expect
                    </h3>
                    <ul className="space-y-2.5">
                      {stage.clientExpectations.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-base text-[var(--theme-text)]"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-[var(--theme-accent-text)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[var(--theme-surface-alt)] border-l-2 border-[var(--color-brand)] px-4 py-3 text-sm font-medium text-[var(--theme-accent-text)]">
                    {stage.reviewAndApproval}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Client Collaboration & After-Launch Summary */}
      <section className="section section-cta bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)]">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-[var(--theme-accent-text)] font-label uppercase">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Working together</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              My goal is to keep you informed about what happens next.
            </h2>
            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
              From initial intake and concept review to launch sign-off and ongoing support,
              feedback is built into every stage before development or changes move forward.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={sitePath('/about/#working-together')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about/#working-together');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
              >
                <span>How collaboration works</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[var(--theme-surface)] border border-[var(--theme-border)] p-7 space-y-4">
            <h3 className="text-xl font-extrabold">Ready to start Stage 01?</h3>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
              Share a few details about your goals and what you’d like to build or improve.
            </p>
            <a
              href={sitePath('/start-a-project/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/start-a-project/');
              }}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
