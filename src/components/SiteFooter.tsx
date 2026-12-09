import { BrandWordmark } from './BrandWordmark';
import { SERVICES } from '../data/services';
import { sitePath } from '../utils/navigation';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const year = new Date().getFullYear();

  const footerLinks = [
    { label: 'Work', href: '/work/' },
    { label: 'Services', href: '/services/' },
    { label: 'Process', href: '/process/' },
    { label: 'About', href: '/about/' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact', href: '/contact/' },
  ];

  return (
    <footer className="bg-[#050B17] text-white border-t border-white/10">
      <div className="container-standard py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-4 space-y-3">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center min-h-[40px] text-[1.6rem] leading-none"
            >
              <BrandWordmark variant="dark" />
            </a>
            <p className="text-[#D1D5DB] text-base max-w-sm leading-relaxed">
              Web design, e-commerce, online booking and AI automation.
            </p>
            <p className="font-label uppercase text-[#9CA3AF]">
              Zürich, Switzerland
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-label uppercase text-[#9CA3AF] mb-4">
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
                    className="inline-flex items-center min-h-[32px] text-sm text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-label uppercase text-[#9CA3AF] mb-4">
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
                    className="inline-flex items-center min-h-[28px] text-sm text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    {svc.overviewTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col items-start justify-between gap-4">
            <div>
              <p className="font-label uppercase text-[#9CA3AF] mb-3">
                Enquiries
              </p>
              <a
                href={sitePath('/contact/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact/');
                }}
                className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                Start a project ↗
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p className="font-label tabular-nums">© {year} Agence 25.</p>
          <div className="flex items-center gap-6">
            <a
              href={sitePath('/privacy-policy/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy/');
              }}
              className="inline-flex items-center min-h-[32px] text-[#D1D5DB] hover:text-white transition-colors"
            >
              Privacy policy
            </a>
            <a
              href={sitePath('/legal-notice/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/legal-notice/');
              }}
              className="inline-flex items-center min-h-[32px] text-[#D1D5DB] hover:text-white transition-colors"
            >
              Legal notice
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
