import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getDetailedProcessStages } from '../data/process';
import { useI18n } from '../i18n/I18nContext';
import { ParticleFieldBackdrop } from '../components/artwork/ParticleFieldBackdrop';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  const { locale, t, url } = useI18n();
  const stages = getDetailedProcessStages(locale);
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
                {t.pages.process.eyebrow}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="process-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="block text-[var(--theme-text)]">{t.pages.process.titleA}</span>
              <span className="block text-[var(--theme-accent)]">{t.pages.process.titleB}</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              {t.pages.process.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Five Stages — Numbered editorial rows */}
      <section aria-label={t.pages.process.stagesAria} className="section relative overflow-hidden">
        <ParticleFieldBackdrop
          variant="orbital"
          density={0.35}
          intensity={0.28}
          seed={64}
          className="hidden xl:block absolute right-0 top-0 w-[420px] h-[280px]"
        />
        <div className="container-standard relative z-10">
          <div className="process-page-timeline border-b border-[var(--theme-border)]">
            {stages.map((stage) => (
              <article
                key={stage.step}
                data-process-step
                className="numbered-row process-page-row grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <span className="font-label uppercase text-[var(--theme-accent-text)] tabular-nums block">
                    {t.pages.process.stageLabel}{stage.step}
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
                      {t.pages.process.whatToExpect}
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
              <span>{t.pages.process.togetherEyebrow}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {t.pages.process.togetherTitle}
            </h2>
            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
              {t.pages.process.togetherBody}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={url('/about/#working-together')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about/#working-together');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
              >
                <span>{t.pages.process.collaborationCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[var(--theme-surface)] border border-[var(--theme-border)] p-7 space-y-4">
            <h3 className="text-xl font-extrabold">{t.pages.process.readyTitle}</h3>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
              {t.pages.process.readyBody}
            </p>
            <a
              href={url('/start-a-project/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/start-a-project/');
              }}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>{t.pages.shared.startProject}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
