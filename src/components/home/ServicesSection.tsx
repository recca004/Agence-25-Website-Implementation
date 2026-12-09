import { ArrowRight, ArrowUpRight, Calendar, Code2, ShieldCheck, ShoppingCart, Sparkles } from 'lucide-react';
import { HOME_SERVICES_ORDER, SERVICES, ServiceId } from '../../data/services';
import { sitePath } from '../../utils/navigation';
import { useTheme } from '../../context/ThemeContext';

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

function ServiceCardArtwork({ id }: { id: ServiceId }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const strokeAccent = isLight ? '#006DAA' : '#7AD4FF';
  const strokeMid = isLight ? '#0693E3' : '#56C4FF';

  if (id === 'web-design') {
    return (
      <svg viewBox="0 0 280 140" fill="none" className="w-full h-32 mt-auto" aria-hidden="true">
        <defs>
          <linearGradient id={`svc-web-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeMid} stopOpacity={isLight ? '0.45' : '0.8'} />
            <stop offset="100%" stopColor="#006DAA" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M-10,145 C15,45 120,15 215,65 C255,88 275,115 290,145"
          stroke={`url(#svc-web-${theme})`}
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M5,145 C30,58 125,28 212,72"
          stroke={strokeAccent}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  if (id === 'e-commerce') {
    return (
      <svg viewBox="0 0 280 140" fill="none" className="w-full h-32 mt-auto" aria-hidden="true">
        <rect
          x="18"
          y="78"
          width="90"
          height="70"
          rx="10"
          fill="#0693E3"
          fillOpacity={isLight ? '0.1' : '0.18'}
          stroke={strokeMid}
          strokeOpacity="0.45"
        />
        <rect
          x="65"
          y="54"
          width="102"
          height="92"
          rx="12"
          fill="#0693E3"
          fillOpacity={isLight ? '0.14' : '0.22'}
          stroke={strokeMid}
          strokeOpacity="0.6"
        />
        <rect
          x="118"
          y="28"
          width="132"
          height="118"
          rx="14"
          fill="#0693E3"
          fillOpacity={isLight ? '0.18' : '0.28'}
          stroke={strokeAccent}
          strokeOpacity="0.75"
        />
      </svg>
    );
  }
  if (id === 'online-booking') {
    return (
      <svg viewBox="0 0 280 140" fill="none" className="w-full h-32 mt-auto" aria-hidden="true">
        <rect
          x="32"
          y="26"
          width="216"
          height="120"
          rx="16"
          transform="rotate(-4 140 86)"
          fill="#0693E3"
          fillOpacity={isLight ? '0.12' : '0.22'}
          stroke={strokeMid}
          strokeOpacity="0.6"
        />
        <rect
          x="148"
          y="62"
          width="54"
          height="50"
          rx="10"
          fill="#006DAA"
          fillOpacity={isLight ? '0.88' : '0.78'}
          stroke={strokeAccent}
        />
        <path
          d="M164 87 L172 95 L188 78"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-32 mt-auto" aria-hidden="true">
      <ellipse
        cx="138"
        cy="102"
        rx="88"
        ry="24"
        transform="rotate(-10 138 102)"
        fill="#0693E3"
        fillOpacity={isLight ? '0.12' : '0.22'}
        stroke={strokeMid}
        strokeOpacity="0.65"
      />
      <ellipse
        cx="144"
        cy="66"
        rx="88"
        ry="24"
        transform="rotate(-10 144 66)"
        fill="#0693E3"
        fillOpacity={isLight ? '0.2' : '0.34'}
        stroke={strokeAccent}
        strokeOpacity="0.85"
      />
    </svg>
  );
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
                <ServiceCardArtwork id={svc.id} />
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
