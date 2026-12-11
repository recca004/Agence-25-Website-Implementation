import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface NotFoundPageProps {
  requestedPath: string;
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ requestedPath, onNavigate }: NotFoundPageProps) {
  const { t, url } = useI18n();
  const quickLinks = [
    { label: t.chrome.nav.home, href: '/' },
    { label: t.chrome.nav.work, href: '/work/' },
    { label: t.chrome.nav.services, href: '/services/' },
    { label: t.chrome.nav.process, href: '/process/' },
    { label: t.chrome.nav.about, href: '/about/' },
    { label: t.chrome.nav.contact, href: '/contact/' },
  ];

  return (
    <main
      id="main-content"
      className="flex-1 bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] flex items-center transition-colors duration-200"
    >
      <section aria-labelledby="not-found-heading" className="section section-compact">
        <div className="container-site">
          <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-3">
            <p className="font-label uppercase text-[var(--theme-accent-text)] tabular-nums">
              {t.pages.notFound.eyebrow}
            </p>
            <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
          </div>

          <h1
            id="not-found-heading"
            className="font-extrabold tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: 'var(--h1-size)' }}
          >
            {t.pages.notFound.title}
          </h1>

          <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
            {t.pages.notFound.bodyLead}<span className="font-label text-[var(--theme-text)]" suppressHydrationWarning>{requestedPath}</span>.
            {' '}{t.pages.notFound.bodyTrail}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={url('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.pages.notFound.backHome}</span>
            </a>
          </div>

          <div className="pt-8 border-t border-[var(--theme-border)]">
            <p className="font-label uppercase text-[var(--theme-text-muted)] mb-4">
              {t.pages.notFound.availablePages}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={url(link.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className="flex items-center justify-between min-h-[44px] px-4 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-sm font-medium text-[var(--theme-text)] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight
                    className="w-4 h-4 text-[var(--theme-accent-text)]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}
