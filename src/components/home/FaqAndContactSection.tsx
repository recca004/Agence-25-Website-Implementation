import { ArrowUpRight, Calendar, FileCheck2, MessageSquare } from 'lucide-react';
import { getHomeFaq } from '../../data/faq';
import { useI18n } from '../../i18n/I18nContext';
import { Accordion } from '../Accordion';

interface FaqAndContactSectionProps {
  onNavigate: (path: string) => void;
}

const STEP_ICONS = [MessageSquare, Calendar, FileCheck2];

export function FaqAndContactSection({ onNavigate }: FaqAndContactSectionProps) {
  const { locale, t, url } = useI18n();
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="section relative bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] overflow-hidden transition-colors duration-200"
    >
      <div className="container-standard relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left: FAQ (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.home.faq.eyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>
              <h2
                id="home-faq-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">{t.home.faq.titleA}</span>
                <span className="text-[var(--theme-accent)]">{t.home.faq.titleB}</span>
              </h2>
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                {t.home.faq.intro}
              </p>
            </div>

            <Accordion items={getHomeFaq(locale)} defaultOpenId="cost" />
          </div>

          {/* Right: Contact Panel (5 cols) */}
          <div
            id="contact"
            className="lg:col-span-5 rounded-none bg-[var(--theme-surface)] text-[var(--theme-text)] p-7 sm:p-10 border border-[var(--theme-border)] space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.home.faq.contactEyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.05]">
                <span className="block text-[var(--theme-text)]">{t.home.faq.contactTitleA}</span>
                <span className="block text-[var(--theme-accent)]">{t.home.faq.contactTitleB}</span>
              </h2>

              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                {t.home.faq.contactIntro}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[var(--theme-border)]">
              {t.home.faq.steps.map((step, stepIdx) => {
                const Icon = STEP_ICONS[stepIdx];
                return (
                  <div key={step.title} className="flex items-start gap-3.5 pt-2">
                    <span className="w-10 h-10 rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] inline-flex items-center justify-center shrink-0 text-[var(--theme-accent-text)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--theme-text)]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[var(--theme-text-secondary)] leading-snug mt-0.5">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={url('/start-a-project/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start-a-project/');
                }}
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-base font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer"
              >
                <span>{t.home.faq.startProject}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <p className="text-xs text-[var(--theme-text-secondary)] text-center leading-relaxed">
                {t.home.faq.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
