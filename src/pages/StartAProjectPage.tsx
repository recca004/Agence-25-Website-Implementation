import { useEffect, useState } from 'react';
import { Calendar, FileCheck2, Globe, MapPin, MessageSquare } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { getServiceBySlug } from '../data/services';

interface StartAProjectPageProps {
  onNavigate?: (path: string) => void;
}

const ENQUIRY_STEPS = [
  {
    icon: MessageSquare,
    title: '1. You prepare your enquiry',
    detail:
      'Share a few details about your project, goals, and what you need. In this preview, the form checks them locally.',
  },
  {
    icon: Calendar,
    title: '2. We discuss your goals',
    detail: 'A short call or message to understand your needs before any commitment.',
  },
  {
    icon: FileCheck2,
    title: '3. You get a clear proposal',
    detail:
      'A project plan, estimated timeline, and clear pricing where a proposal is appropriate.',
  },
];

export function StartAProjectPage({ onNavigate }: StartAProjectPageProps) {
  // URL-based service preselection (?service=<slug>) is applied after hydration
  // so server-rendered markup stays deterministic; validated against known services.
  const [urlService, setUrlService] = useState<string | undefined>(undefined);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('service');
    if (slug) {
      const svc = getServiceBySlug(slug);
      if (svc) setUrlService(svc.formOptionLabel);
    }
  }, []);

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      <section
        aria-labelledby="start-project-heading"
        className="section section-showcase bg-[var(--theme-background)]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="order-1 lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  START A PROJECT
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h1
                id="start-project-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                <span className="block text-[var(--theme-text)]">Talk about</span>
                <span className="block text-[var(--theme-accent)]">your project.</span>
              </h1>

              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                Hi, I’m Mario, founder of Agence 25. Share what you’d like to build or improve,
                and we’ll review your project and get back to you about the next step.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-label uppercase text-[var(--theme-text)]">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                <MapPin
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>Zürich, Switzerland</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                <Globe
                  className="w-4 h-4 text-[var(--theme-accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <span>German · French · English</span>
              </span>
            </div>
          </div>

          <div className="order-2 lg:col-span-7 lg:row-span-2">
            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 sm:p-10">
              <EnquiryForm
                preselectedService={urlService}
                onNavigate={onNavigate}
                headingLevel={2}
              />
            </div>
          </div>

          <div className="order-3 lg:col-span-5 bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[var(--theme-text)]">
              How the enquiry conversation works
            </h2>
            <div className="space-y-4">
              {ENQUIRY_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex items-start gap-3.5">
                    <span className="w-9 h-9 bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] inline-flex items-center justify-center shrink-0 text-[var(--theme-accent-text)]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--theme-text)]">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed mt-0.5">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
