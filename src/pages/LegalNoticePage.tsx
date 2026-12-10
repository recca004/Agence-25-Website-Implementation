import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { sitePath } from '../utils/navigation';

interface LegalNoticePageProps {
  onNavigate: (path: string) => void;
}

const TOC_ITEMS = [
  { id: 'operator', label: '01. Website operator details' },
  { id: 'registration', label: '02. Commercial register and tax information' },
  { id: 'copyright', label: '03. Copyright and intellectual property' },
  { id: 'liability', label: '04. Content accuracy' },
  { id: 'applicable-law', label: '05. Applicable law and privacy' },
];

export function LegalNoticePage({ onNavigate }: LegalNoticePageProps) {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      <section
        aria-labelledby="legal-page-heading"
        className="section section-standard bg-[var(--theme-background)]"
      >
        <div className="container-site">
          <div className="container-reading">
          <div className="mb-8">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </a>
          </div>

          <header className="pb-10 border-b border-[var(--theme-border)] space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                IMPRINT &amp; LEGAL INFORMATION
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="legal-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              Legal notice
            </h1>

            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
              Publisher and legal information for the Agence 25 website in accordance with Swiss
              disclosure requirements.
            </p>

            <div className="bg-[var(--theme-surface-alt)] border-l-2 border-[var(--color-brand)] p-5 text-sm text-[var(--theme-text)] leading-[1.55]">
              <strong className="font-bold">Preview and draft status:</strong> Official legal
              entity form, registered street address, verified contact email, and any applicable
              register or VAT numbers must be confirmed by the business owner prior to live public
              launch. No unverified business details are invented on this page.
            </div>
          </header>

          {/* Table of contents */}
          <nav
            aria-label="Legal notice table of contents"
            className="py-8 border-b border-[var(--theme-border)] space-y-4"
          >
            <p className="font-label uppercase text-[var(--theme-text-secondary)]">Contents</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Body sections */}
          <div className="divide-y divide-[var(--theme-border)]">
            <section id="operator" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                1. Website operator details
              </h2>

              <dl className="bg-[var(--theme-surface)] border border-[var(--theme-border)] divide-y divide-[var(--theme-border)] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Website operator
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text)] font-semibold">
                    Agence 25
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Legal form
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text-secondary)]">
                    To be confirmed by owner prior to publication
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Responsible person
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text)]">Mario (Founder)</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    City &amp; country
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text)]">
                    Zürich, Switzerland
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Registered address
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text-secondary)]">
                    To be confirmed by owner prior to publication
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Direct contact
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text-secondary)]">
                    Verified email address and telephone number to be confirmed prior to publication
                  </dd>
                </div>
              </dl>
            </section>

            <section id="registration" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                2. Commercial register and tax information
              </h2>
              <dl className="bg-[var(--theme-surface)] border border-[var(--theme-border)] divide-y divide-[var(--theme-border)] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Commercial register / UID
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text-secondary)]">
                    To be confirmed where applicable prior to publication
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    VAT number
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text-secondary)]">
                    To be confirmed where applicable prior to publication
                  </dd>
                </div>
              </dl>
            </section>

            <section id="copyright" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                3. Copyright and intellectual property
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Unless stated otherwise, text, visual design, custom interactive graphics, and source
                materials presented on this website are the property of Agence 25 or used with
                appropriate rights. Reproduction or redistribution beyond statutory fair use requires
                prior written permission.
              </p>
            </section>

            <section id="liability" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                4. Content accuracy
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Content on this website preview is presented with care for layout, navigation, and
                copy review. Service descriptions are informational and do not constitute a binding
                offer; individual project scope, pricing, and timelines are agreed separately in
                writing.
              </p>
            </section>

            <section id="applicable-law" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                5. Applicable law and privacy
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Information regarding personal data processing is set out in the Agence 25 Privacy
                policy. This draft legal notice is excluded from search engine indexing via{' '}
                <code className="font-mono text-sm">noindex, nofollow</code> until final owner
                verification is completed.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={sitePath('/privacy-policy/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy-policy/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm font-semibold transition-colors"
                >
                  <span>Read Privacy policy</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/contact/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
                >
                  <span>Go to contact page</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}
