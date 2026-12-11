import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { LegalDoc } from '../i18n/data/legal-i18n';

interface LegalDocumentProps {
  doc: LegalDoc;
  headingId: string;
  onNavigate: (path: string) => void;
}

/**
 * Shared renderer for the legal notice and privacy policy. Content lives in
 * the trilingual legal data model; this component owns only layout.
 */
export function LegalDocument({ doc, headingId, onNavigate }: LegalDocumentProps) {
  const { url } = useI18n();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      <section
        aria-labelledby={headingId}
        className="section section-standard bg-[var(--theme-background)]"
      >
        <div className="container-site">
          <div className="container-reading">
          <div className="mb-8">
            <a
              href={url('/')}
              onClick={go('/')}
              className="inline-flex items-center gap-2 min-h-[44px] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{doc.backHome}</span>
            </a>
          </div>

          <header className="pb-10 border-b border-[var(--theme-border)] space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {doc.eyebrow}
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id={headingId}
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              {doc.title}
            </h1>

            <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
              {doc.intro}
            </p>

            <div className="bg-[var(--theme-surface-alt)] border-l-2 border-[var(--color-brand)] p-5 text-sm text-[var(--theme-text)] leading-[1.55]">
              <strong className="font-bold">{doc.draftLead}</strong> {doc.draftNote}
            </div>
          </header>

          <nav
            aria-label={doc.tocAria}
            className="py-8 border-b border-[var(--theme-border)] space-y-4"
          >
            <p className="font-label uppercase text-[var(--theme-text-secondary)]">{doc.contentsLabel}</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {doc.sections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="inline-flex items-center min-h-[44px] lg:min-h-[36px] text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {item.tocLabel}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="divide-y divide-[var(--theme-border)]">
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="py-8 space-y-4 scroll-mt-24">
                <h2 className="text-xl font-extrabold text-[var(--theme-text)]">
                  {section.title}
                </h2>
                {section.blocks.map((block, blockIdx) => {
                  if (block.type === 'rows') {
                    return (
                      <dl
                        key={blockIdx}
                        className="bg-[var(--theme-surface)] border border-[var(--theme-border)] divide-y divide-[var(--theme-border)] text-sm"
                      >
                        {block.rows.map((row) => (
                          <div key={row.label} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4">
                            <dt className="font-label uppercase text-[var(--theme-text-muted)]">
                              {row.label}
                            </dt>
                            <dd
                              className={`sm:col-span-2 ${
                                row.strong
                                  ? 'text-[var(--theme-text)] font-semibold'
                                  : 'text-[var(--theme-text-secondary)]'
                              }`}
                            >
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    );
                  }
                  if (block.type === 'links') {
                    const isPrivacy = doc.sections.some((s) => s.id === 'gdpr-note');
                    return (
                      <div key={blockIdx} className="pt-2 flex flex-wrap items-center gap-4">
                        <a
                          href={url(isPrivacy ? '/legal-notice/' : '/privacy-policy/')}
                          onClick={go(isPrivacy ? '/legal-notice/' : '/privacy-policy/')}
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm font-semibold transition-colors"
                        >
                          <span>{isPrivacy ? doc.readLegal : doc.readPrivacy}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <a
                          href={url('/contact/')}
                          onClick={go('/contact/')}
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
                        >
                          <span>{doc.goContact}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    );
                  }
                  if (block.type === 'paragraph-lead') {
                    return (
                      <p key={blockIdx} className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                        <strong className="font-semibold text-[var(--theme-text)]">{block.lead}</strong>{' '}
                        {block.text}
                      </p>
                    );
                  }
                  return (
                    <p key={blockIdx} className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                      {block.text}
                    </p>
                  );
                })}
              </section>
            ))}
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}
