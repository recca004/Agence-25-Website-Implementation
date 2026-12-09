import { sitePath } from '../utils/sitePath';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { ServiceItem, getServiceById } from '../data/services';
import { DETAILED_PROCESS_STAGES } from '../data/process';
import { Accordion } from '../components/Accordion';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string, preselectedService?: string) => void;
}

export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const relatedServices = service.relatedServices
    .map((id) => getServiceById(id))
    .filter((s): s is ServiceItem => Boolean(s));

  const relevantProjects = service.confirmedProjects
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const faqItems = service.faqs.map((faq, idx) => ({
    id: `${service.slug}-faq-${idx}`,
    question: faq.question,
    answer: faq.answer,
    icon: 'layers' as const,
  }));

  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      {/* Service Hero */}
      <section
        aria-labelledby="service-detail-heading"
        className="relative py-16 sm:py-24 bg-[#FAFAF8] overflow-hidden border-b border-[#D9E5EF]"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[620px] opacity-75"
        />

        <div className="container-agence relative z-10 space-y-6 max-w-4xl">
          <a
            href={sitePath('/services/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services/');
            }}
            className="inline-flex items-center gap-2 min-h-[40px] font-label uppercase text-[#334155] hover:text-[#0B1220] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all services</span>
          </a>

          <div className="flex items-center gap-3">
            <p className="font-label uppercase text-[#006DAA] tabular-nums">
              {service.number} / SERVICE OVERVIEW (DRAFT TEMPLATE)
            </p>
            <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
          </div>

          <h1
            id="service-detail-heading"
            className="font-extrabold tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: 'var(--h1-size)' }}
          >
            {service.overviewTitle}
          </h1>

          <p className="text-base sm:text-lg text-[#334155] leading-[1.55] max-w-2xl">
            {service.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={sitePath('/contact/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact/', service.formOptionLabel);
              }}
              className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm sm:text-base font-semibold transition-colors"
            >
              <span>Discuss your project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={sitePath('/process/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/process/');
              }}
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-none bg-white border border-[#D9E5EF] hover:border-[#0693E3] text-[#0B1220] text-sm sm:text-base font-semibold transition-colors"
            >
              <span>See our process</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Customer Problems & Goals + Description */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="container-agence grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-label uppercase text-[#334155]">
              THE APPROACH
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
              {service.overviewDescription}
            </h2>
            <p className="text-base text-[#334155] leading-[1.55]">
              {service.detailedDescription}
            </p>

            <div className="rounded-none bg-[#E8F5FD] border border-[#CBE6FA] p-5 space-y-2 mt-6">
              <div className="flex items-center gap-2 font-label uppercase text-[#006DAA]">
                <Info className="w-4 h-4" aria-hidden="true" />
                <span>Phase 2 draft structure</span>
              </div>
              <ul className="space-y-1 text-xs text-[#334155] list-disc pl-4">
                {service.draftNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="font-label uppercase text-[#334155]">
              CUSTOMER PROBLEMS &amp; GOALS
            </p>
            <div className="space-y-4">
              {service.problemsAndGoals.map((item) => (
                <div
                  key={item.title}
                  className="rounded-none bg-white border border-[#D9E5EF] p-5 space-y-1.5"
                >
                  <h3 className="text-base font-extrabold text-[#0B1220]">{item.title}</h3>
                  <p className="text-sm text-[#334155] leading-[1.55]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 sm:py-20 bg-[#E8F5FD] border-y border-[#CBE6FA]">
        <div className="container-agence grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-label uppercase text-[#334155]">
              WHAT’S INCLUDED
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
              Typical scope elements
            </h2>
            <p className="text-base text-[#334155] leading-[1.55]">
              Exact deliverables are agreed in your project scope before work starts. No fixed
              packages or prices are assumed here.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-none bg-white border border-[#D9E5EF] p-6 sm:p-8">
            <ul className="space-y-3.5">
              {service.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#0B1220]">
                  <span className="w-6 h-6 rounded-none bg-[#E8F5FD] border border-[#CBE6FA] text-[#0693E3] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Relevant Project Examples */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="container-agence space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-label uppercase text-[#334155]">
                RELEVANT PROJECTS
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                Related portfolio examples
              </h2>
            </div>
            <a
              href={sitePath('/work/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work/');
              }}
              className="inline-flex items-center gap-2 min-h-[40px] font-label uppercase text-[#006DAA] hover:text-[#0B1220]"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {relevantProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relevantProjects.map((proj) => (
                <a
                  key={proj.id}
                  href={sitePath(proj.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(proj.route);
                  }}
                  className="group rounded-none bg-white border border-[#D9E5EF] hover:border-[#0693E3] overflow-hidden flex flex-col transition-colors"
                >
                  <div className="aspect-[16/10] bg-[#050B17] overflow-hidden border-b border-[#D9E5EF]">
                    <img
                      src={proj.image}
                      alt={proj.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#0B1220]">{proj.title}</h3>
                      <p className="font-label uppercase text-[#334155] mt-1">{proj.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0693E3] shrink-0" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="rounded-none bg-[#E8F5FD] border border-[#CBE6FA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-base text-[#334155] leading-[1.55] max-w-2xl">
                Confirmed public project examples specifically for {service.overviewTitle.toLowerCase()} are
                pending owner selection. You can review our currently published projects in the Work
                overview.
              </p>
              <a
                href={sitePath('/work/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-none bg-white border border-[#D9E5EF] hover:border-[#0693E3] text-sm font-semibold text-[#0B1220] whitespace-nowrap self-start sm:self-center"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Compact Process Overview */}
      <section className="py-16 sm:py-20 bg-[#050B17] text-white border-t border-[#1E2E4A]">
        <div className="container-agence space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-label uppercase text-[#25A4F0]">
                HOW WE WORK
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">Five-stage project process</h2>
            </div>
            <a
              href={sitePath('/process/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/process/');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-none border border-[#1E2E4A] hover:border-[#25A4F0] text-sm font-semibold text-white hover:text-[#25A4F0] transition-colors"
            >
              <span>Full process overview</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DETAILED_PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-none bg-[#0A1428] border border-[#1E2E4A] p-5 space-y-2"
              >
                <span className="font-label text-[#25A4F0] tabular-nums block">
                  {stage.step}
                </span>
                <h3 className="text-base font-extrabold text-white">{stage.title}</h3>
                <p className="text-xs text-[#D1D5DB] leading-relaxed">{stage.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services + FAQ */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="container-agence grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="font-label uppercase text-[#334155]">
                FREQUENTLY ASKED QUESTIONS
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                Common questions
              </h2>
            </div>
            <Accordion items={faqItems} variant="light" defaultOpenId={faqItems[0]?.id} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-label uppercase text-[#334155]">
                RELATED SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                Services that pair well
              </h2>
            </div>

            <div className="space-y-3">
              {relatedServices.map((rel) => (
                <a
                  key={rel.id}
                  href={sitePath(rel.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.route);
                  }}
                  className="flex items-center justify-between gap-4 rounded-none bg-white border border-[#D9E5EF] hover:border-[#0693E3] p-5 transition-colors"
                >
                  <div>
                    <span className="font-label text-[#006DAA] tabular-nums block mb-1">
                      {rel.number}
                    </span>
                    <h3 className="text-base font-extrabold text-[#0B1220]">
                      {rel.overviewTitle}
                    </h3>
                    <p className="text-xs text-[#334155] mt-1">{rel.overviewDescription}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0693E3] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Enquiry CTA */}
      <section className="py-16 sm:py-20 bg-[#E8F5FD] border-t border-[#CBE6FA]">
        <div className="container-agence flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-label uppercase text-[#006DAA]">
              GET STARTED
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
              Ready to discuss {service.overviewTitle.toLowerCase()}?
            </h2>
            <p className="text-base text-[#334155] leading-[1.55]">
              Share what you have in mind. We’ll review your project and recommend the next step
              with no obligation.
            </p>
          </div>

          <a
            href={sitePath('/contact/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact/', service.formOptionLabel);
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-base font-semibold whitespace-nowrap self-start md:self-center transition-colors"
          >
            <span>Tell Mario about your project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
