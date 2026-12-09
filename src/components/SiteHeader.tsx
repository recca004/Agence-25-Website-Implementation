import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { AppRoute, sitePath } from '../utils/navigation';

interface SiteHeaderProps {
  currentRoute: AppRoute;
  activeHomeSection: string;
  isLightSurface: boolean;
  onNavigate: (path: string) => void;
}

export function SiteHeader({
  currentRoute,
  activeHomeSection,
  isLightSurface,
  onNavigate,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const langContainerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const navItems = [
    {
      label: 'Work',
      href: '/work/',
      active:
        currentRoute.name === 'work' ||
        currentRoute.name === 'project' ||
        (currentRoute.name === 'home' && activeHomeSection === 'work'),
    },
    {
      label: 'Services',
      href: '/services/',
      active:
        currentRoute.name === 'services' ||
        currentRoute.name === 'service' ||
        (currentRoute.name === 'home' && activeHomeSection === 'services'),
    },
    {
      label: 'Process',
      href: '/process/',
      active:
        currentRoute.name === 'process' ||
        (currentRoute.name === 'home' && activeHomeSection === 'process'),
    },
    {
      label: 'About',
      href: '/about/',
      active:
        currentRoute.name === 'about' ||
        (currentRoute.name === 'home' && activeHomeSection === 'about'),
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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setLangOpen(false);
    onNavigate(href);
  };

  const headerBg = isLightSurface
    ? 'bg-[#FAFAF8] border-[#D9E5EF] text-[#0B1220]'
    : 'bg-[#050B17] border-[#1E2E4A] text-white';

  const linkText = isLightSurface
    ? 'text-[#334155] hover:text-[#0B1220]'
    : 'text-[#D1D5DB] hover:text-white';

  const activeLinkText = isLightSurface ? 'text-[#0B1220]' : 'text-white';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[72px] border-b transition-colors duration-200 ${headerBg}`}
    >
      <div className="container-standard h-full flex items-center justify-between gap-6">
        {/* Zone 1: Single-line wordmark */}
        <div className="flex items-center gap-6 shrink-0">
          <a
            href={sitePath('/')}
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Agence 25 — Home"
            className="inline-flex items-center min-h-[44px] text-[1.45rem] leading-none rounded-none"
          >
            <BrandWordmark variant={isLightSurface ? 'light' : 'dark'} />
          </a>
          <span
            aria-hidden="true"
            className={`hidden lg:block h-5 w-px ${
              isLightSurface ? 'bg-[#D9E5EF]' : 'bg-white/15'
            }`}
          />
        </div>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={sitePath(item.href)}
              onClick={(e) => handleLinkClick(e, item.href)}
              aria-current={item.active ? 'page' : undefined}
              className={`relative py-2 text-[0.95rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                item.active ? activeLinkText : linkText
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-none transition-all duration-200 ${
                  item.active
                    ? isLightSurface
                      ? 'bg-[#0693E3] opacity-100'
                      : 'bg-[#25A4F0] opacity-100'
                    : 'bg-transparent opacity-0'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language menu + Primary CTA + Mobile trigger */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="relative hidden sm:block" ref={langContainerRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              aria-label="Language selection: English active"
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-none border border-transparent text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isLightSurface
                  ? 'text-[#334155] hover:text-[#0B1220] hover:border-[#D9E5EF]'
                  : 'text-[#D1D5DB] hover:text-white hover:border-[#1E2E4A]'
              }`}
            >
              <span>EN</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langOpen && (
              <div
                role="menu"
                className={`absolute right-0 mt-2 w-60 rounded-none border p-2 ${
                  isLightSurface
                    ? 'bg-white border-[#D9E5EF] text-[#0B1220]'
                    : 'bg-[#0A1428] border-[#1E2E4A] text-white'
                }`}
              >
                <div
                  role="menuitemradio"
                  aria-checked="true"
                  className={`flex items-center justify-between px-3 py-2 rounded-none text-sm font-semibold ${
                    isLightSurface ? 'bg-[#E8F5FD] text-[#006DAA]' : 'bg-[#0693E3]/20 text-[#56C4FF]'
                  }`}
                >
                  <span>English (EN)</span>
                  <span className="font-label uppercase">Active</span>
                </div>
                <div
                  className={`mt-1 px-3 py-2 text-xs leading-snug ${
                    isLightSurface ? 'text-[#334155]' : 'text-[#D1D5DB]'
                  }`}
                >
                  French and German versions coming soon.
                </div>
              </div>
            )}
          </div>

          <a
            href={sitePath('/contact/')}
            onClick={(e) => handleLinkClick(e, '/contact/')}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-none border transition-colors cursor-pointer ${
              isLightSurface
                ? 'border-[#D9E5EF] text-[#0B1220] hover:bg-[#E8F5FD]'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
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
          role="dialog"
          aria-label="Mobile navigation"
          className={`md:hidden absolute top-[72px] inset-x-0 border-b px-5 py-6 ${
            isLightSurface
              ? 'bg-[#FAFAF8] border-[#D9E5EF] text-[#0B1220]'
              : 'bg-[#050B17] border-[#1E2E4A] text-white'
          }`}
        >
          <nav aria-label="Mobile links" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={sitePath(item.href)}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-none border-l-2 text-base font-medium ${
                  item.active
                    ? isLightSurface
                      ? 'bg-[#E8F5FD] border-[#0693E3] text-[#006DAA]'
                      : 'bg-[#0A1428] border-[#25A4F0] text-[#56C4FF]'
                    : isLightSurface
                    ? 'border-transparent text-[#0B1220] hover:bg-[#E8F5FD]/60'
                    : 'border-transparent text-white hover:bg-[#0A1428]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div
            className={`mt-4 pt-4 border-t flex flex-col gap-3 ${
              isLightSurface ? 'border-[#D9E5EF]' : 'border-[#1E2E4A]'
            }`}
          >
            <div className="flex items-center justify-between px-3 font-label">
              <span className={isLightSurface ? 'text-[#334155]' : 'text-[#D1D5DB]'}>
                Language
              </span>
              <span>English (EN)</span>
            </div>
            <a
              href={sitePath('/contact/')}
              onClick={(e) => handleLinkClick(e, '/contact/')}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
