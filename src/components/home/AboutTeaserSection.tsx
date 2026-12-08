import { ArrowRight, ArrowUpRight, Check, Layers, Target, User, Zap } from 'lucide-react';
import { BlueRibbonBackdrop } from '../BlueRibbonBackdrop';

interface AboutTeaserSectionProps {
  onNavigate: (path: string) => void;
  onOpenEnquiry: () => void;
}

const VALUES = [
  {
    icon: Target,
    title: 'Business-focused',
    description: 'Solutions that create measurable value.',
  },
  {
    icon: Layers,
    title: 'Hands-on expertise',
    description: 'Design, development and automation in-house.',
  },
  {
    icon: Zap,
    title: 'Long-term support',
    description: 'A reliable partner for your ongoing growth.',
  },
];

const METRICS = [
  { value: '100+', label: 'Websites delivered' },
  { value: '60+', label: 'Clients' },
  { value: '20+', label: 'Websites maintained' },
  { value: '5', label: 'Countries' },
];

export function AboutTeaserSection({
  onNavigate,
  onOpenEnquiry,
}: AboutTeaserSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="home-about-heading"
      className="relative bg-[#FAFAF8] text-[#0B1220] py-20 sm:py-28 border-t border-[#D9E5EF] overflow-hidden"
    >
      <div className="container-agence relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                05 / ABOUT US
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>

            <h2
              id="home-about-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[#0B1220]">Your digital partner</span>
              <span className="block text-[#0693E3]">for ambitious projects.</span>
            </h2>

            <div className="space-y-3 text-[#334155] text-base sm:text-lg leading-relaxed max-w-xl">
              <p>
                Agence 25 is an independent digital agency based in Zürich. We help businesses
                design, build and grow modern websites, online booking systems, e-commerce stores
                and AI automations that deliver real results.
              </p>
              <p className="text-[0.95rem]">
                Founded in 2024, Agence 25 brings together design, technology and business
                understanding. We work closely with our clients, from the first conversation to
                long-term support.
              </p>
            </div>

            {/* 3 Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="sm:pr-4 sm:border-r sm:last:border-r-0 border-[#D9E5EF] space-y-2"
                  >
                    <Icon className="w-6 h-6 text-[#0693E3]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#0B1220]">{val.title}</h3>
                    <p className="text-xs text-[#334155] leading-relaxed">{val.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Work with us</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="/about/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0B1220] hover:text-[#006DAA] transition-colors"
              >
                <span>Meet Mario, founder of Agence 25</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Founder Visual + Bio Panel (Genuine portrait placeholder — never fictional AI portrait) */}
          <div className="lg:col-span-6 relative">
            <BlueRibbonBackdrop
              variant="right-sweep"
              theme="light"
              className="absolute -inset-10 w-[115%] h-[115%] opacity-80"
            />

            <div className="relative rounded-[24px] overflow-hidden border border-[#D9E5EF] bg-gradient-to-br from-[#EDF6FD] via-[#E2F0FB] to-[#D6E9FA] aspect-[4/3] sm:aspect-[5/4] flex flex-col justify-between p-6 sm:p-8 shadow-sm">
              {/* Clearly labeled neutral placeholder for Mario's real photograph */}
              <div className="my-auto max-w-xs space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-white/85 border border-[#CBE6FA] inline-flex items-center justify-center text-[#006DAA]">
                  <User className="w-8 h-8" aria-hidden="true" />
                </div>
                <p className="font-label text-xs uppercase tracking-wider text-[#006DAA]">
                  Missing asset — Founder portrait
                </p>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Genuine photograph of Mario (Founder &amp; Director) will replace this neutral
                  placeholder prior to launch.
                </p>
              </div>

              {/* Dark Founder Panel overlay matching 05-about-teaser.png */}
              <div className="sm:absolute sm:top-6 sm:right-6 w-full sm:w-64 rounded-2xl bg-[#0B1526]/95 border border-white/12 p-5 text-white shadow-xl mt-4 sm:mt-0">
                <div className="text-lg font-bold">Mario</div>
                <div className="text-xs text-[#D1D5DB] mt-0.5 pb-3 border-b border-white/12">
                  Founder &amp; Director
                </div>
                <ul className="mt-3 space-y-2 text-xs text-[#E5E7EB]">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25A4F0] shrink-0" aria-hidden="true" />
                    <span>Web Design &amp; Development</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25A4F0] shrink-0" aria-hidden="true" />
                    <span>Digital Automation &amp; AI</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25A4F0] shrink-0" aria-hidden="true" />
                    <span>Business Growth</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Indicators Row */}
        <div className="mt-12 pt-8 border-t border-[#D9E5EF] grid grid-cols-2 md:grid-cols-4 gap-6">
          {METRICS.map((m) => (
            <div key={m.label}>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0B1220] tabular-nums">
                {m.value}
              </div>
              <div className="text-sm text-[#334155] mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
