import { sitePath } from '../utils/sitePath';
import { useState } from 'react';
import { X } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { SERVICES } from '../data/services';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const [legalDialog, setLegalDialog] = useState<'privacy' | 'legal' | null>(null);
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
      <div className="container-agence py-14 md:py-16">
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
            <button
              type="button"
              onClick={() => setLegalDialog('privacy')}
              className="min-h-[32px] hover:text-white transition-colors cursor-pointer"
            >
              Privacy policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDialog('legal')}
              className="min-h-[32px] hover:text-white transition-colors cursor-pointer"
            >
              Legal notice
            </button>
          </div>
        </div>
      </div>

      {legalDialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#050B17]/85"
          onClick={() => setLegalDialog(null)}
        >
          <div
            className="w-full max-w-lg rounded-none bg-[#0A1428] border border-[#1E2E4A] p-6 sm:p-8 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h2 id="legal-modal-title" className="text-xl font-bold">
                {legalDialog === 'privacy' ? 'Privacy policy' : 'Legal notice'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                aria-label="Close dialog"
                className="w-10 h-10 inline-flex items-center justify-center rounded-none border border-[#1E2E4A] text-[#D1D5DB] hover:text-white hover:border-white/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#D1D5DB] leading-relaxed">
              {legalDialog === 'privacy'
                ? 'Design-review prototype notice: Applicable Swiss FADP privacy wording, approved receiving contact details, and data-processing disclosures are pending owner legal confirmation prior to live deployment.'
                : 'Design-review prototype notice: Official legal company details, commercial register information, and verified contact details for Agence 25 (Zürich, Switzerland) are pending owner confirmation prior to publication.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
