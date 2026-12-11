import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Laptop,
  MessageSquare,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { getProjects } from '../data/projects';
import { getServices, ServiceId } from '../data/services';
import { getGuidePrices, getServicesHelpFaq } from '../data/faq';
import { useI18n } from '../i18n/I18nContext';
import { Accordion } from '../components/Accordion';
import { ParticleFieldBackdrop } from '../components/artwork/ParticleFieldBackdrop';
import { ServiceIllustration } from '../components/artwork/ServiceIllustration';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

function OverviewServiceIcon({ id }: { id: ServiceId }) {
  const cls = 'w-6 h-6 text-[var(--theme-accent-text)]';
  switch (id) {
    case 'web-design':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'online-booking':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'e-commerce':
      return <ShoppingCart className={cls} aria-hidden="true" />;
    case 'ai-automation':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'maintenance':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { locale, t, url } = useI18n();
  const services = getServices(locale);
  const guidePrices = getGuidePrices(locale);
  const primaryServices = services.filter((s) => s.tier === 'primary');
  const secondaryServices = services.filter((s) => s.tier === 'secondary');
  const tcmProject = getProjects(locale).find((p) => p.id === 'tcm')!;
  // Deterministic initial render for prerendering/hydration; the effect below
  // removes the desktop-only artwork on smaller viewports after mount.
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const syncDesktop = () => setIsDesktop(mqDesktop.matches);
    syncDesktop();
    mqDesktop.addEventListener('change', syncDesktop);
    return () => mqDesktop.removeEventListener('change', syncDesktop);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* ============================================================
          01 — SERVICES INTRODUCTION
          ============================================================ */}
      <section
        id="services-intro"
        aria-labelledby="services-hero-heading"
        className="pt-10 pb-12 md:pt-12 md:pb-14 lg:py-[var(--space-showcase)] relative overflow-hidden bg-[var(--theme-background)]"
      >
        {isDesktop && (
          <ParticleFieldBackdrop
            variant="diagonal"
            density={0.55}
            intensity={0.42}
            seed={52}
            className="hidden lg:block absolute right-0 top-0 w-[520px] h-[360px]"
          />
        )}

        <div className="container-standard relative z-10 block lg:grid lg:grid-cols-12 lg:gap-14 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">{t.pages.servicesPage.eyebrow}</p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="services-hero-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="text-[var(--theme-text)]">
                {t.pages.servicesPage.titleLead}
              </span>
              <span className="text-[var(--theme-accent)]">{t.pages.servicesPage.titleAccent}</span>
            </h1>

            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-2xl lg:max-w-xl">
              {t.pages.servicesPage.intro}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-label uppercase text-[var(--theme-text)]">
              {t.pages.servicesPage.outcomes.map((outcome, outcomeIdx) => (
                <span key={outcome} className="contents">
                  {outcomeIdx > 0 && (
                    <span aria-hidden="true" className="text-[var(--theme-text-muted)]">
                      /
                    </span>
                  )}
                  <span>{outcome}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#choose-a-service"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('choose-a-service');
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm sm:text-base font-semibold transition-colors"
              >
                <span>{t.pages.servicesPage.exploreCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={url('/#work')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#work');
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm sm:text-base font-semibold transition-colors"
              >
                <span>{t.pages.servicesPage.seeWork}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {isDesktop && (
            <div className="hidden lg:block lg:col-span-5 relative" data-services-overview-artwork>
              <ServiceIllustration
                service="connected-services"
                size="hero"
                className="w-full max-w-[560px] ml-auto"
              />
            </div>
          )}
        </div>

        {/* Compact Desktop / Tablet 5-Service Anchor Bar */}
        <div className="container-standard relative z-10 mt-8 lg:mt-12 hidden md:block">
          <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] px-5 py-3 lg:px-6 lg:py-3.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-5 gap-y-2 lg:gap-4">
            {services.map((svc) => (
              <a
                key={svc.id}
                href={`#service-${svc.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(`service-${svc.id}`);
                }}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors whitespace-nowrap"
              >
                <OverviewServiceIcon id={svc.id} />
                <span>{svc.overviewTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          02 — CHOOSE A SERVICE (3 Primary Cards + 2 Secondary Rows, sequential 01–05)
          ============================================================ */}
      <section
        id="choose-a-service"
        aria-labelledby="services-choose-heading"
        className="section bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.servicesPage.chooseEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="services-choose-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">{t.pages.servicesPage.chooseTitleA}</span>
                <span className="text-[var(--theme-accent)]">{t.pages.servicesPage.chooseTitleB}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.pages.servicesPage.chooseIntro}
              </p>
            </div>
          </div>

          {/* 3 Primary Cards (01, 02, 03) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {primaryServices.map((svc, idx) => (
              <article
                id={`service-${svc.id}`}
                key={svc.id}
                className="relative bg-[var(--theme-surface)] border border-[var(--theme-border)] p-7 flex flex-col hover:border-[var(--theme-accent)] transition-colors"
              >
                <div className="flex items-center justify-end mb-4">
                  <span className="font-label text-[var(--theme-accent-text)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="pb-5 mb-5 border-b border-[var(--theme-border)]">
                  <ServiceIllustration service={svc.id} size="standard" />
                </div>

                <h3 className="text-xl font-extrabold text-[var(--theme-text)] mb-3">
                  {svc.overviewTitle}
                </h3>

                <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] pb-5">
                  {svc.overviewDescription}
                </p>

                <div className="pt-2 mt-auto">
                  <a
                    href={url(svc.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.route);
                    }}
                    className="group inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
                  >
                    <span>{svc.overviewCta}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* 2 Full-Width Secondary Rows (04, 05) */}
          <div className="mt-6 lg:mt-8 space-y-4">
            {secondaryServices.map((svc, idx) => (
              <article
                id={`service-${svc.id}`}
                key={svc.id}
                className="border-t border-[var(--theme-border)] py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 flex-1">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-center flex-1">
                    <div className="lg:col-span-4 space-y-1">
                      <span className="font-label text-[var(--theme-accent-text)] tabular-nums block">
                        {String(primaryServices.length + idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[var(--theme-text)]">
                        {svc.overviewTitle}
                      </h3>
                    </div>
                    <p className="lg:col-span-8 text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                      {svc.overviewDescription}
                    </p>
                  </div>
                </div>

                <div className="hidden lg:block w-44 shrink-0">
                  <ServiceIllustration service={svc.id} size="compact" />
                </div>
                <a
                  href={url(svc.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(svc.route);
                  }}
                  className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface-alt)] text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] text-sm font-semibold whitespace-nowrap self-start md:self-center transition-colors"
                >
                  <span>{svc.overviewCta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          03 — HOW SERVICES WORK TOGETHER
          ============================================================ */}
      <section
        id="services-together"
        aria-labelledby="services-together-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.servicesPage.connectedEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="services-together-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">{t.pages.servicesPage.connectedTitleA}</span>
                <span className="text-[var(--theme-accent)]">{t.pages.servicesPage.connectedTitleB}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.pages.servicesPage.connectedIntro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)]">
                <img
                  src={url(tcmProject.image)}
                  alt={tcmProject.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--theme-border)]">
                <div>
                  <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                    {tcmProject.title}
                  </h3>
                  <p className="font-label uppercase text-[var(--theme-text-muted)] mt-0.5">
                    {tcmProject.location} · {t.pages.servicesPage.connectedCaption}
                  </p>
                </div>

                <a
                  href={url(tcmProject.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(tcmProject.route);
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-sm font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
                >
                  <span>{t.pages.servicesPage.viewFullProject}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                {tcmProject.scopeSummary}
              </p>

              {tcmProject.designDecision && (
                <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
                  {tcmProject.designDecision.points.map((pt, idx) => (
                    <div key={pt.title} className="py-4 flex items-start gap-4">
                      <span className="font-label text-[var(--theme-accent-text)] tabular-nums pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-base font-extrabold text-[var(--theme-text)]">
                          {pt.title}
                        </h4>
                        <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                          {pt.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {(['web-design', 'online-booking'] as const).map((id) => {
                  const svc = services.find((s) => s.id === id);
                  if (!svc) return null;
                  return (
                    <a
                      key={svc.id}
                      href={url(svc.route)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(svc.route);
                      }}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
                    >
                      <OverviewServiceIcon id={svc.id} />
                      <span>{svc.overviewTitle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          04 — BUDGET AND ONGOING COSTS
          ============================================================ */}
      <section
        id="service-budget"
        aria-labelledby="services-budget-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.servicesPage.budgetEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="services-budget-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">{t.pages.servicesPage.budgetTitleA}</span>
                <span className="text-[var(--theme-accent)]">{t.pages.servicesPage.budgetTitleB}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.pages.servicesPage.budgetIntro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* One-off project bands */}
            <div className="lg:col-span-8 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
              <div className="px-6 py-4 border-b border-[var(--theme-border)] flex items-center justify-between gap-4">
                <h3 className="font-label uppercase text-[var(--theme-text)]">
                  {t.pages.servicesPage.oneOffTitle}
                </h3>
                <span className="font-label uppercase text-[var(--theme-text-muted)]">CHF</span>
              </div>

              <div className="divide-y divide-[var(--theme-border)]">
                {[
                  { row: guidePrices[0], linkLabel: t.pages.servicesPage.priceLinks[0], route: '/services/web-design/' },
                  { row: guidePrices[1], linkLabel: t.pages.servicesPage.priceLinks[1], route: '/services/online-booking/' },
                  { row: guidePrices[2], linkLabel: t.pages.servicesPage.priceLinks[2], route: '/services/e-commerce/' },
                  { row: guidePrices[3], linkLabel: t.pages.servicesPage.priceLinks[3], route: '/services/ai-automation/' },
                ].map((item) => (
                  <div
                    key={item.row.type}
                    className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="text-base font-extrabold text-[var(--theme-text)]">
                        {item.row.type}
                      </div>
                      <a
                        href={url(item.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.route);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] text-xs font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="text-lg font-extrabold text-[var(--theme-text)] tabular-nums sm:text-right shrink-0">
                      {item.row.range}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ongoing monthly care */}
            <div className="lg:col-span-4 bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] p-6 sm:p-7 space-y-5">
              <div className="space-y-1.5 pb-4 border-b border-[var(--theme-border)]">
                <p className="font-label uppercase text-[var(--theme-accent-text)]">
                  {t.pages.servicesPage.monthlyEyebrow}
                </p>
                <div className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)] tabular-nums">
                  {guidePrices[4].range}
                </div>
              </div>

              <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.pages.servicesPage.monthlyBody}
              </p>

              <a
                href={url('/services/website-care/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services/website-care/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
              >
                <span>{t.pages.servicesPage.exploreCare}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-5 text-xs text-[var(--theme-text-muted)] leading-relaxed">
            {t.pages.servicesPage.priceDisclaimer}
          </p>
        </div>
      </section>

      {/* ============================================================
          05 — HELP CHOOSING
          ============================================================ */}
      <section
        id="help-choosing"
        aria-labelledby="services-help-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.servicesPage.helpEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="services-help-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">{t.pages.servicesPage.helpTitleA}</span>
                <span className="text-[var(--theme-accent)]">{t.pages.servicesPage.helpTitleB}</span>
              </h2>

              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.pages.servicesPage.helpIntro}
              </p>
            </div>

            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] inline-flex items-center justify-center shrink-0 text-[var(--theme-accent-text)]">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                    {t.pages.servicesPage.questionTitle}
                  </h3>
                  <p className="text-sm text-[var(--theme-text-secondary)] mt-1 leading-[1.55]">
                    {t.pages.servicesPage.questionBody}
                  </p>
                </div>
              </div>

              <a
                href="#talk-about-your-project"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('talk-about-your-project');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{t.pages.servicesPage.askQuestion}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion items={getServicesHelpFaq(locale)} defaultOpenId="add-booking" />
          </div>
        </div>
      </section>

      {/* ============================================================
          04 — TALK ABOUT YOUR PROJECT
          ============================================================ */}
      <section
        id="talk-about-your-project"
        aria-labelledby="services-contact-heading"
        className="section section-cta bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.servicesPage.contactEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="services-contact-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">{t.pages.shared.talkTitleA}</span>
                <span className="text-[var(--theme-accent)]">{t.pages.shared.talkTitleB}</span>
              </h2>

              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.pages.servicesPage.contactIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-2 border-t border-[var(--theme-border)]">
              <div className="flex items-center gap-3 text-sm text-[var(--theme-text)] pt-2">
                <MessageSquare
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pages.servicesPage.contactPoints[0]}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--theme-text)]">
                <SlidersHorizontal
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pages.servicesPage.contactPoints[1]}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--theme-text)]">
                <ShieldCheck
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pages.servicesPage.contactPoints[2]}</span>
              </div>
            </div>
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
