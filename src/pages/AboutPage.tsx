import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ABOUT_COLLABORATION_STEPS } from '../data/process';
import { sitePath } from '../utils/navigation';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  ApprovedTestimonial,
  ClientFeedbackSection,
} from '../components/ClientFeedbackSection';

interface AboutPageProps {
  onNavigate: (path: string, preselectedService?: string) => void;
}

// Keep empty until the owner supplies a verified client quote for Section 6.
const APPROVED_TESTIMONIALS: ApprovedTestimonial[] = [];

const AUDIENCES = [
  {
    number: '01',
    title: 'Practices & wellness',
    description:
      'Help patients find the right treatment, get clear information and book online.',
    projectId: 'tcm' as const,
  },
  {
    number: '02',
    title: 'Shops & e-commerce',
    description:
      'Make it easy for customers to find products, place an order and pay securely.',
    projectId: null,
  },
  {
    number: '03',
    title: 'Local businesses & services',
    description:
      'Present services clearly, build trust and make it simple to request a quote or get in touch.',
    projectId: 'samaritains' as const,
  },
];

const INDUSTRIES = [
  'Beauty & personal care',
  'Health & wellness',
  'E-commerce & retail',
  'Local businesses',
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const featuredProject = PROJECTS.find((p) => p.id === 'tcm')!;

  const scrollToEnquiry = () => {
    document.getElementById('talk-about-your-project')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      {/* ============================================================
          01 — MEET MARIO, FOUNDER OF AGENCE 25 (Balanced text-led split layout)
          ============================================================ */}
      <section
        aria-labelledby="about-hero-heading"
        className="section relative overflow-hidden bg-[#FAFAF8]"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[640px] opacity-60"
        />

        <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">ABOUT AGENCE 25</p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h1
              id="about-hero-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="text-[#0B1220]">Meet Mario, founder of </span>
              <span className="text-[#0693E3]">Agence 25.</span>
            </h1>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>Tell Mario about your project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#D9E5EF] space-y-6">
            <div className="space-y-4 text-[#334155] text-base leading-[1.55]">
              <p>
                Hi, I’m Mario, the founder of Agence 25, based in Zürich. I help businesses
                create websites, online stores, booking systems and AI automation, with a personal,
                hands-on approach.
              </p>
              <p>
                I founded Agence 25 in 2024. You can speak with me in German, French or English.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-[#D9E5EF]">
              <div>
                <dt className="font-label uppercase text-[#64748B]">Location</dt>
                <dd className="text-sm font-semibold text-[#0B1220] mt-1">Zürich</dd>
              </div>
              <div>
                <dt className="font-label uppercase text-[#64748B]">Founded</dt>
                <dd className="text-sm font-semibold text-[#0B1220] mt-1 tabular-nums">2024</dd>
              </div>
              <div>
                <dt className="font-label uppercase text-[#64748B]">Languages</dt>
                <dd className="text-sm font-semibold text-[#0B1220] mt-1">DE / FR / EN</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ============================================================
          02 — WHY I STARTED AGENCE 25 (Clean editorial story)
          ============================================================ */}
      <section
        id="why-agence25"
        aria-labelledby="about-story-heading"
        className="section bg-[#FAFAF8] border-t border-[#D9E5EF]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">02 / MY STORY</p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h2
              id="about-story-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[#0B1220]">Why I started</span>
              <span className="block text-[#0693E3]">Agence 25.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 max-w-2xl">
            <div className="space-y-4 text-[#334155] text-base leading-[1.55]">
              <p>
                I founded Agence 25 in 2024 to help business owners get real value from their
                online presence.
              </p>
              <p>
                I wanted to bring together design, technology and a practical business mindset to
                create websites that look good, work reliably and support business growth.
              </p>
            </div>

            <div className="border-l-2 border-[#0693E3] bg-[#E8F5FD] p-6 space-y-1.5">
              <h3 className="text-base font-extrabold text-[#0B1220]">What drives me?</h3>
              <p className="text-base text-[#334155] leading-[1.55]">
                Working with business owners, understanding their goals and turning them into clear,
                practical digital solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          03 — WHO I WORK WITH (Accurate project imagery, reduced nested boxes)
          ============================================================ */}
      <section
        id="who-i-work-with"
        aria-labelledby="about-who-heading"
        className="section bg-[#E8F5FD] border-t border-[#CBE6FA]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[#334155]">03 / WHO I WORK WITH</p>
                <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
              </div>

              <h2
                id="about-who-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[#0B1220]">I work with businesses</span>
                <span className="block text-[#0693E3]">
                  that want a stronger online presence.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#CBE6FA]">
              <p className="text-[#334155] text-base leading-[1.55] max-w-md">
                Different businesses, similar goals: be found, build trust and make it easy for
                customers to take action.
              </p>
            </div>
          </div>

          <div className="hairline-grid bg-[#CBE6FA] border border-[#CBE6FA] grid-cols-1 md:grid-cols-3">
            {AUDIENCES.map((item) => {
              const proj = item.projectId
                ? PROJECTS.find((p) => p.id === item.projectId)
                : undefined;
              return (
                <article
                  key={item.title}
                  className="bg-white flex flex-col justify-between"
                >
                  <div>
                    {proj ? (
                      <div className="aspect-[16/10] bg-[#050B17] overflow-hidden border-b border-[#D9E5EF]">
                        <img
                          src={sitePath(proj.image)}
                          alt={proj.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[#0B1526] text-white p-7 flex flex-col justify-between border-b border-[#D9E5EF]">
                        <span className="font-label uppercase text-[#56C4FF]">
                          Custom online stores
                        </span>
                        <p className="text-lg font-extrabold leading-[1.2]">
                          Structured product discovery, clear pricing, and seamless checkout.
                        </p>
                      </div>
                    )}

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <span className="font-label text-[#006DAA] tabular-nums block">
                        {item.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#0B1220]">{item.title}</h3>
                      <p className="text-base text-[#334155] leading-[1.55]">{item.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Minimal Hairline Industry Strip */}
          <div className="mt-10 pt-8 border-t border-[#CBE6FA] flex flex-wrap items-center justify-between gap-4">
            <span className="font-label uppercase text-[#334155]">Industries</span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold text-[#0B1220]">
              {INDUSTRIES.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          04 — WHAT IT'S LIKE TO WORK WITH ME (5-col hairline editorial grid)
          ============================================================ */}
      <section
        id="working-together"
        aria-labelledby="about-collab-heading"
        className="section bg-[#FAFAF8] border-t border-[#D9E5EF]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[#334155]">
                  04 / WHAT IT’S LIKE TO WORK WITH ME
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
              </div>

              <h2
                id="about-collab-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[#0B1220]">A simple, collaborative journey</span>
                <span className="block text-[#0693E3]">
                  from idea to a successful launch.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#D9E5EF] space-y-3">
              <p className="text-[#334155] text-base leading-[1.55]">
                I work closely with you at every step, from understanding your goals to launch and
                beyond, so you always feel informed, involved and supported.
              </p>
              <p className="text-sm font-semibold text-[#006DAA]">
                My goal is to keep you informed about what happens next.
              </p>
            </div>
          </div>

          <div className="hairline-grid bg-[#D9E5EF] border border-[#D9E5EF] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_COLLABORATION_STEPS.map((step) => (
              <article key={step.step} className="bg-white p-6 sm:p-7 flex flex-col gap-4">
                <div className="text-3xl font-extrabold text-[#0693E3] tabular-nums pb-3 border-b border-[#D9E5EF]">
                  {step.step}
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1220]">{step.title}</h3>
                <p className="text-sm text-[#334155] leading-[1.55]">{step.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-base font-semibold text-[#0B1220]">
            A clear process, direct communication, and support after launch.
          </p>
        </div>
      </section>

      {/* ============================================================
          05 — A PROJECT THAT SHOWS HOW I THINK (Single featured TCM example)
          ============================================================ */}
      <section
        id="design-decisions"
        aria-labelledby="about-thinking-heading"
        className="section bg-[#E8F5FD] border-t border-[#CBE6FA]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[#334155]">
                  05 / A PROJECT THAT SHOWS HOW I THINK
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
              </div>

              <h2
                id="about-thinking-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[#0B1220]">The thinking behind </span>
                <span className="text-[#0693E3]">the design.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#CBE6FA]">
              <p className="text-[#334155] text-base leading-[1.55]">
                A closer look at one decision behind a real project and the problem it was intended
                to solve.
              </p>
            </div>
          </div>

          {featuredProject.designDecision && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div className="pb-4 border-b border-[#CBE6FA]">
                  <p className="font-label text-[#006DAA] uppercase">
                    {featuredProject.industry}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] mt-1">
                    {featuredProject.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  <h4 className="text-base font-extrabold text-[#0B1220]">Design decision</h4>
                  <p className="text-base text-[#334155] leading-[1.55]">
                    {featuredProject.designDecision.decision}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#CBE6FA]">
                  <p className="font-label uppercase text-[#006DAA]">Intended benefit</p>
                  <p className="text-base text-[#334155] leading-[1.55]">
                    {featuredProject.designDecision.intendedBenefit}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={sitePath(featuredProject.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(featuredProject.route);
                    }}
                    className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-none bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors"
                  >
                    <span>View the full project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden border border-[#CBE6FA] bg-white">
                  <img
                    src={sitePath(featuredProject.image)}
                    alt={featuredProject.imageAlt}
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          06 — A CLIENT'S VIEW (Hidden until approved client quote is available)
          ============================================================ */}
      <ClientFeedbackSection testimonials={APPROVED_TESTIMONIALS} onNavigate={onNavigate} />

      {/* ============================================================
          07 — TALK ABOUT YOUR PROJECT
          ============================================================ */}
      <section
        id="talk-about-your-project"
        aria-labelledby="about-contact-heading"
        className="section relative bg-[#FAFAF8] border-t border-[#D9E5EF] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[560px] opacity-50"
        />

        <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[#334155]">
                07 / TALK ABOUT YOUR PROJECT
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
            </div>

            <h2
              id="about-contact-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="text-[#0B1220]">Talk about </span>
              <span className="text-[#0693E3]">your project.</span>
            </h2>

            <p className="text-[#334155] text-base leading-[1.55] max-w-md">
              Share what you’d like to improve, and we can talk about how I can help your business
              move forward.
            </p>

            <p className="font-label uppercase text-[#334155] pt-2 border-t border-[#D9E5EF]">
              Zürich · DE / FR / EN
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#D9E5EF] p-6 sm:p-10">
              <EnquiryForm mode="about" onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
