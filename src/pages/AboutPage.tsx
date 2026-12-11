import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ABOUT_COLLABORATION_STEPS } from '../data/process';
import { sitePath } from '../utils/navigation';
import {
  ApprovedTestimonial,
  ClientFeedbackSection,
} from '../components/ClientFeedbackSection';

interface AboutPageProps {
  onNavigate: (path: string, preselectedService?: string) => void;
}

// Keep empty until the owner supplies a verified client quote.
const APPROVED_TESTIMONIALS: ApprovedTestimonial[] = [];

const AUDIENCES = [
  {
    number: '01',
    title: 'Practices & wellness',
    description:
      'Help patients find the right treatment, read clear practice information, and book appointments online.',
    projectId: 'tcm' as const,
  },
  {
    number: '02',
    title: 'Shops & e-commerce',
    description:
      'Make it straightforward for customers to browse products, place orders, and pay securely.',
    projectId: null,
  },
  {
    number: '03',
    title: 'Local businesses & services',
    description:
      'Present your services clearly, build confidence early, and make requesting a quote or contacting you simple.',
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
  const contactSectionNumber = APPROVED_TESTIMONIALS.length > 0 ? '06' : '05';

  const scrollToEnquiry = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById('talk-about-your-project')
      ?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <main
      id="main-content"
      className="bg-[var(--theme-background)] text-[var(--theme-text)] pt-[var(--header-height)] transition-colors duration-200"
    >
      {/* ============================================================
          01 — MEET MARIO, FOUNDER OF AGENCE 25 (Balanced text-led split layout)
          ============================================================ */}
      <section
        aria-labelledby="about-hero-heading"
        className="section section-showcase relative overflow-hidden bg-[var(--theme-background)]"
      >
        <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                01 / ABOUT AGENCE 25
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h1
              id="about-hero-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="text-[var(--theme-text)]">Meet Mario, founder of </span>
              <span className="text-[var(--theme-accent)]">Agence 25.</span>
            </h1>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>Tell Mario about your project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-6">
            <div className="space-y-4 text-[var(--theme-text-secondary)] text-base leading-[1.55]">
              <p>
                Hi, I’m Mario, the founder of Agence 25, based in Zürich. I help businesses create
                websites, online stores, booking systems, and AI automation, with a personal,
                hands-on approach.
              </p>
              <p>
                I founded Agence 25 in 2024. You can speak with me in German, French, or English.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--theme-border)]">
              <div>
                <dt className="font-label uppercase text-[var(--theme-text-muted)]">Location</dt>
                <dd className="text-sm font-semibold text-[var(--theme-text)] mt-1">Zürich</dd>
              </div>
              <div>
                <dt className="font-label uppercase text-[var(--theme-text-muted)]">Founded</dt>
                <dd className="text-sm font-semibold text-[var(--theme-text)] mt-1 tabular-nums">
                  2024
                </dd>
              </div>
              <div>
                <dt className="font-label uppercase text-[var(--theme-text-muted)]">Languages</dt>
                <dd className="text-sm font-semibold text-[var(--theme-text)] mt-1">
                  DE / FR / EN
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ============================================================
          02 — WHY I STARTED AGENCE 25 (Focused founder story)
          ============================================================ */}
      <section
        id="why-agence25"
        aria-labelledby="about-story-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                02 / MY STORY
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h2
              id="about-story-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[var(--theme-text)]">Why I started</span>
              <span className="block text-[var(--theme-accent)]">Agence 25.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 max-w-2xl">
            <div className="space-y-4 text-[var(--theme-text-secondary)] text-base leading-[1.55]">
              <p>
                Many business owners end up coordinating separate freelancers or waiting through slow
                agency handoffs just to get a dependable website online. I launched Agence 25 in
                2024 so you can work directly with the person planning, designing, and building your
                solution.
              </p>
              <p>
                My focus is bringing clear visual design, clean engineering, and practical business
                priorities together—creating websites and workflows that work reliably and deliver
                real day-to-day value.
              </p>
            </div>

            <div className="border-l-2 border-[var(--color-brand)] bg-[var(--theme-surface-alt)] p-6 space-y-1.5">
              <h3 className="text-base font-extrabold text-[var(--theme-text)]">What drives me?</h3>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                Working directly with business owners, understanding their goals, and turning them
                into clear, practical digital solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          03 — WHO I WORK WITH (Customer-focused, restrained grid)
          ============================================================ */}
      <section
        id="who-i-work-with"
        aria-labelledby="about-who-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  03 / WHO I WORK WITH
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="about-who-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[var(--theme-text)]">I work with businesses</span>
                <span className="block text-[var(--theme-accent)]">
                  that want a stronger online presence.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)]">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                Different businesses, similar priorities: be easy to find, earn visitor trust, and
                make the next step simple for customers.
              </p>
            </div>
          </div>

          <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 md:grid-cols-3">
            {AUDIENCES.map((item) => {
              const proj = item.projectId
                ? PROJECTS.find((p) => p.id === item.projectId)
                : undefined;
              return (
                <article
                  key={item.title}
                  className="bg-[var(--theme-surface)] flex flex-col justify-between"
                >
                  <div>
                    {proj ? (
                      <div className="aspect-[16/10] bg-[var(--theme-background)] overflow-hidden border-b border-[var(--theme-border)]">
                        <img
                          src={sitePath(proj.image)}
                          alt={proj.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[var(--theme-surface-alt)] text-[var(--theme-text)] p-7 flex flex-col justify-between border-b border-[var(--theme-border)]">
                        <span className="font-label uppercase text-[var(--theme-accent-text)]">
                          Custom online stores
                        </span>
                        <p className="text-lg font-extrabold leading-[1.2] text-[var(--theme-text)]">
                          Structured product discovery, clear pricing, and seamless checkout.
                        </p>
                      </div>
                    )}

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <span className="font-label text-[var(--theme-accent-text)] tabular-nums block">
                        {item.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-[var(--theme-text)]">
                        {item.title}
                      </h3>
                      <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-between gap-4">
            <span className="font-label uppercase text-[var(--theme-text-muted)]">Industries</span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold text-[var(--theme-text)]">
              {INDUSTRIES.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          04 — WHAT IT'S LIKE TO WORK WITH ME (First-person 5-stage grid)
          ============================================================ */}
      <section
        id="working-together"
        aria-labelledby="about-collab-heading"
        className="section section-compact bg-[var(--theme-background)] border-t border-[var(--theme-border)]"
      >
        <div className="container-standard">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  04 / WHAT IT’S LIKE TO WORK WITH ME
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="about-collab-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[var(--theme-text)]">Working together,</span>
                <span className="block text-[var(--theme-accent)]">from idea to launch.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-3">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55]">
                I work closely with you from initial planning through launch and ongoing support,
                keeping you informed at every milestone.
              </p>
              <a
                href={sitePath('/process/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/process/');
                }}
                className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
              >
                <span>See the detailed five-stage process</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_COLLABORATION_STEPS.map((step) => (
              <article
                key={step.step}
                className="bg-[var(--theme-surface)] p-6 sm:p-7 flex flex-col gap-4"
              >
                <div className="text-3xl font-extrabold text-[var(--theme-accent-text)] tabular-nums pb-3 border-b border-[var(--theme-border)]">
                  {step.step}
                </div>
                <h3 className="text-lg font-extrabold text-[var(--theme-text)]">{step.title}</h3>
                <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 hairline-grid bg-[var(--theme-border)] border border-[var(--theme-border)] grid-cols-1 md:grid-cols-3">
            <div className="bg-[var(--theme-surface-alt)] p-6 sm:p-7 space-y-3">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                WHAT MARIO HANDLES
              </p>
              <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                Strategy, design, and build
              </h3>
              <ul className="list-disc pl-4 space-y-2 text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                <li>Project structure, layout concept, and visual design</li>
                <li>Responsive front-end development and clean code</li>
                <li>Agreed booking, e-commerce, or workflow integrations</li>
                <li>Testing, launch preparation, and agreed post-launch care</li>
              </ul>
            </div>

            <div className="bg-[var(--theme-surface-alt)] p-6 sm:p-7 space-y-3">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                WHAT YOU PROVIDE
              </p>
              <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                Business context and materials
              </h3>
              <ul className="list-disc pl-4 space-y-2 text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                <li>Your goals, services, pricing, and practical priorities</li>
                <li>Existing website, tool, or hosting access where relevant</li>
                <li>Text, imagery, and real business information to feature</li>
                <li>Decisions and feedback at each agreed milestone</li>
              </ul>
            </div>

            <div className="bg-[var(--theme-surface-alt)] p-6 sm:p-7 space-y-3">
              <p className="font-label uppercase text-[var(--theme-accent-text)]">
                WHEN YOU REVIEW
              </p>
              <h3 className="text-lg font-extrabold text-[var(--theme-text)]">
                Clear checkpoints before each step
              </h3>
              <ul className="list-disc pl-4 space-y-2 text-sm text-[var(--theme-text-secondary)] leading-[1.55]">
                <li>Scope and schedule agreed before design starts</li>
                <li>Design concept reviewed before development begins</li>
                <li>Feedback via comments, call, or shared list incorporated</li>
                <li>Working preview checked and signed off prior to launch</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          05 — A CLIENT'S VIEW (Hidden until an approved client quote is available)
          ============================================================ */}
      <ClientFeedbackSection
        testimonials={APPROVED_TESTIMONIALS}
        sectionNumber="05"
        onNavigate={onNavigate}
      />

      {/* ============================================================
          05 / 06 — TALK ABOUT YOUR PROJECT
          ============================================================ */}
      <section
        id="talk-about-your-project"
        aria-labelledby="about-contact-heading"
        className="section section-cta relative bg-[var(--theme-background)] border-t border-[var(--theme-border)] overflow-hidden"
      >
        <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                {contactSectionNumber} / TALK ABOUT YOUR PROJECT
              </p>
              <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
            </div>

            <h2
              id="about-contact-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="text-[var(--theme-text)]">Talk about </span>
              <span className="text-[var(--theme-accent)]">your project.</span>
            </h2>

            <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
              Share what you’d like to improve, and we can talk about how I can help your business
              move forward.
            </p>

            <p className="font-label uppercase text-[var(--theme-text-secondary)] pt-2 border-t border-[var(--theme-border)]">
              Zürich · DE / FR / EN
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 sm:p-10 space-y-5">
              <h3 className="text-xl font-bold text-[var(--theme-text)]">
                Start with the project enquiry.
              </h3>
              <p className="text-base text-[var(--theme-text-secondary)] leading-[1.55] max-w-xl">
                The dedicated project enquiry covers goals, scope, budget and timing — the details
                that help us prepare a useful answer before the first conversation.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <a
                  href={sitePath('/start-a-project/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/start-a-project/');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-base font-semibold transition-colors"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={sitePath('/contact/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
                >
                  <span>Or send a general message</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
