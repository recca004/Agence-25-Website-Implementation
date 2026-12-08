import { ArrowUpRight, Calendar, FileCheck2, MessageSquare } from 'lucide-react';
import { HOME_FAQ } from '../../data/faq';
import { Accordion } from '../Accordion';
import { BlueRibbonBackdrop } from '../BlueRibbonBackdrop';

interface FaqAndContactSectionProps {
  onOpenEnquiry: () => void;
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

export function FaqAndContactSection({ onOpenEnquiry }: FaqAndContactSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="relative bg-[#050B17] text-white py-20 sm:py-28 overflow-hidden"
    >
      <BlueRibbonBackdrop
        variant="right-sweep"
        theme="dark"
        className="absolute right-0 bottom-0 w-[680px] max-w-[90vw] opacity-85"
      />

      <div className="container-agence relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Left: FAQ (~58% = 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label text-xs uppercase tracking-[0.14em] text-[#D1D5DB]">
                  06 / FAQ
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
              </div>
              <h2
                id="home-faq-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.08]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-white">Frequently asked </span>
                <span className="text-[#25A4F0]">questions.</span>
              </h2>
              <p className="text-[#D1D5DB] text-base sm:text-lg">
                Quick answers to the questions we hear most often.
              </p>
            </div>

            <Accordion items={HOME_FAQ} variant="dark" defaultOpenId="cost" />
          </div>

          {/* Right: Light Contact Panel (~42% = 5 cols) */}
          <div
            id="contact"
            className="lg:col-span-5 rounded-[24px] bg-[#FAFAF8] text-[#0B1220] p-7 sm:p-9 shadow-2xl border border-white/20 space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                  GET IN TOUCH
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08]">
                <span className="block text-[#0B1220]">Let’s build</span>
                <span className="block text-[#0693E3]">your next project.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                Tell us about your idea, your goals and what you need. We’ll get back to you with
                a clear next step.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              {CONTACT_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center shrink-0 text-[#0693E3]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1220]">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-[#334155] leading-snug mt-0.5">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0693E3] hover:bg-[#006DAA] text-white text-base font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer shadow-[0_10px_28px_rgba(6,147,227,0.25)]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <p className="text-xs text-[#334155] text-center leading-relaxed">
                Open a short enquiry form; we’ll review your project and get in touch about the
                next steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
