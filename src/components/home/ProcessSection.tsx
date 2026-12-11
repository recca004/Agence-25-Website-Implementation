import { ArrowUpRight } from 'lucide-react';
import { getHomeProcessSteps } from '../../data/process';
import { useI18n } from '../../i18n/I18nContext';
import { ProcessConnector } from '../artwork/ProcessConnector';
import { ParticleFieldBackdrop } from '../artwork/ParticleFieldBackdrop';

interface ProcessSectionProps {
  onNavigate: (path: string) => void;
}

// Theme-responsive through shared CSS tokens so prerendered markup matches both themes.
function ProcessIllustration({ index }: { index: number }) {
  const strokeAccent = 'var(--theme-accent-text)';
  const strokeBright = 'var(--theme-accent)';

  if (index === 0) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="process-card-artwork w-full h-24 mt-auto" aria-hidden="true">
        <ellipse
          cx="90"
          cy="74"
          rx="62"
          ry="18"
          transform="rotate(-8 90 74)"
          fill="#0693E3"
          fillOpacity="var(--theme-process-ellipse-opacity)"
          stroke={strokeBright}
          strokeOpacity="0.65"
        />
        <ellipse
          cx="94"
          cy="44"
          rx="62"
          ry="18"
          transform="rotate(-8 94 44)"
          fill="var(--theme-surface)"
          fillOpacity="0.85"
          stroke={strokeAccent}
        />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="process-card-artwork w-full h-24 mt-auto" aria-hidden="true">
        <rect
          x="18"
          y="50"
          width="68"
          height="52"
          rx="8"
          fill="#0693E3"
          fillOpacity="0.2"
          stroke={strokeBright}
          strokeOpacity="0.5"
        />
        <rect
          x="52"
          y="34"
          width="74"
          height="68"
          rx="10"
          fill="#0693E3"
          fillOpacity="0.26"
          stroke={strokeBright}
        />
        <rect
          x="88"
          y="18"
          width="76"
          height="84"
          rx="12"
          fill="#0693E3"
          fillOpacity="0.34"
          stroke={strokeAccent}
          strokeOpacity="0.75"
        />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="process-card-artwork w-full h-24 mt-auto" aria-hidden="true">
        <path
          d="M54 34 L30 56 L54 78"
          stroke={strokeBright}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.6"
        />
        <path
          d="M126 34 L150 56 L126 78"
          stroke={strokeBright}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.6"
        />
        <path
          d="M98 22 L82 90"
          stroke={strokeAccent}
          strokeWidth="10"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="process-card-artwork w-full h-24 mt-auto" aria-hidden="true">
        <path
          d="M28 54 L148 22 L114 92 L82 68 Z"
          fill="#0693E3"
          fillOpacity="0.24"
          stroke={strokeBright}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M148 22 L82 68" stroke={strokeAccent} strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 110" fill="none" className="process-card-artwork w-full h-24 mt-auto" aria-hidden="true">
      <rect x="26" y="72" width="22" height="32" rx="4" fill="#0693E3" fillOpacity="0.25" stroke={strokeBright} />
      <rect x="60" y="54" width="22" height="50" rx="4" fill="#0693E3" fillOpacity="0.34" stroke={strokeBright} />
      <rect x="94" y="36" width="22" height="68" rx="4" fill="#0693E3" fillOpacity="0.45" stroke={strokeBright} />
      <rect x="128" y="18" width="22" height="86" rx="4" fill="#0693E3" fillOpacity="0.6" stroke={strokeAccent} />
    </svg>
  );
}

const STEP_OFFSETS = [
  'xl:mt-12',
  'xl:mt-9',
  'xl:mt-6',
  'xl:mt-3',
  '',
];

export function ProcessSection({ onNavigate }: ProcessSectionProps) {
  const { locale, t, url } = useI18n();
  const steps = getHomeProcessSteps(locale);
  return (
    <section
      id="process"
      aria-labelledby="home-process-heading"
      className="section section-showcase scroll-mt-[var(--header-height)] relative bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] overflow-hidden transition-colors duration-200"
    >
      <ParticleFieldBackdrop
        variant="orbital"
        density={0.45}
        intensity={0.42}
        seed={41}
        className="hidden lg:block absolute right-0 bottom-0 w-[420px] h-[260px]"
      />

      <div className="container-standard relative z-10">
        <div className="split-head">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {t.home.process.eyebrow}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>
            <h2
              id="home-process-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">{t.home.process.titleA}</span>
              <span className="block text-[var(--theme-accent)]">{t.home.process.titleB}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-5">
            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              {t.home.process.intro}
            </p>
            <a
              href={url('/process/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/process/');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>{t.home.process.cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Responsive measured process connector */}
        <ProcessConnector className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 lg:gap-5 items-stretch pt-8 xl:pt-14">
          {steps.map((item, idx) => (
            <article
              key={item.step}
              data-process-step
              className={`rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] p-6 ml-8 md:ml-0 flex flex-col min-h-[290px] ${
                idx === 4 ? 'process-final-card md:col-span-2 xl:col-span-1 ' : ''
              }${STEP_OFFSETS[idx] || ''}`}
            >
              <span className="font-label text-[var(--theme-accent-text)] tabular-nums pb-2 mb-3 border-b border-[var(--theme-border)]">
                {item.step}
              </span>
              <h3 className="text-xl font-extrabold text-[var(--theme-text)] mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55] mb-4">
                {item.description}
              </p>
              {item.clientInput && (
                <div className="pt-3 mb-4 border-t border-[var(--theme-border)]">
                  <span className="font-label uppercase text-[var(--theme-text-muted)] block mb-1">
                    {t.home.process.yourInput}
                  </span>
                  <p className="text-xs text-[var(--theme-accent-text)] font-medium leading-[1.5]">
                    {item.clientInput}
                  </p>
                </div>
              )}
              <ProcessIllustration index={idx} />
            </article>
          ))}
        </ProcessConnector>
      </div>
    </section>
  );
}
