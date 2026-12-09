import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { DETAILED_PROCESS_STAGES } from '../data/process';
import { sitePath } from '../utils/navigation';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      {/* Intro Hero */}
      <section
        aria-labelledby="process-page-heading"
        className="section bg-[#FAFAF8] border-b border-[#D9E5EF]"
      >
        <div className="container-standard split-head mb-0">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">04 / PROCESS</p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h1
              id="process-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="block text-[#0B1220]">A clear process</span>
              <span className="block text-[#0693E3]">from idea to impact.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#D9E5EF]">
            <p className="text-[#334155] text-base leading-[1.55] max-w-md">
              A structured and collaborative approach that turns your goals into a high-performing
              digital solution—with clear review points, direct feedback, and agreed support after
              launch.
            </p>
          </div>
        </div>
      </section>

      {/* Five Stages — Numbered editorial rows */}
      <section aria-label="Five project stages" className="section">
        <div className="container-standard">
          <div className="border-b border-[#D9E5EF]">
            {DETAILED_PROCESS_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="numbered-row grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <span className="font-label uppercase text-[#006DAA] tabular-nums block">
                    Stage {stage.step}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                    {stage.title}
                  </h2>
                  <p className="text-base text-[#334155] leading-[1.55] max-w-md">
                    {stage.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h3 className="font-label uppercase text-[#334155] mb-3">What to expect</h3>
                    <ul className="space-y-2.5">
                      {stage.clientExpectations.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-base text-[#0B1220]"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-[#0693E3] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#E8F5FD] border-l-2 border-[#0693E3] px-4 py-3 text-sm font-medium text-[#006DAA]">
                    {stage.reviewAndApproval}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Client Collaboration & After-Launch Summary */}
      <section className="section bg-[#050B17] text-white border-t border-[#1E2E4A]">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#25A4F0] font-label uppercase">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Working together</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              My goal is to keep you informed about what happens next.
            </h2>
            <p className="text-base text-[#D1D5DB] leading-[1.55] max-w-2xl">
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
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#1E2E4A] hover:border-[#25A4F0] text-sm font-semibold text-white hover:text-[#25A4F0] transition-colors"
              >
                <span>How collaboration works</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0A1428] border border-[#1E2E4A] p-7 space-y-4">
            <h3 className="text-xl font-extrabold">Ready to start Stage 01?</h3>
            <p className="text-sm text-[#D1D5DB] leading-[1.55]">
              Share a few details about your goals and what you’d like to build or improve.
            </p>
            <a
              href={sitePath('/contact/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact/');
              }}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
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
