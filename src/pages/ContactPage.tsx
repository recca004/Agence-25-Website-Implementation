import { ArrowUpRight, Globe, MapPin } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { useI18n } from '../i18n/I18nContext';

interface ContactPageProps {
  onNavigate?: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { t, url } = useI18n();
  const handleStartProjectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/start-a-project/');
  };

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      <section
        aria-labelledby="contact-page-heading"
        className="section section-showcase bg-[var(--theme-background)]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="order-1 lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.pages.contact.eyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h1
                id="contact-page-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                <span className="block text-[var(--theme-text)]">{t.pages.contact.titleA}</span>
                <span className="block text-[var(--theme-accent)]">{t.pages.contact.titleB}</span>
              </h1>

              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                {t.pages.contact.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-label uppercase text-[var(--theme-text)]">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                <MapPin
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pages.shared.locationBadge}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                <Globe
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pages.shared.languagesBadge}</span>
              </span>
            </div>
          </div>

          <div className="order-2 lg:col-span-7 lg:row-span-2">
            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 sm:p-10">
              <ContactForm onNavigate={onNavigate} headingLevel={2} />
            </div>
          </div>

          <div className="order-3 lg:col-span-5 bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 space-y-3">
            <h2 className="text-base font-extrabold text-[var(--theme-text)]">
              {t.pages.contact.projectTitle}
            </h2>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
              {t.pages.contact.projectBody}
            </p>
            <a
              href={url('/start-a-project/')}
              onClick={handleStartProjectClick}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>{t.pages.shared.startProject}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
