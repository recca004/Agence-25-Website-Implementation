import { BrandWordmark } from './BrandWordmark';
import { SERVICES } from '../data/services';
import { AppRoute, getCanonicalPath, sitePath } from '../utils/navigation';

interface SiteFooterProps {
  currentRoute: AppRoute;
  onNavigate: (path: string) => void;
}

export function SiteFooter({ currentRoute, onNavigate }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const currentEnglishPath =
    currentRoute.name === 'not-found' ? '/' : getCanonicalPath(currentRoute);

  const footerLinks = [
    { label: 'Work', href: '/work/' },
    { label: 'Services', href: '/services/' },
    { label: 'Process', href: '/process/' },
    { label: 'About', href: '/about/' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact', href: '/contact/' },
  ];

  return (
    <footer className="bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] transition-colors duration-200">
      <div className="container-site py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-[var(--theme-border)]">
          <div className="lg:col-span-4 space-y-3">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center min-h-[44px] text-[1.6rem] leading-none"
            >
              <BrandWordmark />
            </a>
            <p className="text-[var(--theme-text-secondary)] text-base max-w-sm leading-relaxed">
              Web design, e-commerce, online booking and AI automation.
            </p>
            <p className="font-label uppercase text-[var(--theme-text-muted)]">
              Zürich, Switzerland
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-label uppercase text-[var(--theme-text-muted)] mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={sitePath(link.href)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-sm text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-label uppercase text-[var(--theme-text-muted)] mb-4">
              Services
            </p>
            <ul className="space-y-2">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={sitePath(svc.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.route);
                    }}
                    className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-sm text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
                  >
                    {svc.overviewTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col items-start justify-between gap-6">
            <div>
              <p className="font-label uppercase text-[var(--theme-text-muted)] mb-3">
                Enquiries
              </p>
              <a
                href={sitePath('/start-a-project/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start-a-project/');
                }}
                className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                Start a project ↗
              </a>
            </div>

            <div>
              <p className="font-label uppercase text-[var(--theme-text-muted)] mb-2">
                Languages
              </p>
              <div className="flex flex-col items-start gap-1">
                <a
                  href={sitePath(currentEnglishPath)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(currentEnglishPath);
                  }}
                  aria-current="page"
                  className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-sm font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
                >
                  English (EN)
                </a>
                <p className="text-xs text-[var(--theme-text-secondary)] leading-snug">
                  French and German versions coming soon.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--theme-text-muted)]">
          <p className="font-label tabular-nums">© {year} Agence 25.</p>
          <div className="flex items-center gap-6">
            <a
              href={sitePath('/privacy-policy/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy/');
              }}
              className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
            >
              Privacy policy
            </a>
            <a
              href={sitePath('/legal-notice/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/legal-notice/');
              }}
              className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
            >
              Legal notice
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
