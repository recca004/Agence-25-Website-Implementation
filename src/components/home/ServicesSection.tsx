import { sitePath } from '../../utils/sitePath';
import { ArrowRight, ArrowUpRight, Calendar, Code2, ShieldCheck, ShoppingCart, Sparkles } from 'lucide-react';
import { HOME_SERVICES_ORDER, SERVICES, ServiceId } from '../../data/services';

interface ServicesSectionProps {
  onNavigate: (path: string) => void;
}

function ServiceIcon({ id }: { id: ServiceId }) {
  const cls = 'w-6 h-6 text-[#D1D5DB]';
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
  if (id === 'web-design') {
    return (
      <svg viewBox="0 0 280 140" fill="none" className="w-full h-32 mt-auto" aria-hidden="true">
        <defs>
          <linearGradient id="svc-web" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#56C4FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#006DAA" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M-10,145 C15,45 120,15 215,65 C255,88 275,115 290,145"
          stroke="url(#svc-web)"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M5,145 C30,58 125,28 212,72"
          stroke="#7AD4FF"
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
          fillOpacity="0.18"
          stroke="#25A4F0"
          strokeOpacity="0.4"
        />
        <rect
          x="65"
          y="54"
          width="102"
          height="92"
          rx="12"
          fill="#0693E3"
          fillOpacity="0.22"
          stroke="#56C4FF"
          strokeOpacity="0.55"
        />
        <rect
          x="118"
          y="28"
          width="132"
          height="118"
          rx="14"
          fill="#0693E3"
          fillOpacity="0.28"
          stroke="#7AD4FF"
          strokeOpacity="0.7"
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
          fillOpacity="0.22"
          stroke="#56C4FF"
          strokeOpacity="0.6"
        />
        <rect
          x="148"
          y="62"
          width="54"
          height="50"
          rx="10"
          fill="#0693E3"
          fillOpacity="0.75"
          stroke="#9DE0FF"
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
        fillOpacity="0.22"
        stroke="#56C4FF"
        strokeOpacity="0.65"
      />
      <ellipse
        cx="144"
        cy="66"
        rx="88"
        ry="24"
        transform="rotate(-10 144 66)"
        fill="#0693E3"
        fillOpacity="0.34"
        stroke="#9DE0FF"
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
      className="relative bg-[#050B17] text-white py-20 sm:py-28 border-t border-[#1E2E4A] overflow-hidden"
    >
      <div className="container-agence relative z-10">
        {/* Top split header matching 03-services.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#D1D5DB]">
                03 / SERVICES
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>
            <h2
              id="home-services-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-white">From strategy to</span>
              <span className="block text-[#25A4F0]">launch and beyond.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#1E2E4A] space-y-5">
            <p className="text-[#D1D5DB] text-base leading-[1.55] max-w-md">
              We design, build and grow digital solutions that create real business impact.
            </p>
            <a
              href={sitePath('/services/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services/');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-none bg-white hover:bg-[#E8F5FD] text-[#0B1220] text-sm font-semibold transition-colors"
            >
              <span>Our services</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4 Equal Cards across desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {mainServices.map((svc) => (
            <article
              key={svc.id}
              className="group rounded-none bg-[#0A1428] border border-[#1E2E4A] hover:border-[#25A4F0] pt-6 px-6 pb-0 flex flex-col min-h-[340px] overflow-hidden transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1E2E4A]">
                <ServiceIcon id={svc.id} />
                <span className="font-label text-[#9CA3AF] tabular-nums">
                  {svc.number}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white mb-3">{svc.homeTitle}</h3>
              <p className="text-sm text-[#D1D5DB] leading-[1.55] mb-4">
                {svc.homeDescription}
              </p>

              <a
                href={sitePath(svc.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(svc.route);
                }}
                className="inline-flex items-center gap-1.5 min-h-[36px] font-label uppercase text-[#56C4FF] hover:text-white mb-3 transition-colors self-start"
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

        {/* Proposed full-width 05 Website Maintenance row beneath */}
        <div className="mt-5 lg:mt-6 rounded-none bg-[#0A1428] border border-[#1E2E4A] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <span className="w-11 h-11 rounded-none bg-[#0693E3]/15 border border-[#0693E3]/40 inline-flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#25A4F0]" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-3">
                <span className="font-label text-[#9CA3AF] tabular-nums">
                  {maintenance.number}
                </span>
                <h3 className="text-lg font-extrabold text-white">{maintenance.homeTitle}</h3>
              </div>
              <p className="text-sm text-[#D1D5DB] mt-0.5 leading-[1.55]">
                {maintenance.homeDescription}
              </p>
            </div>
          </div>

          <a
            href={sitePath(maintenance.route)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(maintenance.route);
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-none border border-[#1E2E4A] hover:border-[#25A4F0] text-sm font-semibold text-white hover:text-[#25A4F0] whitespace-nowrap self-start md:self-center transition-colors"
          >
            <span>Explore website care</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
