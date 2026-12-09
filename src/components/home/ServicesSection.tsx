import { ArrowRight, ArrowUpRight, Calendar, Code2, ShieldCheck, ShoppingCart, Sparkles } from 'lucide-react';
import { HOME_SERVICES_ORDER, SERVICES, ServiceId } from '../../data/services';
import { sitePath } from '../../utils/navigation';
import { ServiceIllustration } from '../artwork/ServiceIllustration';
import { ParticleFieldBackdrop } from '../artwork/ParticleFieldBackdrop';

interface ServicesSectionProps {
  onNavigate: (path: string) => void;
}

function ServiceIcon({ id }: { id: ServiceId }) {
  const cls = 'w-6 h-6 text-[var(--theme-text-secondary)]';
  switch (id) {
    case 'web-design':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'e-commerce':
      return <ShoppingCart className={cls} aria-hidden="true" />;
    case 'online-booking':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'ai-automation':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'maintenance':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const mainServices = HOME_SERVICES_ORDER.map(
    (id) => SERVICES.find((s) => s.id === id)!,
  );
  const maintenance = SERVICES.find((s) => s.id === 'maintenance')!;

  return (
    <section
      id="services"
      aria-labelledby="home-services-heading"
      className="section relative bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] overflow-hidden transition-colors duration-200"
    >
      <ParticleFieldBackdrop
        variant="horizontal"
        density={0.35}
        intensity={0.32}
        seed={32}
        className="hidden xl:block absolute right-0 top-16 w-[520px] h-[240px]"
      />
      <div className="container-standard relative z-10">
        {/* Top split header */}
        <div className="split-head">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                03 / SERVICES
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>
            <h2
              id="home-services-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">From strategy to</span>
              <span className="block text-[var(--theme-accent)]">launch and beyond.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-5">
            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              We design, build and grow digital solutions that create real business impact.
            </p>
            <a
              href={sitePath('/services/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services/');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>Our services</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4 Equal Cards across desktop with 1px hairline border rhythm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {mainServices.map((svc, idx) => (
            <article
              key={svc.id}
              className="group rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] pt-6 px-6 pb-0 flex flex-col min-h-[340px] overflow-hidden transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--theme-border)]">
                <ServiceIcon id={svc.id} />
                <span className="font-label text-[var(--theme-text-muted)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[var(--theme-text)] mb-3">
                {svc.overviewTitle}
              </h3>
              <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55] mb-5 flex-1">
                {svc.overviewDescription}
              </p>

              <a
                href={sitePath(svc.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(svc.route);
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] mb-3 transition-colors self-start"
              >
                <span>{svc.overviewCta}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <div className="mt-auto transition-transform duration-300 group-hover:-translate-y-1">
                <ServiceIllustration service={svc.id} size="compact" />
              </div>
            </article>
          ))}
        </div>

        {/* 05 Website care & maintenance row beneath */}
        <div className="mt-5 lg:mt-6 rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <span className="w-11 h-11 rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] inline-flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[var(--theme-accent-text)]" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-3">
                <span className="font-label text-[var(--theme-text-muted)] tabular-nums">05</span>
                <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                  {maintenance.overviewTitle}
                </h3>
              </div>
              <p className="text-sm text-[var(--theme-text-secondary)] mt-0.5 leading-[1.55]">
                {maintenance.overviewDescription}
              </p>
            </div>
          </div>

          <div className="hidden md:block w-40 shrink-0">
            <ServiceIllustration service="maintenance" size="compact" />
          </div>
          <a
            href={sitePath(maintenance.route)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(maintenance.route);
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-background)] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] whitespace-nowrap self-start md:self-center transition-colors"
          >
            <span>{maintenance.overviewCta}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Choose by business goal / industry needs */}
        <div className="mt-10 pt-8 border-t border-[var(--theme-border)] space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-label uppercase text-[var(--theme-text-secondary)]">
              CHOOSE BY BUSINESS GOAL
            </p>
            <p className="text-sm text-[var(--theme-text-secondary)]">
              Find the right starting point for what your customers need to do.
            </p>
          </div>

          <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                sector: 'Beauty & personal care',
                goal: 'Help customers compare services, see prices, and book with a stylist or practitioner.',
                cta: 'Online booking',
                href: '/services/online-booking/',
              },
              {
                sector: 'Health & wellness',
                goal: 'Help visitors understand a service, choose a practitioner, and find an appointment.',
                cta: 'Online booking',
                href: '/services/online-booking/',
              },
              {
                sector: 'Retail & e-commerce',
                goal: 'Help shoppers find products and complete a purchase, including on mobile.',
                cta: 'E-commerce',
                href: '/services/e-commerce/',
              },
              {
                sector: 'Local service businesses',
                goal: 'Help customers check services and coverage, review past work, and request a quote.',
                cta: 'Website design & redesign',
                href: '/services/web-design/',
              },
            ].map((item) => (
              <a
                key={item.sector}
                href={sitePath(item.href)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="group bg-[var(--theme-surface)] hover:bg-[var(--theme-surface-alt)] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-[var(--theme-text)]">
                    {item.sector}
                  </h3>
                  <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                    {item.goal}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label uppercase text-[var(--theme-accent-text)] group-hover:text-[var(--theme-text)] transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
