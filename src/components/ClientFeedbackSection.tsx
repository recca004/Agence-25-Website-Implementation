import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export interface ApprovedTestimonial {
  quote: string;
  authorOrOrganisation: string;
  projectTitle: string;
  projectSubtitle: string;
  projectImage: string;
  projectImageAlt: string;
  projectRoute: string;
}

interface ClientFeedbackSectionProps {
  testimonials: ApprovedTestimonial[];
  onNavigate: (path: string) => void;
  sectionNumber?: string;
}

export function ClientFeedbackSection({
  testimonials,
  onNavigate,
  sectionNumber = '05',
}: ClientFeedbackSectionProps) {
  const { t, url } = useI18n();
  if (testimonials.length === 0) {
    return null;
  }

  const item = testimonials[0];

  return (
    <section
      id="client-feedback"
      aria-labelledby="about-client-view-heading"
      className="section bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)]"
    >
      <div className="container-standard">
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="flex items-center gap-3">
            <p className="font-label uppercase text-[var(--theme-text-secondary)]">
              {sectionNumber} / {t.home.feedback.eyebrow}
            </p>
            <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
          </div>
          <h2
            id="about-client-view-heading"
            className="font-extrabold tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: 'var(--h2-size)' }}
          >
            <span className="text-[var(--theme-text)]">{t.home.feedback.titleA}</span>
            <span className="text-[var(--theme-accent)]">{t.home.feedback.titleB}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)]">
              <img
                src={url(item.projectImage)}
                alt={item.projectImageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[var(--theme-border)]">
              <div>
                <div className="text-sm font-extrabold text-[var(--theme-text)]">
                  {item.projectTitle}
                </div>
                <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-0.5">
                  {item.projectSubtitle}
                </div>
              </div>
              <a
                href={url(item.projectRoute)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.projectRoute);
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-[var(--theme-accent-text)] hover:bg-[var(--theme-surface-alt)] text-xs font-semibold transition-colors"
              >
                <span>{t.home.feedback.viewProject}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] p-8 sm:p-10 space-y-5">
            <blockquote className="text-lg sm:text-xl font-medium text-[var(--theme-text)] leading-[1.55]">
              {item.quote}
            </blockquote>
            <p className="font-label uppercase text-[var(--theme-accent-text)] pt-4 border-t border-[var(--theme-border)]">
              {item.authorOrOrganisation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
