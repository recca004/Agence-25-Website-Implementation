import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProjects } from '../data/projects';
import { getAboutCollaborationSteps } from '../data/process';
import { useI18n } from '../i18n/I18nContext';
import {
  ApprovedTestimonial,
  ClientFeedbackSection,
} from '../components/ClientFeedbackSection';

interface AboutPageProps {
  onNavigate: (path: string, preselectedService?: string) => void;
}

// Keep empty until the owner supplies a verified client quote.
const APPROVED_TESTIMONIALS: ApprovedTestimonial[] = [];

const AUDIENCE_PROJECT_IDS: ('tcm' | null | 'samaritains')[] = ['tcm', null, 'samaritains'];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { locale, t, url } = useI18n();
  const projects = getProjects(locale);
  const collabSteps = getAboutCollaborationSteps(locale);
  const contactSectionNumber = APPROVED_TESTIMONIALS.length > 0 ? '06' : '05';

  const scrollToEnquiry = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById('talk-about-your-project')
      ?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* ============================================================
          01 — MEET MARIO, FOUNDER OF AGENCE 25 (Balanced text-led split layout)
          ============================================================ */}
      <section
        aria-labelledby="about-hero-heading"
        className="section section-showcase relative overflow-hidden bg-[var(--theme-background)]"
      >
        <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.pages.about.heroEyebrow}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="about-hero-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="text-[var(--theme-text)]">{t.pages.about.heroTitleLead}</span>
              <span className="text-[var(--theme-accent)]">{t.pages.about.heroTitleAccent}</span>
            </h1>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>{t.pages.about.heroCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-6">
            <div className="space-y-4 text-[var(--theme-text-secondary)] text-base leading-[1.55]">
              <p>
                {t.pages.about.heroBodyA}
              </p>
              <p>
                {t.pages.about.heroBodyB}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--theme-border)]">
              <div>
                <dt className="font-label uppercase text-[var(--theme-text-muted)]">{t.pages.about.locationLabel}</dt>
                <dd className="text-sm font-semibold text-[var(--theme-text)] mt-1">Zürich</dd>
              </div>
              <div>
                <dt className="font-label uppercase text-[var(--theme-text-muted)]">{t.pages.about.foundedLabel}</dt>
                <dd className="text-sm font-semibold text-[var(--theme-text)] mt-1 tabular-nums">
                  2024
                </dd>
              </div>
              <div>
                <dt className="font-label uppercase text-[var(--theme-text-muted)]">{t.pages.about.languagesLabel}</dt>
                <dd className="text-sm font-semibold text-[var(--theme-text)] mt-1">
                  DE / FR / EN
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ============================================================
          02 — WHY I STARTED AGENCE 25 (Focused founder story)
          ============================================================ */}
      <section
        id="why-agence25"
        aria-labelledby="about-story-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.pages.about.storyEyebrow}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h2
              id="about-story-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">{t.pages.about.storyTitleA}</span>
              <span className="block text-[var(--theme-accent)]">{t.pages.about.storyTitleB}</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 max-w-2xl">
            <div className="space-y-4 text-[var(--theme-text-secondary)] text-base leading-[1.55]">
              <p>
                {t.pages.about.storyBodyA}
              </p>
              <p>
                {t.pages.about.storyBodyB}
              </p>
            </div>

            <div className="border-l-2 border-[var(--color-brand)] bg-[var(--theme-surface-alt)] p-6 space-y-1.5">
              <h3 className="text-base font-extrabold text-[var(--theme-text)]">{t.pages.about.drivesTitle}</h3>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.pages.about.drivesBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          03 — WHO I WORK WITH (Customer-focused, restrained grid)
          ============================================================ */}
      <section
        id="who-i-work-with"
        aria-labelledby="about-who-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.about.whoEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="about-who-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[var(--theme-text)]">{t.pages.about.whoTitleA}</span>
                <span className="block text-[var(--theme-accent)]">
                  {t.pages.about.whoTitleB}
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                {t.pages.about.whoIntro}
              </p>
            </div>
          </div>

          <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 md:grid-cols-3">
            {t.pages.about.audiences.map((item, audIdx) => {
              const projectId = AUDIENCE_PROJECT_IDS[audIdx];
              const proj = projectId ? projects.find((p) => p.id === projectId) : undefined;
              return (
                <article
                  key={item.title}
                  className="bg-[var(--theme-surface)] flex flex-col justify-between"
                >
                  <div>
                    {proj ? (
                      <div className="aspect-[16/10] bg-[var(--theme-background)] overflow-hidden border-b border-[var(--theme-border)]">
                        <img
                          src={url(proj.image)}
                          alt={proj.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[var(--theme-surface-alt)] text-[var(--theme-text)] p-7 flex flex-col justify-between border-b border-[var(--theme-border)]">
                        <span className="font-label uppercase text-[var(--theme-accent-text)]">
                          {t.pages.about.storeCardLabel}
                        </span>
                        <p className="text-lg font-extrabold leading-[1.2] text-[var(--theme-text)]">
                          {t.pages.about.storeCardText}
                        </p>
                      </div>
                    )}

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <span className="font-label text-[var(--theme-accent-text)] tabular-nums block">
                        {String(audIdx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl font-extrabold text-[var(--theme-text)]">
                        {item.title}
                      </h3>
                      <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-between gap-4">
            <span className="font-label uppercase text-[var(--theme-text-muted)]">{t.pages.about.industriesLabel}</span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold text-[var(--theme-text)]">
              {t.pages.about.industries.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          04 — WHAT IT'S LIKE TO WORK WITH ME (First-person 5-stage grid)
          ============================================================ */}
      <section
        id="working-together"
        aria-labelledby="about-collab-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.about.collabEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="about-collab-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[var(--theme-text)]">{t.pages.about.collabTitleA}</span>
                <span className="block text-[var(--theme-accent)]">{t.pages.about.collabTitleB}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-3">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.pages.about.collabIntro}
              </p>
              <a
                href={url('/process/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/process/');
                }}
                className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
              >
                <span>{t.pages.about.processLink}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {collabSteps.map((step) => (
              <article
                key={step.step}
                className="bg-[var(--theme-surface)] p-6 sm:p-7 flex flex-col gap-4"
              >
                <div className="text-3xl font-extrabold text-[var(--theme-accent-text)] tabular-nums pb-3 border-b border-[var(--theme-border)]">
                  {step.step}
                </div>
                <h3 className="text-lg font-extrabold text-[var(--theme-text)]">{step.title}</h3>
                <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 md:grid-cols-3">
            <div className="bg-[var(--theme-surface-alt)] p-6 sm:p-7 space-y-3">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                {t.pages.about.marioHandlesEyebrow}
              </p>
              <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                {t.pages.about.marioHandlesTitle}
              </h3>
              <ul className="list-disc pl-4 space-y-2 text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.pages.about.marioHandles.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-[var(--theme-surface-alt)] p-6 sm:p-7 space-y-3">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                {t.pages.about.youProvideEyebrow}
              </p>
              <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                {t.pages.about.youProvideTitle}
              </h3>
              <ul className="list-disc pl-4 space-y-2 text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.pages.about.youProvide.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-[var(--theme-surface-alt)] p-6 sm:p-7 space-y-3">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                {t.pages.about.youReviewEyebrow}
              </p>
              <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                {t.pages.about.youReviewTitle}
              </h3>
              <ul className="list-disc pl-4 space-y-2 text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.pages.about.youReview.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          05 — A CLIENT'S VIEW (Hidden until an approved client quote is available)
          ============================================================ */}
      <ClientFeedbackSection
        testimonials={APPROVED_TESTIMONIALS}
        sectionNumber="05"
        onNavigate={onNavigate}
      />

      {/* ============================================================
          05 / 06 — TALK ABOUT YOUR PROJECT
          ============================================================ */}
      <section
        id="talk-about-your-project"
        aria-labelledby="about-contact-heading"
        className="section section-cta relative bg-[var(--theme-background)] border-t border-[var(--theme-border)] overflow-hidden"
      >
        <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {contactSectionNumber} / {t.pages.about.contactSuffix}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h2
              id="about-contact-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="text-[var(--theme-text)]">{t.pages.shared.talkTitleA}</span>
              <span className="text-[var(--theme-accent)]">{t.pages.shared.talkTitleB}</span>
            </h2>

            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              {t.pages.about.contactIntro}
            </p>

            <p className="font-label uppercase text-[var(--theme-text-secondary)] pt-2 border-t border-[var(--theme-border)]">
              {t.pages.about.contactMeta}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 sm:p-10 space-y-5">
              <h3 className="text-xl font-bold text-[var(--theme-text)]">
                {t.pages.shared.enquiryPanelTitle}
              </h3>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-xl">
                {t.pages.shared.enquiryPanelBody}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <a
                  href={url('/start-a-project/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/start-a-project/');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-base font-semibold transition-colors"
                >
                  <span>{t.pages.shared.startProject}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={url('/contact/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
                >
                  <span>{t.pages.shared.generalMessage}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
