import { BrandWordmark } from './BrandWordmark';
import { getServices } from '../data/services';
import { AppRoute, getCanonicalPath, sitePath } from '../utils/navigation';
import { useI18n } from '../i18n/I18nContext';
import { HREFLANG, LOCALE_LABELS, LOCALES, Locale, localePath, stripLocalePrefix } from '../i18n/locale';

interface SiteFooterProps {
  currentRoute: AppRoute;
  onNavigate: (path: string, targetLocale?: Locale) => void;
}

export function SiteFooter({ currentRoute, onNavigate }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const { locale, t, url } = useI18n();
  const services = getServices(locale);
  const neutralPath =
    currentRoute.name === 'not-found' ? '/' : stripLocalePrefix(getCanonicalPath(currentRoute)).path;
  const languageTargets = LOCALES.map((l: Locale) => ({
    locale: l,
    label: LOCALE_LABELS[l],
    href: localePath(l, neutralPath),
  }));

  const footerLinks = [
    { label: t.chrome.nav.work, href: '/work/' },
    { label: t.chrome.nav.services, href: '/services/' },
    { label: t.chrome.nav.process, href: '/process/' },
    { label: t.chrome.nav.about, href: '/about/' },
    { label: t.chrome.nav.faq, href: '/#faq' },
    { label: t.chrome.nav.contact, href: '/contact/' },
  ];

  return (
    <footer className="bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] transition-colors duration-200">
      <div className="container-site py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-[var(--theme-border)]">
          <div className="lg:col-span-4 space-y-3">
            <a
              href={url('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center min-h-[44px] text-[1.6rem] leading-none"
            >
              <BrandWordmark />
            </a>
            <p className="text-[var(--theme-text-secondary)] text-base max-w-sm leading-relaxed">
              {t.chrome.footer.tagline}
            </p>
            <p className="font-label uppercase text-[var(--theme-text-muted)]">
              {t.chrome.footer.location}
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-label uppercase text-[var(--theme-text-muted)] mb-4">
              {t.chrome.footer.navigation}
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={url(link.href)}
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
              {t.chrome.footer.services}
            </p>
            <ul className="space-y-2">
              {services.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={url(svc.route)}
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
                {t.chrome.footer.enquiries}
              </p>
              <a
                href={url('/start-a-project/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start-a-project/');
                }}
                className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                {t.chrome.footer.startProject}
              </a>
            </div>

            <div>
              <p className="font-label uppercase text-[var(--theme-text-muted)] mb-2">
                {t.chrome.footer.languages}
              </p>
              <div className="flex flex-col items-start gap-1">
                {languageTargets.map((target) => {
                  const active = target.locale === locale;
                  return (
                    <a
                      key={target.locale}
                      href={sitePath(target.href)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(target.href, target.locale);
                      }}
                      aria-current={active ? 'page' : undefined}
                      hrefLang={HREFLANG[target.locale]}
                      className={`inline-flex items-center min-h-[44px] lg:min-h-[36px] text-sm transition-colors ${
                        active
                          ? 'font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)]'
                          : 'text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)]'
                      }`}
                    >
                      {target.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--theme-text-muted)]">
          <p className="font-label tabular-nums">© {year} Agence 25.</p>
          <div className="flex items-center gap-6">
            <a
              href={url('/privacy-policy/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy/');
              }}
              className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
            >
              {t.chrome.footer.privacy}
            </a>
            <a
              href={url('/legal-notice/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/legal-notice/');
              }}
              className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors"
            >
              {t.chrome.footer.legal}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
