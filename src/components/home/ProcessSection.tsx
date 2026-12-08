import { ArrowUpRight } from 'lucide-react';
import { HOME_PROCESS_STEPS } from '../../data/process';
import { BlueRibbonBackdrop } from '../BlueRibbonBackdrop';

interface ProcessSectionProps {
  onNavigate: (path: string) => void;
}

function ProcessIllustration({ index }: { index: number }) {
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
          fillOpacity="0.28"
          stroke="#0693E3"
          strokeOpacity="0.6"
        />
        <ellipse
          cx="94"
          cy="44"
          rx="62"
          ry="18"
          transform="rotate(-8 94 44)"
          fill="#FFFFFF"
          fillOpacity="0.7"
          stroke="#25A4F0"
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
          fillOpacity="0.22"
          stroke="#0693E3"
          strokeOpacity="0.45"
        />
        <rect
          x="52"
          y="34"
          width="74"
          height="68"
          rx="10"
          fill="#0693E3"
          fillOpacity="0.26"
          stroke="#25A4F0"
        />
        <rect
          x="88"
          y="18"
          width="76"
          height="84"
          rx="12"
          fill="#0693E3"
          fillOpacity="0.34"
          stroke="#006DAA"
          strokeOpacity="0.65"
        />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
        <path
          d="M54 34 L30 56 L54 78"
          stroke="#0693E3"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.55"
        />
        <path
          d="M126 34 L150 56 L126 78"
          stroke="#0693E3"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.55"
        />
        <path
          d="M98 22 L82 90"
          stroke="#0693E3"
          strokeWidth="10"
          strokeLinecap="round"
          strokeOpacity="0.72"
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
          fillOpacity="0.26"
          stroke="#0693E3"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M148 22 L82 68" stroke="#006DAA" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 110" fill="none" className="w-full h-24 mt-auto" aria-hidden="true">
      <rect x="26" y="72" width="22" height="32" rx="4" fill="#0693E3" fillOpacity="0.25" stroke="#0693E3" />
      <rect x="60" y="54" width="22" height="50" rx="4" fill="#0693E3" fillOpacity="0.34" stroke="#0693E3" />
      <rect x="94" y="36" width="22" height="68" rx="4" fill="#0693E3" fillOpacity="0.45" stroke="#0693E3" />
      <rect x="128" y="18" width="22" height="86" rx="4" fill="#0693E3" fillOpacity="0.6" stroke="#006DAA" />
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
      className="relative bg-[#FAFAF8] text-[#0B1220] py-20 sm:py-28 overflow-hidden"
    >
      <BlueRibbonBackdrop
        variant="right-sweep"
        theme="light"
        className="absolute -right-24 -bottom-24 w-[620px] opacity-60"
      />

      <div className="container-agence relative z-10">
        {/* Top Split Header matching 04-process.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                04 / PROCESS
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>
            <h2
              id="home-process-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[#0B1220]">A clear process</span>
              <span className="block text-[#0693E3]">from idea to impact.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#D9E5EF] space-y-5">
            <p className="text-[#334155] text-base sm:text-lg leading-relaxed max-w-md">
              A structured and collaborative approach that turns your goals into a high-performing
              digital solution.
            </p>
            <a
              href="/about/#working-together"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about/#working-together');
              }}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#0B1220] hover:bg-[#0693E3] text-white text-sm font-semibold transition-colors"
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
              stroke="#0693E3"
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
              <circle key={idx} cx={dot.cx} cy={dot.cy} r="5.5" fill="#0693E3" />
            ))}
          </svg>
        </div>

        {/* 5 Staggered Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch">
          {HOME_PROCESS_STEPS.map((item, idx) => (
            <article
              key={item.step}
              className={`rounded-[20px] bg-gradient-to-b from-[#EDF6FD] to-[#F7FBFF] border border-[#D9E5EF] p-6 flex flex-col min-h-[290px] ${
                STEP_OFFSETS[idx] || ''
              }`}
            >
              <span className="font-label text-xs text-[#334155] tabular-nums mb-2">
                {item.step}
              </span>
              <h3 className="text-xl font-bold text-[#0B1220] mb-2.5">{item.title}</h3>
              <p className="text-sm text-[#334155] leading-relaxed mb-4">
                {item.description}
              </p>
              <ProcessIllustration index={idx} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
