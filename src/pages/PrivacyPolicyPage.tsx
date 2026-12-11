import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { sitePath } from '../utils/navigation';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

const TOC_ITEMS = [
  { id: 'controller', label: '01. Controller and contact details' },
  { id: 'scope-and-law', label: '02. Scope and applicable Swiss data protection law' },
  { id: 'gdpr-note', label: '03. EU/EEA visitors and GDPR note' },
  { id: 'data-collected', label: '04. Data collected when browsing this website' },
  { id: 'enquiry-form', label: '05. Enquiry forms in website preview mode' },
  { id: 'cookies-and-storage', label: '06. Cookies, fonts, and browser storage' },
  { id: 'hosting-and-processors', label: '07. Hosting and technical infrastructure' },
  { id: 'purpose-and-basis', label: '08. Purposes of processing' },
  { id: 'retention', label: '09. Retention periods' },
  { id: 'international-transfers', label: '10. Cross-border data transfers' },
  { id: 'security', label: '11. Technical and organisational security' },
  { id: 'rights', label: '12. Your rights under the Swiss FADP' },
  { id: 'external-links', label: '13. External websites' },
  { id: 'updates', label: '14. Changes and language versions' },
  { id: 'effective-date', label: '15. Document status and date' },
];

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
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
        aria-labelledby="privacy-page-heading"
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
                LEGAL &amp; DATA PROTECTION
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="privacy-page-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              Privacy policy
            </h1>

            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
              How personal data is handled on this website, written in accordance with the Swiss
              Federal Act on Data Protection (FADP) and aligned with the actual behaviour of this
              preview website.
            </p>

            <div className="bg-[var(--theme-surface-alt)] border-l-2 border-[var(--color-brand)] p-5 text-sm text-[var(--theme-text)] leading-[1.55]">
              <strong className="font-bold">Preview and draft status:</strong> This website is
              currently published as a static website preview. Verified controller contact details,
              final hosting configuration, and a live enquiry handler will be confirmed before public
              launch. Enquiry forms on this preview validate input in your browser only and do not
              transmit data.
            </div>
          </header>

          {/* Table of contents */}
          <nav
            aria-label="Privacy policy table of contents"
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
            <section id="controller" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                1. Controller and contact details
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                The entity responsible for data processing on this website is:
              </p>
              <dl className="bg-[var(--theme-surface)] border border-[var(--theme-border)] divide-y divide-[var(--theme-border)] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">Agency</dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text)] font-semibold">
                    Agence 25
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Responsible person
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text)]">Mario (Founder)</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">Location</dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text)]">
                    Zürich, Switzerland
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                  <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                    Street address &amp; email
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--theme-text-secondary)]">
                    Full postal address and direct privacy contact email to be confirmed prior to
                    live launch.
                  </dd>
                </div>
              </dl>
            </section>

            <section id="scope-and-law" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                2. Scope and applicable Swiss data protection law
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                This privacy policy applies to visitors accessing the Agence 25 website. Personal
                data is processed in accordance with the Swiss Federal Act on Data Protection (FADP)
                and the Ordinance to the Federal Act on Data Protection (FADP Ordinance).
              </p>
            </section>

            <section id="gdpr-note" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                3. EU/EEA visitors and GDPR note
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Where Agence 25 offers services to or communicates with individuals located in the
                European Union or the European Economic Area, the European General Data Protection
                Regulation (GDPR) may apply alongside Swiss law. If EU/EEA client acquisition is
                formally conducted in production, applicable GDPR lawful bases, representative
                requirements (Article 27 GDPR if applicable), and supervisory authority details
                should be confirmed by legal review before launch.
              </p>
            </section>

            <section id="data-collected" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                4. Data collected when browsing this website
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                When you visit this static preview website, the hosting infrastructure automatically
                receives standard HTTP request data necessary to deliver the page to your browser,
                such as your IP address, requested URL path, date and time of access, HTTP status
                code, referrer URL, and browser user-agent string.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                The Agence 25 website code itself does not run third-party analytics, advertising
                trackers, session replay scripts, or behavioural profiling tools.
              </p>
            </section>

            <section id="enquiry-form" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                5. Enquiry forms in website preview mode
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                The project enquiry form on the Start a project page asks for your name, email
                address, optional company or business name, optional current website, optional
                service of interest, optional estimated budget, optional target date, and a project
                goal and description. The general contact form on the Contact page asks for your
                name, email address, optional company or business name, a reason for contacting us,
                a subject, and a message.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                <strong className="font-semibold text-[var(--theme-text)]">
                  Current preview behaviour:
                </strong>{' '}
                This is a website preview. Enquiries are not sent, stored in a database, emailed, or
                shared with any external form service. Entered text remains only in browser memory
                until you leave or refresh the page.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Before this website launches in production with a live enquiry handler, this section
                will be updated to name the exact delivery mechanism, recipient, and storage
                location.
              </p>
            </section>

            <section id="cookies-and-storage" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                6. Cookies, fonts, and browser storage
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                This website does not set first-party or third-party tracking cookies, advertising
                cookies, or analytics cookies, and does not write tracking identifiers to browser
                storage.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                It uses browser local storage (<code className="font-mono text-sm">agence25-theme</code>)
                solely to remember your selected display mode (dark or light theme). No personal
                information is stored.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Typography assets (Inter Variable and Geist Mono Variable) and project images are
                self-hosted with the website bundle. No requests are made to external Google Fonts
                servers or third-party stock media CDNs.
              </p>
            </section>

            <section id="hosting-and-processors" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                7. Hosting and technical infrastructure
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                In preview mode, static files may be served via GitHub Pages (GitHub, Inc. /
                Microsoft) or a local development server. Technical connection metadata (including IP
                addresses in server access logs) is processed by the hosting provider strictly for
                content delivery and operational security.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Final production hosting provider details and any data processing agreements (DPAs)
                will be confirmed prior to public launch.
              </p>
            </section>

            <section id="purpose-and-basis" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                8. Purposes of processing
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Technical server logs are used solely to deliver requested web pages reliably and
                protect infrastructure integrity. When live enquiries are enabled for production,
                submitted project details will be used solely to review your request, prepare a
                consultation or proposal, and communicate with you.
              </p>
            </section>

            <section id="retention" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                9. Retention periods
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Because enquiry submission is disabled in this website preview, Agence 25 does not
                retain any form entries from preview visitors. Hosting access logs follow the
                standard retention cycle of the preview host. Specific retention schedules for
                client enquiries and project correspondence will be documented once live enquiry
                handling is configured.
              </p>
            </section>

            <section id="international-transfers" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                10. Cross-border data transfers
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Where preview hosting relies on GitHub Pages, technical request metadata may be
                processed outside Switzerland, including in the United States, subject to the
                hosting provider’s applicable transfer safeguards. Production hosting locations and
                international transfer safeguards under Articles 16–17 FADP will be verified before
                live launch.
              </p>
            </section>

            <section id="security" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                11. Technical and organisational security
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                This website is served over encrypted HTTPS connections when deployed on HTTPS hosts,
                minimises third-party scripts, and does not expose user data to client-side
                tracking networks.
              </p>
            </section>

            <section id="rights" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                12. Your rights under the Swiss FADP
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Under the Swiss Federal Act on Data Protection, you generally have the right to
                request information about whether personal data concerning you is being processed,
                to request access to that data, to request correction of inaccurate data, to request
                deletion or restriction where applicable, and to request data portability in
                accordance with statutory conditions.
              </p>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Once the verified direct email address is published for production, you can address
                any data protection request directly to Agence 25. You also have the right to
                contact the Swiss Federal Data Protection and Information Commissioner (FDPIC) if
                you believe your rights have been infringed.
              </p>
            </section>

            <section id="external-links" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                13. External websites
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                When this website references client projects, each project screenshot and
                description relates to an independent third-party organisation with its own website
                and privacy practices once visited externally.
              </p>
            </section>

            <section id="updates" className="py-8 space-y-3 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                14. Changes and language versions
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                This privacy policy will be updated prior to live launch to include confirmed contact
                details, production hosting disclosures, and final enquiry handling information.
                French and German versions are planned alongside the multilingual rollout.
              </p>
            </section>

            <section id="effective-date" className="py-8 space-y-4 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                15. Document status and date
              </h2>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Status: Draft for preview review (excluded from search engine indexing via{' '}
                <code className="font-mono text-sm">noindex, nofollow</code> until owner
                confirmation and final publication details are completed).
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={sitePath('/legal-notice/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/legal-notice/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm font-semibold transition-colors"
                >
                  <span>Read Legal notice</span>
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
