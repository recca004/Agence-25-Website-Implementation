import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getProjects, ProjectItem, EvidenceStatus } from '../data/projects';
import { getServices } from '../data/services';
import { useI18n } from '../i18n/I18nContext';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigate: (path: string, preselectedService?: string) => void;
}

export function ProjectDetailPage({ project, onNavigate }: ProjectDetailPageProps) {
  const { locale, t, url } = useI18n();
  const services = getServices(locale);
  const confirmedServices = project.confirmedServices
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedProjects = getProjects(locale).filter((p) => p.slug !== project.slug);
  // Section numbering follows the shared case-study structure:
  // goal, solution, scope, design, visitor capabilities, evidence.
  let sectionCounter = 0;
  const nextNumber = () => String(++sectionCounter).padStart(2, '0');
  const goalNumber = nextNumber();
  const solutionNumber = nextNumber();
  const scopeNumber = nextNumber();
  const decisionNumber = project.designDecision ? nextNumber() : null;
  const capabilitiesNumber = nextNumber();
  const evidenceStartNumber = sectionCounter + 1;

  // Honest visible framing per evidence status: unconfirmed or unmeasured
  // content must never read as verified project history.
  const evidenceStatusFraming: Partial<Record<EvidenceStatus, string | null>> = {
    'confirmed-fact': null,
    'observable-feature': null,
    'confirmed-decision': null,
    'retrospective-analysis': t.pages.projectDetail.evidenceFraming.retrospective,
    'intended-benefit': t.pages.projectDetail.evidenceFraming.intendedBenefit,
    'test-result': null,
    'measured-outcome': null,
  };
  const evidenceStageLabel = t.pages.projectDetail.stageLabels;

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* Hero / Project Introduction (Wide 1760px container) */}
      <section
        aria-labelledby="project-detail-heading"
        className="section section-showcase bg-[var(--theme-background)] border-b border-[var(--theme-border)]"
      >
        <div className="container-wide space-y-10">
          <div>
            <a
              href={url('/work/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.pages.projectDetail.backToProjects}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                {project.subtitle}
              </p>

              <h1
                id="project-detail-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                {project.title.replace(/-/g, '‑')}
              </h1>

              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-xl">
                {project.scopeSummary}
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-[var(--theme-border)] text-sm">
                <div>
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">{t.pages.projectDetail.clientLabel}</dt>
                  <dd className="font-semibold text-[var(--theme-text)] mt-1">{project.client}</dd>
                </div>
                <div>
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">{t.pages.projectDetail.industryLabel}</dt>
                  <dd className="font-semibold text-[var(--theme-text)] mt-1">{project.industry}</dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                      {t.pages.projectDetail.locationLabel}
                    </dt>
                    <dd className="font-semibold text-[var(--theme-text)] mt-1">
                      {project.location}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)]">
                <img
                  src={url(project.image)}
                  alt={project.imageAlt}
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview & Documented Details */}
      <section className="section bg-[var(--theme-background)]">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-10">
            {project.businessChallenge && (
              <div className="space-y-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {goalNumber} / {t.pages.projectDetail.goalEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                  {t.pages.projectDetail.goalTitle}
                </h2>
                <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
                  {project.businessChallenge}
                </p>
              </div>
            )}

            <div className="space-y-3 pt-8 border-t border-[var(--theme-border)]">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {solutionNumber} / {t.pages.projectDetail.solutionEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {t.pages.projectDetail.solutionTitle}
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
                {project.solutionProvided}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-[var(--theme-border)]">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {scopeNumber} / {t.pages.projectDetail.scopeEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {t.pages.projectDetail.scopeTitle}
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
                {project.roleSummary}
              </p>
              <ul className="space-y-2.5 pt-2 max-w-2xl">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[var(--theme-text)]">
                    <span className="w-6 h-6 bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-accent-text)] inline-flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.designDecision && (
              <div className="space-y-5 pt-8 border-t border-[var(--theme-border)]">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {decisionNumber} / {t.pages.projectDetail.decisionEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                  {t.pages.projectDetail.decisionTitle}
                </h2>
                <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
                  {project.designDecision.decision}
                </p>
                <p className="text-sm font-semibold text-[var(--theme-accent-text)]">
                  {t.pages.projectDetail.intendedBenefit}{project.designDecision.intendedBenefit}
                </p>
                <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 sm:grid-cols-3">
                  {project.designDecision.points.map((pt) => (
                    <div key={pt.title} className="bg-[var(--theme-surface)] p-5 space-y-1.5">
                      <h3 className="text-sm font-extrabold text-[var(--theme-text)]">
                        {pt.title}
                      </h3>
                      <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                        {pt.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4 pt-8 border-t border-[var(--theme-border)]">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {capabilitiesNumber} / {t.pages.projectDetail.capabilitiesEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {t.pages.projectDetail.capabilitiesTitle}
              </h2>
              <ul className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)] max-w-2xl">
                {project.visitorCapabilities.map((cap, idx) => (
                  <li key={cap} className="py-3.5 flex items-start gap-4">
                    <span className="font-label text-[var(--theme-accent-text)] tabular-nums pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                      {cap}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {project.evidenceSections?.filter((section) => section.status !== 'measurement-plan').map((section, idx) => {
              const number = String(evidenceStartNumber + idx).padStart(2, '0');
              const framing = evidenceStatusFraming[section.status];
              return (
                <div key={`${section.stage}-${idx}`} className="space-y-5 pt-8 border-t border-[var(--theme-border)]">
                  <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                    {number} / {evidenceStageLabel[section.stage] ?? t.pages.projectDetail.fallbackEyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                    {section.title}
                  </h2>
                  {section.body && (
                    <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
                      {section.body}
                    </p>
                  )}
                  {framing && (
                    <p className="text-sm font-semibold text-[var(--theme-accent-text)]">
                      {framing}
                    </p>
                  )}
                  {section.points && (
                    <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 sm:grid-cols-3">
                      {section.points.map((pt) => (
                        <div key={pt.title} className="bg-[var(--theme-surface)] p-5 space-y-1.5">
                          <h3 className="text-sm font-extrabold text-[var(--theme-text)]">
                            {pt.title}
                          </h3>
                          <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                            {pt.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sidebar: Services Used & Project Enquiry CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 space-y-4">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.pages.projectDetail.servicesProvided}
              </p>
              <div className="space-y-2.5">
                {confirmedServices.map((svc) => (
                  <a
                    key={svc.id}
                    href={url(svc.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.route);
                    }}
                    className="flex items-center justify-between min-h-[44px] px-4 py-2.5 bg-[var(--theme-surface-alt)] hover:border-[var(--theme-accent)] border border-[var(--theme-border)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
                  >
                    <span>{svc.overviewTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] p-6 space-y-4">
              <h3 className="text-lg font-extrabold">{t.pages.projectDetail.similarTitle}</h3>
              <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.pages.projectDetail.similarBody}
              </p>
              <a
                href={url(`/start-a-project/${confirmedServices[0] ? `?service=${confirmedServices[0].slug}` : ''}`)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/start-a-project/${confirmedServices[0] ? `?service=${confirmedServices[0].slug}` : ''}`);
                }}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
              >
                <span>{t.pages.shared.startProject}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Projects */}
      <section
        aria-labelledby="related-projects-heading"
        className="section section-cta bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-projects-heading" className="text-2xl sm:text-3xl font-extrabold">
              {t.pages.projectDetail.relatedTitle}
            </h2>
            <a
              href={url('/work/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)]"
            >
              <span>{t.pages.shared.viewAllProjects}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <a
                key={rel.id}
                href={url(rel.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(rel.route);
                }}
                className="group bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] overflow-hidden flex flex-col transition-colors"
              >
                <div className="aspect-[16/10] bg-[var(--theme-background)] overflow-hidden border-b border-[var(--theme-border)]">
                  <img
                    src={url(rel.image)}
                    alt={rel.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                      {rel.title}
                    </h3>
                    <p className="font-label uppercase text-[var(--theme-text-muted)] mt-1">
                      {rel.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0 transition-transform group-hover:translate-x-0.5"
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
