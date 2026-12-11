import { ArrowUpRight, Calendar, FileCheck2, MessageSquare } from 'lucide-react';
import { HOME_FAQ } from '../../data/faq';
import { sitePath } from '../../utils/navigation';
import { Accordion } from '../Accordion';

interface FaqAndContactSectionProps {
  onNavigate: (path: string) => void;
}

const CONTACT_STEPS = [
  {
    icon: MessageSquare,
    title: '1. You send your enquiry',
    detail: 'Share a few details about your project.',
  },
  {
    icon: Calendar,
    title: '2. We discuss your goals',
    detail: 'A short call or message to understand your needs.',
  },
  {
    icon: FileCheck2,
    title: '3. You get a clear proposal',
    detail: 'A project plan, estimated timeline and clear pricing, where a proposal is appropriate.',
  },
];

export function FaqAndContactSection({ onNavigate }: FaqAndContactSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="section relative bg-[var(--theme-background)] text-[var(--theme-text)] border-t border-[var(--theme-border)] overflow-hidden transition-colors duration-200"
    >
      <div className="container-standard relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left: FAQ (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  06 / FAQ
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>
              <h2
                id="home-faq-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[var(--theme-text)]">Frequently asked </span>
                <span className="text-[var(--theme-accent)]">questions.</span>
              </h2>
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                Quick answers to the questions we hear most often.
              </p>
            </div>

            <Accordion items={HOME_FAQ} defaultOpenId="cost" />
          </div>

          {/* Right: Contact Panel (5 cols) */}
          <div
            id="contact"
            className="lg:col-span-5 rounded-none bg-[var(--theme-surface)] text-[var(--theme-text)] p-7 sm:p-10 border border-[var(--theme-border)] space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  GET IN TOUCH
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.05]">
                <span className="block text-[var(--theme-text)]">Let’s build</span>
                <span className="block text-[var(--theme-accent)]">your next project.</span>
              </h2>

              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Tell us about your idea, your goals and what you need. We’ll get back to you with
                a clear next step.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[var(--theme-border)]">
              {CONTACT_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex items-start gap-3.5 pt-2">
                    <span className="w-10 h-10 rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] inline-flex items-center justify-center shrink-0 text-[var(--theme-accent-text)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--theme-text)]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[var(--theme-text-secondary)] leading-snug mt-0.5">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={sitePath('/start-a-project/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/start-a-project/');
                }}
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-base font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <p className="text-xs text-[var(--theme-text-secondary)] text-center leading-relaxed">
                The project enquiry covers goals, scope, budget and timing — we’ll review your
                project and get in touch about the next steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
