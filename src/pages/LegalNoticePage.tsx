import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { sitePath } from '../utils/navigation';

interface LegalNoticePageProps {
  onNavigate: (path: string) => void;
}

const TOC_ITEMS = [
  { id: 'operator', label: '01. Website operator details' },
  { id: 'registration', label: '02. Commercial register and tax information' },
  { id: 'copyright', label: '03. Copyright and intellectual property' },
  { id: 'portfolio-references', label: '04. Portfolio references and client websites' },
  { id: 'liability', label: '05. Content accuracy and preview status' },
  { id: 'applicable-law', label: '06. Applicable law and privacy' },
];

export function LegalNoticePage({ onNavigate }: LegalNoticePageProps) {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      <section aria-labelledby="legal-page-heading" className="section bg-[#FAFAF8]">
        <div className="container-reading">
          <div className="mb-8">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[#006DAA] hover:text-[#0B1220] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </a>
          </div>

          <header className="pb-10 border-b border-[#D9E5EF] space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">IMPRINT &amp; LEGAL INFORMATION</p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h1
              id="legal-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              Legal notice
            </h1>

            <p className="text-base text-[#334155] leading-[1.55]">
              Publisher and legal information for the Agence 25 website in accordance with Swiss
              disclosure requirements.
            </p>

            <div className="bg-[#E8F5FD] border-l-2 border-[#0693E3] p-5 text-sm text-[#0B1220] leading-[1.55]">
              <strong className="font-bold">Preview and draft status:</strong> Official legal
              entity form, registered street address, verified contact email, and any applicable
              register or VAT numbers must be confirmed by the business owner prior to live public
              launch. No unverified business details are invented on this page.
            </div>
          </header>

          {/* Table of contents */}
          <nav
            aria-label="Legal notice table of contents"
            className="py-8 border-b border-[#D9E5EF] space-y-4"
          >
            <p className="font-label uppercase text-[#334155]">Contents</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="inline-flex items-center min-h-[28px] text-[#006DAA] hover:text-[#0B1220] hover:underline underline-offset-2 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Body sections */}
          <div className="divide-y divide-[#D9E5EF]">
            <section id="operator" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[#0B1220]">
                1. Website operator details
              </h2>

              <dl className="bg-white border border-[#D9E5EF] divide-y divide-[#D9E5EF] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">Website operator</dt>
                  <dd className="sm:col-span-2 text-[#0B1220] font-semibold">Agence 25</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">Legal form</dt>
                  <dd className="sm:col-span-2 text-[#334155]">
                    To be confirmed by owner prior to publication
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">Responsible person</dt>
                  <dd className="sm:col-span-2 text-[#0B1220]">Mario (Founder)</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">City &amp; country</dt>
                  <dd className="sm:col-span-2 text-[#0B1220]">Zürich, Switzerland</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">Registered address</dt>
                  <dd className="sm:col-span-2 text-[#334155]">
                    To be confirmed by owner prior to publication
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">Direct contact</dt>
                  <dd className="sm:col-span-2 text-[#334155]">
                    Verified email address and telephone number to be confirmed prior to publication
                  </dd>
                </div>
              </dl>
            </section>

            <section id="registration" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[#0B1220]">
                2. Commercial register and tax information
              </h2>
              <dl className="bg-white border border-[#D9E5EF] divide-y divide-[#D9E5EF] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">
                    Commercial register / UID
                  </dt>
                  <dd className="sm:col-span-2 text-[#334155]">
                    To be confirmed where applicable prior to publication
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[#64748B]">VAT number</dt>
                  <dd className="sm:col-span-2 text-[#334155]">
                    To be confirmed where applicable prior to publication
                  </dd>
                </div>
              </dl>
            </section>

            <section id="copyright" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[#0B1220]">
                3. Copyright and intellectual property
              </h2>
              <p className="text-base text-[#334155] leading-[1.55]">
                Unless stated otherwise, text, visual design, custom interactive graphics, and source
                materials presented on this website are the property of Agence 25 or used with
                appropriate rights. Reproduction or redistribution beyond statutory fair use requires
                prior written permission.
              </p>
            </section>

            <section id="portfolio-references" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[#0B1220]">
                4. Portfolio references and client websites
              </h2>
              <p className="text-base text-[#334155] leading-[1.55]">
                Project previews displayed on this website (TCM Praxis Weissenberger-Lu, Samaritains
                Fribourg, Lia Noble, and Écrin du félin) illustrate work produced for respective
                clients. Trademarks, brand names, and third-party website content belong to their
                respective owners.
              </p>
            </section>

            <section id="liability" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[#0B1220]">
                5. Content accuracy and preview status
              </h2>
              <p className="text-base text-[#334155] leading-[1.55]">
                Content on this website preview is presented with care for layout, navigation, and
                copy review. Service descriptions are informational and do not constitute a binding
                offer; individual project scope, pricing, and timelines are agreed separately in
                writing.
              </p>
            </section>

            <section id="applicable-law" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[#0B1220]">
                6. Applicable law and privacy
              </h2>
              <p className="text-base text-[#334155] leading-[1.55]">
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
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-white border border-[#D9E5EF] hover:border-[#0693E3] text-[#0B1220] text-sm font-semibold transition-colors"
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
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
                >
                  <span>Go to contact page</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
