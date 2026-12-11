import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { AppRoute, getCanonicalPath, sitePath } from '../utils/navigation';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../i18n/I18nContext';
import { HREFLANG, LOCALE_LABELS, LOCALES, Locale, stripLocalePrefix, localePath } from '../i18n/locale';

interface SiteHeaderProps {
  currentRoute: AppRoute;
  onNavigate: (path: string, targetLocale?: Locale) => void;
}

export function SiteHeader({
  currentRoute,
  onNavigate,
}: SiteHeaderProps) {
  const { toggleTheme } = useTheme();
  const { locale, t, url } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const langContainerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // The path of the current page in each language (same logical page).
  const neutralPath =
    currentRoute.name === 'not-found' ? '/' : stripLocalePrefix(getCanonicalPath(currentRoute)).path;
  const languageTargets = LOCALES.map((l: Locale) => ({
    locale: l,
    label: LOCALE_LABELS[l],
    code: HREFLANG[l].toUpperCase().slice(0, 2),
    href: localePath(l, neutralPath),
  }));

  const navItems = [
    {
      label: t.chrome.nav.work,
      href: '/work/',
      active:
        currentRoute.name === 'work' ||
        currentRoute.name === 'project',
    },
    {
      label: t.chrome.nav.services,
      href: '/services/',
      active:
        currentRoute.name === 'services' ||
        currentRoute.name === 'service',
    },
    {
      label: t.chrome.nav.process,
      href: '/process/',
      active:
        currentRoute.name === 'process',
    },
    {
      label: t.chrome.nav.about,
      href: '/about/',
      active:
        currentRoute.name === 'about',
    },
    {
      label: t.chrome.nav.contact,
      href: '/contact/',
      active:
        currentRoute.name === 'contact',
    },
  ];

  // Close menus on Escape and click outside
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (langOpen) setLangOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          menuTriggerRef.current?.focus();
        }
      }
    }
    function handleMouseDown(e: MouseEvent) {
      if (langOpen && langContainerRef.current && !langContainerRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (
        mobileOpen &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node) &&
        !menuTriggerRef.current?.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [langOpen, mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, targetLocale?: Locale) => {
    e.preventDefault();
    setMobileOpen(false);
    setLangOpen(false);
    onNavigate(href, targetLocale);
  };

  // Theme-neutral label keeps server-rendered markup identical for both themes.
  const themeToggleLabel = t.chrome.header.themeToggle;

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[var(--header-height)] border-b border-[var(--theme-border)] bg-[var(--theme-background)] text-[var(--theme-text)] transition-colors duration-200">
      <div className="container-site h-full flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Single-line wordmark */}
        <div className="flex items-center gap-6 shrink-0">
          <a
            href={url('/')}
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label={t.chrome.nav.home}
            className="inline-flex items-center min-h-[44px] text-[1.45rem] leading-none rounded-none"
          >
            <BrandWordmark />
          </a>
          <span
            aria-hidden="true"
            className="hidden lg:block h-5 w-px bg-[var(--theme-border)]"
          />
        </div>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label={t.chrome.nav.primaryAria} className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={url(item.href)}
              onClick={(e) => handleLinkClick(e, item.href)}
              aria-current={item.active ? 'page' : undefined}
              className={`relative py-3 lg:py-2 text-[0.95rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                item.active
                  ? 'text-[var(--theme-text)]'
                  : 'text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)]'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-none transition-all duration-200 ${
                  item.active
                    ? 'bg-[var(--theme-accent)] opacity-100'
                    : 'bg-transparent opacity-0'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language menu + Theme switcher + Primary CTA + Mobile trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative hidden sm:block" ref={langContainerRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-label={`${t.chrome.header.languageMenuLabel}: ${LOCALE_LABELS[locale]}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-none border border-transparent hover:border-[var(--theme-border)] text-sm font-medium whitespace-nowrap text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors cursor-pointer"
            >
              <span>{locale.toUpperCase()}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langOpen && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-none border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] p-2"
                role="group"
                aria-label={t.chrome.header.languageMenuLabel}
              >
                {languageTargets.map((target) => {
                  const active = target.locale === locale;
                  return (
                    <a
                      key={target.locale}
                      href={sitePath(target.href)}
                      onClick={(e) => {
                        e.preventDefault();
                        setLangOpen(false);
                        onNavigate(target.href, target.locale);
                      }}
                      aria-current={active ? 'true' : undefined}
                      hrefLang={HREFLANG[target.locale]}
                      className={`flex items-center justify-between px-3 py-2 min-h-[44px] rounded-none text-sm transition-colors ${
                        active
                          ? 'bg-[var(--theme-surface-alt)] text-[var(--theme-accent-text)] font-semibold'
                          : 'text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-alt)]'
                      }`}
                    >
                      <span>{target.label}</span>
                      <span className="font-label uppercase text-xs">{target.code}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="inline-flex items-center justify-center w-11 h-11 rounded-none border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-alt)] text-[var(--theme-text)] transition-colors cursor-pointer"
          >
            <Sun className="theme-dark-only w-[18px] h-[18px]" aria-hidden="true" />
            <Moon className="theme-light-only w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <a
            href={url('/start-a-project/')}
            onClick={(e) => handleLinkClick(e, '/start-a-project/')}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200"
          >
            <span>{t.chrome.header.startProject}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.chrome.nav.closeMenu : t.chrome.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-none border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          className="lg:hidden absolute top-[var(--header-height)] inset-x-0 border-b border-[var(--theme-border)] bg-[var(--theme-background)] text-[var(--theme-text)] px-5 py-6"
        >
          <nav aria-label={t.chrome.nav.mobileAria} className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={url(item.href)}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={item.active ? 'page' : undefined}
                className={`min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-none border-l-2 text-base font-medium ${
                  item.active
                    ? 'bg-[var(--theme-surface-alt)] border-[var(--theme-accent)] text-[var(--theme-accent-text)]'
                    : 'border-transparent text-[var(--theme-text)] hover:bg-[var(--theme-surface)]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[var(--theme-border)] flex flex-col gap-3">
            <div className="flex items-center justify-between px-3 font-label">
              <span className="text-[var(--theme-text-secondary)]">{t.chrome.header.languageLabel}</span>
              <span className="flex items-center gap-3">
                {languageTargets.map((target) => (
                  <a
                    key={target.locale}
                    href={sitePath(target.href)}
                    onClick={(e) => handleLinkClick(e, target.href, target.locale)}
                    aria-current={target.locale === locale ? 'true' : undefined}
                    hrefLang={HREFLANG[target.locale]}
                    className={`inline-flex items-center min-h-[44px] text-sm ${
                      target.locale === locale
                        ? 'font-semibold text-[var(--theme-accent-text)]'
                        : 'text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)]'
                    }`}
                  >
                    {target.code}
                  </a>
                ))}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeToggleLabel}
              className="w-full min-h-[44px] px-3 flex items-center justify-between rounded-none border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] text-sm font-medium text-[var(--theme-text)] transition-colors cursor-pointer"
            >
              <span className="theme-dark-only">{t.chrome.header.darkActive}</span>
              <span className="theme-light-only">{t.chrome.header.lightActive}</span>
              <span className="inline-flex items-center gap-2 font-label uppercase text-[var(--theme-accent-text)]">
                <span className="theme-dark-only inline-flex items-center gap-2">
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  <span>{t.chrome.header.light}</span>
                </span>
                <span className="theme-light-only inline-flex items-center gap-2">
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  <span>{t.chrome.header.dark}</span>
                </span>
              </span>
            </button>
            <a
              href={url('/start-a-project/')}
              onClick={(e) => handleLinkClick(e, '/start-a-project/')}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
            >
              <span>{t.chrome.header.startProject}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
