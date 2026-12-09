import { Calendar, FileCheck2, Globe, MapPin, MessageSquare } from 'lucide-react';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';
import { EnquiryForm } from '../components/EnquiryForm';

interface ContactPageProps {
  preselectedService?: string;
}

const AFTER_SUBMISSION = [
  {
    icon: MessageSquare,
    title: '1. You send your enquiry',
    detail: 'Share a few details about your project, goals, and what you need.',
  },
  {
    icon: Calendar,
    title: '2. We discuss your goals',
    detail: 'A short call or message to understand your needs before any commitment.',
  },
  {
    icon: FileCheck2,
    title: '3. You get a clear proposal',
    detail: 'A project plan, estimated timeline, and clear pricing where a proposal is appropriate.',
  },
];

export function ContactPage({ preselectedService }: ContactPageProps) {
  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      <section
        aria-labelledby="contact-page-heading"
        className="relative py-16 sm:py-24 bg-[#FAFAF8] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[640px] opacity-70"
        />

        <div className="container-agence relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Intro, Zürich & Languages, What Happens Next */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[#334155]">
                  GET IN TOUCH
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
              </div>

              <h1
                id="contact-page-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                <span className="block text-[#0B1220]">Talk about</span>
                <span className="block text-[#0693E3]">your project.</span>
              </h1>

              <p className="text-[#334155] text-base leading-[1.55]">
                Hi, I’m Mario, founder of Agence 25. Share what you’d like to build or improve, and
                we’ll review your project and get back to you about the next step.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-label uppercase text-[#0B1220]">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-none bg-white border border-[#D9E5EF]">
                <MapPin className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                <span>Zürich, Switzerland</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-none bg-white border border-[#D9E5EF]">
                <Globe className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                <span>DE / FR / EN</span>
              </span>
            </div>

            <div className="rounded-none bg-white border border-[#D9E5EF] p-6 space-y-4">
              <h2 className="text-base font-extrabold text-[#0B1220]">
                What happens after submission
              </h2>
              <div className="space-y-4">
                {AFTER_SUBMISSION.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-none bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center shrink-0 text-[#0693E3]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#0B1220]">{step.title}</h3>
                        <p className="text-xs text-[#334155] leading-relaxed mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Shared Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-none bg-white border border-[#D9E5EF] p-6 sm:p-9">
              <EnquiryForm mode="home" preselectedService={preselectedService} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
