import { ArrowRight, ArrowUpRight, Check, Layers, Target, Zap } from 'lucide-react';
import { sitePath } from '../../utils/navigation';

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
      className="section relative bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] transition-colors duration-200"
    >
      <div className="container-standard">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                05 / ABOUT US
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h2
              id="home-about-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">Your digital partner</span>
              <span className="block text-[var(--theme-accent)]">for ambitious projects.</span>
            </h2>

            <div className="space-y-4 text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-2xl">
              <p>
                Agence 25 is an independent digital agency based in Zürich. We help businesses
                design, build and grow modern websites, online booking systems, e-commerce stores
                and AI automations that deliver real results.
              </p>
              <p>
                Founded in 2024, Agence 25 brings together design, technology and business
                understanding. We work closely with our clients, from the first conversation to
                long-term support.
              </p>
            </div>

            {/* 3 Values separated by 1px rules */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[var(--theme-border)]">
              {VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="sm:pr-4 sm:border-r sm:last:border-r-0 border-[var(--theme-border)] space-y-2"
                  >
                    <Icon className="w-5 h-5 text-[var(--theme-accent-text)]" aria-hidden="true" />
                    <h3 className="text-sm font-extrabold text-[var(--theme-text)]">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Work with us</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={sitePath('/about/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
              >
                <span>Meet Mario, founder of Agence 25</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Editorial Founder Panel (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] p-7 sm:p-9 text-[var(--theme-text)] space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--theme-border)]">
                <div>
                  <div className="text-2xl font-extrabold">Mario</div>
                  <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                    Founder &amp; Director
                  </div>
                </div>
                <span className="font-label uppercase text-[var(--theme-accent-text)]">
                  Zürich · Est. 2024
                </span>
              </div>

              <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                You work directly with the person planning, designing, and building your website—in
                German, French, or English.
              </p>

              <ul className="space-y-3 text-sm text-[var(--theme-text-secondary)] pt-2 border-t border-[var(--theme-border)]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0" aria-hidden="true" />
                  <span>Web Design &amp; Development</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0" aria-hidden="true" />
                  <span>Digital Automation &amp; AI</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0" aria-hidden="true" />
                  <span>Business Growth</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Experience Indicators Row */}
        <div className="mt-14 pt-8 border-t border-[var(--theme-border)] grid grid-cols-2 md:grid-cols-4 gap-6">
          {METRICS.map((m) => (
            <div key={m.label}>
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--theme-text)] tabular-nums">
                {m.value}
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
