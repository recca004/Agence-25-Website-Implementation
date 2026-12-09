import { sitePath } from '../utils/sitePath';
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
import { PROJECTS } from '../data/projects';
import { SERVICES, ServiceId } from '../data/services';
import { SERVICES_HELP_FAQ } from '../data/faq';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';
import { Accordion } from '../components/Accordion';
import { EnquiryForm } from '../components/EnquiryForm';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

function OverviewServiceIcon({ id }: { id: ServiceId }) {
  const cls = 'w-6 h-6 text-[#0693E3]';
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
  const primaryServices = SERVICES.filter((s) => s.tier === 'primary');
  const secondaryServices = SERVICES.filter((s) => s.tier === 'secondary');
  const tcmProject = PROJECTS.find((p) => p.id === 'tcm')!;

  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      {/* ============================================================
          15.1 — SERVICES INTRODUCTION
          ============================================================ */}
      <section
        id="services-intro"
        aria-labelledby="services-hero-heading"
        className="relative py-14 sm:py-20 overflow-hidden bg-[#FAFAF8]"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[660px] opacity-75"
        />

        <div className="container-agence relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">
                SERVICES
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h1
              id="services-hero-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="text-[#0B1220]">
                Web design, online booking and e-commerce for{' '}
              </span>
              <span className="text-[#0693E3]">Swiss businesses.</span>
            </h1>

            <p className="text-[#334155] text-base leading-[1.55] max-w-xl">
              Websites that help customers find you, book or buy, with automation to save time and
              ongoing care to keep things running.
            </p>

            {/* Benefit strip (goals rather than measured results) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-label uppercase text-[#0B1220]">
              <span>Reach customers</span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                /
              </span>
              <span>Reduce admin tasks</span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                /
              </span>
              <span>Ongoing support</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#choose-a-service"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('choose-a-service')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm sm:text-base font-semibold transition-colors"
              >
                <span>Explore our services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={sitePath('/#work')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#work');
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-none bg-white border border-[#D9E5EF] hover:border-[#0693E3] text-[#0B1220] text-sm sm:text-base font-semibold transition-colors"
              >
                <span>See our work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Composition: Original TCM Praxis screenshot + illustrative booking/shop panels */}
          <div className="lg:col-span-5 relative space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-none bg-white border border-[#D9E5EF] p-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B1220] mb-2">
                  <Calendar className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                  <span>Online booking</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#334155]">
                  <div className="px-2.5 py-1.5 rounded-none bg-[#E8F5FD] border border-[#CBE6FA] text-[#006DAA] font-medium">
                    Illustrative booking flow
                  </div>
                  <div className="h-2 w-4/5 rounded-none bg-[#E2E8F0]" />
                  <div className="h-2 w-2/3 rounded-none bg-[#E2E8F0]" />
                </div>
              </div>

              <div className="rounded-none bg-white border border-[#D9E5EF] p-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B1220] mb-2">
                  <ShoppingCart className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                  <span>Online shop</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#334155]">
                  <div className="px-2.5 py-1.5 rounded-none bg-[#F1F5F9] border border-[#D9E5EF] font-medium">
                    Illustrative shop layout
                  </div>
                  <div className="h-2 w-4/5 rounded-none bg-[#E2E8F0]" />
                  <div className="h-2 w-1/2 rounded-none bg-[#E2E8F0]" />
                </div>
              </div>
            </div>

            <div className="rounded-none overflow-hidden border border-[#D9E5EF] bg-white">
              <div className="flex items-center justify-between px-4 py-2 bg-[#E8F5FD] border-b border-[#CBE6FA]">
                <span className="font-label uppercase text-[#334155] truncate">
                  Real project preview — {tcmProject.title}
                </span>
              </div>
              <img
                src={tcmProject.image}
                alt={tcmProject.imageAlt}
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>
        </div>

        {/* Compact Desktop 5-Service Anchor Bar */}
        <div className="container-agence relative z-10 mt-10 hidden md:block">
          <div className="rounded-none bg-white border border-[#D9E5EF] px-5 py-3 flex items-center justify-between gap-4">
            {SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={`#service-${svc.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(`service-${svc.id}`)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 min-h-[36px] text-xs lg:text-sm font-medium text-[#0B1220] hover:text-[#006DAA] transition-colors whitespace-nowrap"
              >
                <OverviewServiceIcon id={svc.id} />
                <span>{svc.overviewTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          15.2 — CHOOSE A SERVICE (Selected Option 3: 3 cards + 2 full-width rows)
          ============================================================ */}
      <section
        id="choose-a-service"
        aria-labelledby="services-choose-heading"
        className="relative py-20 sm:py-24 bg-[#FAFAF8] border-t border-[#D9E5EF] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="top-corner"
          theme="light"
          className="absolute right-0 top-0 w-[560px] opacity-60"
        />

        <div className="container-agence relative z-10">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">
                OUR SERVICES
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h2
              id="services-choose-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="text-[#0B1220]">Choose a service for </span>
              <span className="text-[#0693E3]">your business.</span>
            </h2>

            <p className="text-[#334155] text-base leading-[1.55]">
              Five services to help you attract customers, grow your business and work more
              efficiently online.
            </p>
          </div>

          {/* 3 Primary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {primaryServices.map((svc) => (
              <article
                id={`service-${svc.id}`}
                key={svc.id}
                className="relative rounded-none bg-white border border-[#D9E5EF] p-7 flex flex-col overflow-hidden hover:border-[#0693E3] transition-colors"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D9E5EF]">
                  <span className="w-12 h-12 rounded-none bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center">
                    <OverviewServiceIcon id={svc.id} />
                  </span>
                  <span className="font-label text-[#006DAA] tabular-nums">{svc.number}</span>
                </div>

                <h3 className="text-xl font-extrabold text-[#0B1220] mb-3">
                  {svc.overviewTitle}
                </h3>

                <p className="text-base text-[#334155] leading-[1.55] pb-5 flex-1">
                  {svc.overviewDescription}
                </p>

                <div className="pt-2">
                  <a
                    href={sitePath(svc.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.route);
                    }}
                    className="group inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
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

          {/* 2 Full-Width Secondary Rows */}
          <div className="mt-6 lg:mt-8 space-y-4">
            {secondaryServices.map((svc) => (
              <article
                id={`service-${svc.id}`}
                key={svc.id}
                className="rounded-none bg-white border border-[#D9E5EF] p-6 sm:px-7 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-[#0693E3] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 flex-1">
                  <span className="w-12 h-12 rounded-none bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center shrink-0">
                    <OverviewServiceIcon id={svc.id} />
                  </span>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-center flex-1">
                    <div className="lg:col-span-4 space-y-1">
                      <span className="font-label text-[#006DAA] tabular-nums block">
                        {svc.number}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1220]">
                        {svc.overviewTitle}
                      </h3>
                    </div>
                    <p className="lg:col-span-8 text-base text-[#334155] leading-[1.55]">
                      {svc.overviewDescription}
                    </p>
                  </div>
                </div>

                <a
                  href={sitePath(svc.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(svc.route);
                  }}
                  className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-none border border-[#0693E3] text-[#006DAA] hover:bg-[#E8F5FD] text-sm font-semibold whitespace-nowrap self-start md:self-center transition-colors"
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
          15.5 — HELP CHOOSING
          ============================================================ */}
      <section
        id="help-choosing"
        aria-labelledby="services-help-heading"
        className="relative py-20 sm:py-24 bg-[#E8F5FD] border-t border-[#CBE6FA] overflow-hidden"
      >
        <div className="container-agence relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 35-40% */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[#334155]">
                  HELP CHOOSING
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
              </div>

              <h2
                id="services-help-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[#0B1220]">Not sure which service </span>
                <span className="text-[#0693E3]">you need?</span>
              </h2>

              <p className="text-[#334155] text-base leading-[1.55]">
                Here are answers to common questions about how our services work, what’s possible
                and how to get started.
              </p>
            </div>

            <div className="rounded-none bg-white border border-[#D9E5EF] p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 rounded-none bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center shrink-0 text-[#0693E3]">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#0B1220]">Still have a question?</h3>
                  <p className="text-sm text-[#334155] mt-1 leading-[1.55]">
                    Tell me what you’re trying to do and I’ll recommend an approach.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('talk-about-your-project')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Ask a question</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 60-65%: Accordion */}
          <div className="lg:col-span-7">
            <Accordion
              items={SERVICES_HELP_FAQ}
              variant="light"
              defaultOpenId="add-booking"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          15.6 — TALK ABOUT YOUR PROJECT
          ============================================================ */}
      <section
        id="talk-about-your-project"
        aria-labelledby="services-contact-heading"
        className="relative py-20 sm:py-24 bg-[#FAFAF8] border-t border-[#D9E5EF] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[620px] opacity-65"
        />

        <div className="container-agence relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[#334155]">
                  GET STARTED
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
              </div>

              <h2
                id="services-contact-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[#0B1220]">Talk about </span>
                <span className="text-[#0693E3]">your project.</span>
              </h2>

              <p className="text-[#334155] text-base leading-[1.55]">
                You don’t need to know which service is right for you before getting in touch. Tell
                me what you have in mind.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-[#0B1220]">
                <MessageSquare className="w-4 h-4 text-[#0693E3] shrink-0" aria-hidden="true" />
                <span>Direct communication with Mario</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#0B1220]">
                <SlidersHorizontal className="w-4 h-4 text-[#0693E3] shrink-0" aria-hidden="true" />
                <span>Flexible project scope</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#0B1220]">
                <ShieldCheck className="w-4 h-4 text-[#0693E3] shrink-0" aria-hidden="true" />
                <span>No obligation</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-none bg-white border border-[#D9E5EF] p-6 sm:p-9">
              <EnquiryForm mode="services" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
