import { ArrowUpRight } from 'lucide-react';
import { HOME_PROCESS_STEPS } from '../../data/process';
import { sitePath } from '../../utils/navigation';
import { BlueRibbonBackdrop } from '../BlueRibbonBackdrop';
import { useTheme } from '../../context/ThemeContext';

interface ProcessSectionProps {
  onNavigate: (path: string) => void;
}

function ProcessIllustration({ index }: { index: number }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const strokeAccent = isLight ? '#006DAA' : '#56C4FF';
  const strokeBright = isLight ? '#0693E3' : '#25A4F0';

  if (index === 0) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
        <ellipse
          cx="90"
          cy="74"
          rx="62"
          ry="18"
          transform="rotate(-8 90 74)"
          fill="#0693E3"
          fillOpacity={isLight ? '0.24' : '0.28'}
          stroke={strokeBright}
          strokeOpacity="0.65"
        />
        <ellipse
          cx="94"
          cy="44"
          rx="62"
          ry="18"
          transform="rotate(-8 94 44)"
          fill={isLight ? '#FFFFFF' : '#0A1428'}
          fillOpacity="0.85"
          stroke={strokeAccent}
        />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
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
      <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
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
      <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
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
    <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
      <rect x="26" y="72" width="22" height="32" rx="4" fill="#0693E3" fillOpacity="0.25" stroke={strokeBright} />
      <rect x="60" y="54" width="22" height="50" rx="4" fill="#0693E3" fillOpacity="0.34" stroke={strokeBright} />
      <rect x="94" y="36" width="22" height="68" rx="4" fill="#0693E3" fillOpacity="0.45" stroke={strokeBright} />
      <rect x="128" y="18" width="22" height="86" rx="4" fill="#0693E3" fillOpacity="0.6" stroke={strokeAccent} />
    </svg>
  );
}

const STEP_OFFSETS = [
  'lg:mt-20',
  'lg:mt-15',
  'lg:mt-10',
  'lg:mt-5',
  'lg:mt-0',
];

export function ProcessSection({ onNavigate }: ProcessSectionProps) {
  return (
    <section
      id="process"
      aria-labelledby="home-process-heading"
      className="section scroll-mt-[72px] relative bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] overflow-hidden transition-colors duration-200"
    >
      <BlueRibbonBackdrop
        variant="right-sweep"
        className="absolute -right-24 -bottom-24 w-[620px] opacity-55"
      />

      <div className="container-standard relative z-10">
        <div className="split-head">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                04 / PROCESS
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>
            <h2
              id="home-process-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">A clear process</span>
              <span className="block text-[var(--theme-accent)]">from idea to impact.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-5">
            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              A structured and collaborative approach that turns your goals into a high-performing
              digital solution.
            </p>
            <a
              href={sitePath('/process/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/process/');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>Our process</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Rising Dashed Curved Connector (Desktop) */}
        <div className="hidden lg:block relative h-12 -mb-4" aria-hidden="true">
          <svg viewBox="0 0 1200 70" fill="none" className="w-full h-full">
            <path
              d="M95,58 C240,28 320,38 420,42 C560,46 660,12 820,26 C960,36 1050,14 1110,10"
              stroke="var(--theme-accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {[
              { cx: 95, cy: 58 },
              { cx: 345, cy: 36 },
              { cx: 600, cy: 28 },
              { cx: 855, cy: 24 },
              { cx: 1110, cy: 10 },
            ].map((dot, idx) => (
              <circle key={idx} cx={dot.cx} cy={dot.cy} r="5.5" fill="var(--theme-accent)" />
            ))}
          </svg>
        </div>

        {/* 5 Staggered Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch">
          {HOME_PROCESS_STEPS.map((item, idx) => (
            <article
              key={item.step}
              className={`rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] p-6 flex flex-col min-h-[290px] ${
                STEP_OFFSETS[idx] || ''
              }`}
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
                    Your input
                  </span>
                  <p className="text-xs text-[var(--theme-accent-text)] font-medium leading-[1.5]">
                    {item.clientInput}
                  </p>
                </div>
              )}
              <ProcessIllustration index={idx} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
