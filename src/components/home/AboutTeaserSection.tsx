import { ArrowRight, ArrowUpRight, Check, Layers, Target, Zap } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

interface AboutTeaserSectionProps {
  onNavigate: (path: string) => void;
}

const VALUE_ICONS = [Target, Layers, Zap];

export function AboutTeaserSection({
  onNavigate,
}: AboutTeaserSectionProps) {
  const { t, url } = useI18n();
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
                {t.home.about.eyebrow}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h2
              id="home-about-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">{t.home.about.titleA}</span>
              <span className="block text-[var(--theme-accent)]">{t.home.about.titleB}</span>
            </h2>

            <div className="space-y-4 text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-2xl">
              <p>
                {t.home.about.bodyA}
              </p>
              <p>
                {t.home.about.bodyB}
              </p>
            </div>

            {/* 3 Values separated by 1px rules */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[var(--theme-border)]">
              {t.home.about.values.map((val, valIdx) => {
                const Icon = VALUE_ICONS[valIdx];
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
              <a
                href={url('/start-a-project/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start-a-project/');
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{t.home.about.startProject}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={url('/about/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] transition-colors"
              >
                <span>{t.home.about.meetMario}</span>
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
                    {t.home.about.founderRole}
                  </div>
                </div>
                <span className="font-label uppercase text-[var(--theme-accent-text)]">
                  {t.home.about.founderMeta}
                </span>
              </div>

              <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.home.about.founderNote}
              </p>

              <ul className="space-y-3 text-sm text-[var(--theme-text-secondary)] pt-2 border-t border-[var(--theme-border)]">
                {t.home.about.founderSkills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0" aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
