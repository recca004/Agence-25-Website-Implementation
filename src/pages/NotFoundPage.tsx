import { ArrowLeft, ArrowRight } from 'lucide-react';
import { sitePath } from '../utils/navigation';

interface NotFoundPageProps {
  requestedPath: string;
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ requestedPath, onNavigate }: NotFoundPageProps) {
  const quickLinks = [
    { label: 'Homepage', href: '/' },
    { label: 'Selected Work', href: '/work/' },
    { label: 'Services', href: '/services/' },
    { label: 'Process', href: '/process/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ];

  return (
    <main
      id="main-content"
      className="flex-1 bg-[#050B17] text-white pt-[72px] flex items-center"
    >
      <section aria-labelledby="not-found-heading" className="section">
        <div className="container-standard max-w-3xl space-y-6">
          <div className="flex items-center gap-3">
            <p className="font-label uppercase text-[#25A4F0] tabular-nums">
              404 / PAGE NOT FOUND
            </p>
            <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
          </div>

          <h1
            id="not-found-heading"
            className="font-extrabold tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: 'var(--h1-size)' }}
          >
            This page could not be found.
          </h1>

          <p className="text-base text-[#D1D5DB] leading-[1.55]">
            No page exists at <span className="font-label text-white">{requestedPath}</span>. Use the
            navigation below to return to the homepage or explore another section.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to homepage</span>
            </a>
          </div>

          <div className="pt-8 border-t border-[#1E2E4A]">
            <p className="font-label uppercase text-[#9CA3AF] mb-4">Available pages</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={sitePath(link.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className="flex items-center justify-between min-h-[44px] px-4 py-2.5 bg-[#0A1428] border border-[#1E2E4A] hover:border-[#25A4F0] text-sm font-medium text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#25A4F0]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
