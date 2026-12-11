import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { ServiceItem, getServices } from '../data/services';
import { getDetailedProcessStages } from '../data/process';
import { useI18n } from '../i18n/I18nContext';
import { Accordion } from '../components/Accordion';
import { ServiceIllustration } from '../components/artwork/ServiceIllustration';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string, preselectedService?: string) => void;
}

export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const { locale, t, url } = useI18n();
  const allServices = getServices(locale);
  const relatedServices = service.relatedServices
    .map((id) => allServices.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));

  const relevantProjects = service.confirmedProjects
    .map((slug) => getProjectBySlug(slug, locale))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const processStages = getDetailedProcessStages(locale);

  const faqItems = service.faqs.map((faq, idx) => ({
    id: `${service.slug}-faq-${idx}`,
    question: faq.question,
    answer: faq.answer,
    icon: 'layers' as const,
  }));

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* 1. Service Hero */}
      <section
        aria-labelledby="service-detail-heading"
        className="section section-showcase bg-[var(--theme-background)] border-b border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <a
            href={url('/services/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services/');
            }}
            className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.pages.serviceDetail.backToServices}</span>
          </a>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-accent-text)] tabular-nums">
                  {service.number} / {t.pages.serviceDetail.overviewSuffix}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h1
                id="service-detail-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                {service.overviewTitle}
              </h1>

              <p className="text-base sm:text-lg text-[var(--theme-text-secondary)] leading-[1.55] max-w-2xl">
                {service.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
                <a
                  href={url(`/start-a-project/?service=${service.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/start-a-project/?service=${service.slug}`);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm sm:text-base font-semibold transition-colors"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={url('/process/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/process/');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm sm:text-base font-semibold transition-colors"
                >
                  <span>{t.pages.shared.seeOurProcess}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="sm:hidden max-w-[280px] pt-2">
                <ServiceIllustration service={service.id} size="compact" />
              </div>
            </div>

            <div className="hidden sm:block lg:col-span-5">
              <div className="mx-auto max-w-[560px] lg:max-w-none">
                <ServiceIllustration service={service.id} size="hero" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who it suits & Problems solved */}
      <section className="section section-compact bg-[var(--theme-background)]">
        <div className="container-standard space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {service.whoItSuits.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {service.whoItSuits.heading}
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-xl">
                {service.whoItSuits.summary}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.pages.serviceDetail.problemsEyebrow}
              </p>
              <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
                {service.problemsAndGoals.map((item) => (
                  <div key={item.title} className="py-5 space-y-1.5">
                    <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 ${
              service.whoItSuits.audiences.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
            }`}
          >
            {service.whoItSuits.audiences.map((aud, idx) => (
              <div key={aud.title} className="bg-[var(--theme-surface)] p-6 sm:p-7 space-y-2.5">
                <span className="font-label text-[var(--theme-accent-text)] tabular-nums block">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-extrabold text-[var(--theme-text)]">{aud.title}</h3>
                <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                  {aud.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Service-specific flow & operational sections */}
      {service.detailSections.map((section) => (
        <section
          key={section.heading}
          className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
        >
          <div className="container-standard space-y-8">
            <div className="split-head mb-0">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-3">
                  <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                    {section.eyebrow}
                  </p>
                  <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                  {section.heading}
                </h2>
              </div>

              <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
                <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                  {section.intro}
                </p>
              </div>
            </div>

            <div
              className={`hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 ${
                section.items.length === 2
                  ? 'md:grid-cols-2'
                  : section.items.length === 4
                  ? 'sm:grid-cols-2 lg:grid-cols-4'
                  : 'md:grid-cols-3'
              }`}
            >
              {section.items.map((item) => (
                <div key={item.title} className="bg-[var(--theme-surface)] p-6 space-y-2">
                  <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* 4. Relevant Project Examples (when documented) */}
      {relevantProjects.length > 0 && (
        <section className="section section-standard bg-[var(--theme-background)] border-t border-[var(--theme-border)]">
          <div className="container-wide space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.serviceDetail.examplesEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                  {t.pages.serviceDetail.examplesTitle}
                </h2>
              </div>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relevantProjects.map((proj) => (
                <a
                  key={proj.id}
                  href={url(proj.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(proj.route);
                  }}
                  className="group bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] overflow-hidden flex flex-col transition-colors"
                >
                  <div className="aspect-[16/10] bg-[var(--theme-background)] overflow-hidden border-b border-[var(--theme-border)]">
                    <img
                      src={url(proj.image)}
                      alt={proj.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                        {proj.title}
                      </h3>
                      <p className="font-label uppercase text-[var(--theme-text-muted)]">
                        {proj.subtitle}
                      </p>
                      <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                        {proj.scopeSummary}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. What's Included */}
      <section className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-label uppercase text-[var(--theme-text-secondary)]">
              {t.pages.serviceDetail.includedEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
              {service.whatsIncludedTitle}
            </h2>
            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-md">
              {t.pages.serviceDetail.includedNote}
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[var(--theme-border)] pt-6 sm:pt-8">
            <ul className="space-y-3.5">
              {service.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[var(--theme-text)]">
                  <span className="w-6 h-6 bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] text-[var(--theme-accent-text)] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Price Guidance, Setup Options & Timing */}
      <section className="section section-standard bg-[var(--theme-background)] border-t border-[var(--theme-border)]">
        <div className="container-standard space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {service.priceAndTiming.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {service.priceAndTiming.heading}
              </h2>
              {service.priceAndTiming.timingNote && (
                <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                  {service.priceAndTiming.timingNote}
                </p>
              )}
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                {service.priceAndTiming.disclaimer}
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-[var(--theme-border)] divide-y divide-[var(--theme-border)]">
              {service.priceAndTiming.rows.map((row) => (
                <div
                  key={row.label}
                  className="px-6 py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1 max-w-md">
                    <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                      {row.label}
                    </h3>
                    {row.detail && (
                      <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                        {row.detail}
                      </p>
                    )}
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-[var(--theme-accent-text)] tabular-nums sm:text-right shrink-0">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {service.showProcessOverview && (
            <div className="pt-8 border-t border-[var(--theme-border)] space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-label uppercase text-[var(--theme-accent-text)]">
                    {t.pages.serviceDetail.stepsEyebrow}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--theme-text)]">
                    {t.pages.serviceDetail.stepsTitle}
                  </h3>
                </div>
                <a
                  href={url('/process/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/process/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
                >
                  <span>{t.pages.serviceDetail.fullProcess}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
                {processStages.map((stage) => (
                  <div key={stage.step} className="bg-[var(--theme-surface)] p-6 space-y-2">
                    <span className="font-label text-[var(--theme-accent-text)] tabular-nums block">
                      {stage.step}
                    </span>
                    <h4 className="text-base font-extrabold text-[var(--theme-text)]">
                      {stage.title}
                    </h4>
                    <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. FAQ & Related Services */}
      <section className="section section-standard bg-[var(--theme-background)] border-t border-[var(--theme-border)]">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.pages.serviceDetail.faqEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {t.pages.serviceDetail.faqTitle}
              </h2>
            </div>
            <Accordion items={faqItems} defaultOpenId={faqItems[0]?.id} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.pages.serviceDetail.relatedEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
                {t.pages.serviceDetail.relatedTitle}
              </h2>
            </div>

            <div className="space-y-3">
              {relatedServices.map((rel) => (
                <a
                  key={rel.id}
                  href={url(rel.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.route);
                  }}
                  className="flex items-center justify-between gap-4 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] p-5 transition-colors"
                >
                  <div>
                    <span className="font-label text-[var(--theme-accent-text)] tabular-nums block mb-1">
                      {rel.number}
                    </span>
                    <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                      {rel.overviewTitle}
                    </h3>
                    <p className="text-xs text-[var(--theme-text-secondary)] mt-1">
                      {rel.overviewDescription}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Service-specific CTA */}
      <section className="section section-cta bg-[var(--theme-surface-alt)] border-t border-[var(--theme-border)]">
        <div className="container-standard flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-label uppercase text-[var(--theme-accent-text)]">{t.pages.serviceDetail.ctaEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">
              {t.pages.serviceDetail.ctaTitleLead}
              {service.overviewTitle}
              ?
            </h2>
            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
              {t.pages.serviceDetail.ctaBody}
            </p>
          </div>

          <a
            href={url(`/start-a-project/?service=${service.slug}`)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/start-a-project/?service=${service.slug}`);
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-base font-semibold text-center self-start md:self-center shrink-0 transition-colors"
          >
            <span>{service.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
