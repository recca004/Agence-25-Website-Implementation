import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  FileText,
  Globe,
  Handshake,
  Headphones,
  Laptop,
  MapPin,
  MessageSquare,
  Rocket,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  User,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';
import { ABOUT_COLLABORATION_STEPS } from '../data/process';
import { BlueRibbonBackdrop } from '../components/BlueRibbonBackdrop';
import { EnquiryForm } from '../components/EnquiryForm';

interface AboutPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

const AUDIENCES = [
  {
    title: 'Practices & wellness',
    description:
      'Help patients find the right treatment, get clear information and book online.',
    projectId: 'tcm' as const,
    icon: Sparkles,
  },
  {
    title: 'Shops & e-commerce',
    description:
      'Make it easy for customers to find products, place an order and pay securely.',
    projectId: 'lia-noble' as const,
    icon: ShoppingCart,
    captionNote: 'Personal brand & content showcase (illustrative category pairing)',
  },
  {
    title: 'Local businesses & services',
    description:
      'Present services clearly, build trust and make it simple to request a quote or get in touch.',
    projectId: 'samaritains' as const,
    icon: MapPin,
  },
];

const INDUSTRIES = [
  { label: 'Beauty & personal care', icon: Scissors },
  { label: 'Health & wellness', icon: Sparkles },
  { label: 'E-commerce & retail', icon: ShoppingBag },
  { label: 'Local businesses', icon: Building2 },
];

const COLLAB_ICONS = [Handshake, Laptop, MessageSquare, Rocket, Headphones];

export function AboutPage({ onSelectProject }: AboutPageProps) {
  const featuredOptions = PROJECTS.filter((p) => Boolean(p.designDecision));
  const [featuredId, setFeaturedId] = useState<'tcm' | 'samaritains'>('tcm');
  const featuredProject =
    featuredOptions.find((p) => p.id === featuredId) ?? featuredOptions[0];
  const tcmProject = PROJECTS.find((p) => p.id === 'tcm')!;

  const scrollToEnquiry = () => {
    document.getElementById('talk-about-your-project')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content" className="bg-[#FAFAF8] text-[#0B1220] pt-[72px]">
      {/* ============================================================
          14.1 — MEET MARIO, FOUNDER OF AGENCE 25
          ============================================================ */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-b from-[#FAFAF8] to-[#F1F7FC]"
      >
        <div className="container-agence relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                ABOUT AGENCE 25
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>

            <h1
              id="about-hero-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="block text-[#0B1220]">Meet Mario,</span>
              <span className="block text-[#0B1220]">founder of</span>
              <span className="block text-[#0693E3]">Agence 25.</span>
            </h1>

            <div className="space-y-4 text-[#334155] text-base sm:text-lg leading-relaxed max-w-xl">
              <p>
                Hi, I’m Mario, the founder of Agence 25, based in Zürich. I help businesses
                create websites, online stores, booking systems and AI automation, with a personal,
                hands-on approach.
              </p>
              <p>
                I founded Agence 25 in 2024. You can speak with me in German, French or English.
              </p>
            </div>

            {/* Info strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm text-[#0B1220]">
              <div className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                <span>Based in Zürich</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                <span className="tabular-nums">Founded in 2024</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                <span>DE / FR / EN</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>Tell Mario about your project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <BlueRibbonBackdrop
              variant="right-sweep"
              theme="light"
              className="absolute -inset-8 w-[115%] h-[115%] opacity-85"
            />
            <div className="relative rounded-[24px] border border-[#D9E5EF] bg-gradient-to-br from-[#EDF6FD] to-[#DCECFB] aspect-[4/3] flex flex-col items-center justify-center p-8 text-center shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-white border border-[#CBE6FA] inline-flex items-center justify-center text-[#006DAA] mb-4">
                <User className="w-8 h-8" aria-hidden="true" />
              </div>
              <p className="font-label text-xs uppercase tracking-wider text-[#006DAA]">
                Missing asset — Genuine founder photograph
              </p>
              <p className="text-sm text-[#334155] max-w-sm mt-2 leading-relaxed">
                Reserved for Mario’s approved portrait. Fictional AI portraits are intentionally
                excluded.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          14.2 — WHY I STARTED AGENCE 25
          ============================================================ */}
      <section
        id="why-agence25"
        aria-labelledby="about-story-heading"
        className="relative py-20 sm:py-24 bg-[#FAFAF8] border-t border-[#D9E5EF] overflow-hidden"
      >
        <div className="container-agence grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                02 / MY STORY
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>

            <h2
              id="about-story-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[#0B1220]">Why I started</span>
              <span className="block text-[#0693E3]">Agence 25.</span>
            </h2>

            <div className="space-y-4 text-[#334155] text-base sm:text-lg leading-relaxed max-w-xl">
              <p>
                I founded Agence 25 in 2024 to help business owners get real value from their
                online presence.
              </p>
              <p>
                I wanted to bring together design, technology and a practical business mindset to
                create websites that look good, work reliably and support business growth.
              </p>
            </div>

            <div className="rounded-2xl bg-[#E8F5FD] border border-[#CBE6FA] p-5 sm:p-6 flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-white border border-[#CBE6FA] inline-flex items-center justify-center shrink-0 text-[#0693E3]">
                <Handshake className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0B1220]">What drives me?</h3>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Working with business owners, understanding their goals and turning them into
                  clear, practical digital solutions.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <BlueRibbonBackdrop
              variant="top-corner"
              theme="light"
              className="absolute -right-8 -top-10 w-[480px] opacity-75"
            />
            <div className="relative rounded-[24px] border border-[#D9E5EF] bg-white p-7 sm:p-9 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#D9E5EF] pb-4">
                <span className="font-label text-xs uppercase tracking-wider text-[#006DAA]">
                  Illustrative studio overview
                </span>
                <span className="font-label text-xs text-[#64748B]">Zürich · Est. 2024</span>
              </div>

              {/* Clean architectural wireframe diagram instead of fake office photo */}
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 rounded-xl bg-[#F3F8FC] border border-[#D9E5EF] p-4 space-y-2.5">
                  <div className="h-2.5 w-20 rounded bg-[#0693E3]/35" />
                  <div className="h-16 rounded-lg bg-white border border-[#D9E5EF]" />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-8 rounded bg-white border border-[#D9E5EF]" />
                    <div className="h-8 rounded bg-[#E8F5FD] border border-[#CBE6FA]" />
                  </div>
                </div>
                <div className="rounded-xl bg-[#0B1220] p-4 text-white flex flex-col justify-between">
                  <span className="font-label text-[10px] text-[#56C4FF]">SYSTEM</span>
                  <div className="space-y-1.5">
                    <div className="h-2 w-full rounded bg-white/25" />
                    <div className="h-2 w-3/4 rounded bg-[#0693E3]" />
                    <div className="h-2 w-5/6 rounded bg-white/15" />
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#334155]">
                Illustrative wireframe composition. A genuine workspace photograph can replace this
                panel if you choose to feature one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          14.3 — WHO I WORK WITH
          ============================================================ */}
      <section
        id="who-i-work-with"
        aria-labelledby="about-who-heading"
        className="relative py-20 sm:py-24 bg-[#F1F7FC] border-t border-[#D9E5EF] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="top-corner"
          theme="light"
          className="absolute right-0 top-0 w-[560px] opacity-65"
        />

        <div className="container-agence relative z-10">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                03 / WHO I WORK WITH
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>

            <h2
              id="about-who-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-[#0B1220]">I work with businesses</span>
              <span className="block text-[#0693E3]">
                that want a stronger online presence.
              </span>
            </h2>

            <p className="text-[#334155] text-base sm:text-lg">
              Different businesses, similar goals: be found, build trust and make it easy for
              customers to take action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {AUDIENCES.map((item) => {
              const proj = PROJECTS.find((p) => p.id === item.projectId)!;
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-[20px] bg-white border border-[#D9E5EF] overflow-hidden flex flex-col shadow-sm"
                >
                  <div className="aspect-[16/10] bg-[#050B17] overflow-hidden border-b border-[#D9E5EF]">
                    <img
                      src={proj.image}
                      alt={proj.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex items-start gap-4 flex-1">
                    <span className="w-11 h-11 rounded-xl bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center shrink-0 text-[#0693E3]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[#0B1220]">{item.title}</h3>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {item.description}
                      </p>
                      {item.captionNote && (
                        <p className="text-[11px] text-[#64748B] pt-1">{item.captionNote}</p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Industry Strip */}
          <div className="mt-10 pt-8 border-t border-[#D9E5EF] flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-xs uppercase tracking-wider text-[#334155]">
              Industries
            </span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              {INDUSTRIES.map((ind) => {
                const Icon = ind.icon;
                return (
                  <div key={ind.label} className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0B1220]">
                    <span className="w-8 h-8 rounded-lg bg-white border border-[#D9E5EF] inline-flex items-center justify-center text-[#0693E3]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{ind.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          14.4 — WHAT IT'S LIKE TO WORK WITH ME (Selected 5-card light layout)
          ============================================================ */}
      <section
        id="working-together"
        aria-labelledby="about-collab-heading"
        className="relative py-20 sm:py-24 bg-[#FAFAF8] border-t border-[#D9E5EF] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[640px] opacity-70"
        />

        <div className="container-agence relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                  04 / WHAT IT’S LIKE TO WORK WITH ME
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
              </div>

              <h2
                id="about-collab-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.08]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[#0B1220]">A simple, collaborative journey</span>
                <span className="block text-[#0693E3]">
                  from idea to a successful launch.
                </span>
              </h2>

              <p className="text-[#334155] text-base sm:text-lg max-w-2xl">
                I work closely with you at every step, from understanding your goals to launch and
                beyond, so you always feel informed, involved and supported.
              </p>
            </div>

            {/* Working principle callout — NO quotation marks per Copy.md */}
            <div className="lg:col-span-5 rounded-2xl bg-[#E8F5FD] border border-[#CBE6FA] p-5 flex items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-white border border-[#CBE6FA] inline-flex items-center justify-center shrink-0 text-[#0693E3]">
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
              </span>
              <p className="text-sm sm:text-base font-medium text-[#0B1220]">
                My goal is to keep you informed about what happens next.
              </p>
            </div>
          </div>

          {/* 5 Collaborative Step Cards with thin blue connector */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-10 right-10 top-[106px] h-[2px] bg-[#0693E3]/35"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 relative z-10">
              {ABOUT_COLLABORATION_STEPS.map((step, idx) => {
                const Icon = COLLAB_ICONS[idx] ?? Handshake;
                return (
                  <article
                    key={step.step}
                    className="rounded-[20px] bg-white border border-[#D9E5EF] p-6 flex flex-col shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-label text-xs font-semibold px-2.5 py-1 rounded-md bg-[#E8F5FD] text-[#006DAA] tabular-nums">
                        {step.step}
                      </span>
                      <span className="w-11 h-11 rounded-xl bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center text-[#0693E3]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0B1220] mb-2">{step.title}</h3>
                    <p className="text-sm text-[#334155] leading-relaxed">{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm sm:text-base font-semibold text-[#0B1220]">
            <span className="w-9 h-9 rounded-xl bg-[#E8F5FD] border border-[#CBE6FA] inline-flex items-center justify-center text-[#0693E3] shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <p>A clear process, direct communication, and support after launch.</p>
          </div>
        </div>
      </section>

      {/* ============================================================
          14.5 — A PROJECT THAT SHOWS HOW I THINK
          ============================================================ */}
      <section
        id="design-decisions"
        aria-labelledby="about-thinking-heading"
        className="relative py-20 sm:py-24 bg-[#F1F7FC] border-t border-[#D9E5EF] overflow-hidden"
      >
        <div className="container-agence relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                  05 / A PROJECT THAT SHOWS HOW I THINK
                </p>
                <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
              </div>

              <h2
                id="about-thinking-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.08]"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="text-[#0B1220]">The thinking behind </span>
                <span className="text-[#0693E3]">the design.</span>
              </h2>

              <p className="text-[#334155] text-base sm:text-lg">
                A closer look at one decision behind a real project and the problem it was intended
                to solve.
              </p>
            </div>

            {/* Accessible manual switcher (since featured project selection is pending owner choice) */}
            <div
              role="group"
              aria-label="Featured project example"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#D9E5EF] self-start"
            >
              <button
                type="button"
                onClick={() => setFeaturedId('tcm')}
                aria-pressed={featuredId === 'tcm'}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  featuredId === 'tcm'
                    ? 'bg-[#0693E3] text-white'
                    : 'text-[#334155] hover:text-[#0B1220]'
                }`}
              >
                TCM Praxis
              </button>
              <button
                type="button"
                onClick={() => setFeaturedId('samaritains')}
                aria-pressed={featuredId === 'samaritains'}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  featuredId === 'samaritains'
                    ? 'bg-[#0693E3] text-white'
                    : 'text-[#334155] hover:text-[#0B1220]'
                }`}
              >
                Samaritains Fribourg
              </button>
            </div>
          </div>

          {featuredProject.designDecision && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="font-label text-xs text-[#006DAA] uppercase tracking-wider">
                    {featuredProject.designDecision.context}
                  </p>
                  <h3 className="text-2xl font-bold text-[#0B1220] mt-1">
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm text-[#334155] mt-0.5">{featuredProject.subtitle}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-base font-bold text-[#0B1220]">
                    Design decision (proposed rationale)
                  </h4>
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                    {featuredProject.designDecision.decision}
                  </p>
                  <p className="text-xs text-[#334155]">
                    Intended benefit: {featuredProject.designDecision.intendedBenefit}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#D9E5EF]">
                  {featuredProject.designDecision.points.map((pt) => (
                    <div key={pt.title} className="space-y-1">
                      <div className="text-xs font-bold text-[#0B1220]">{pt.title}</div>
                      <p className="text-xs text-[#334155] leading-relaxed">{pt.detail}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(featuredProject)}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>View the full project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[20px] overflow-hidden border border-[#D9E5EF] bg-[#0B1220] shadow-lg">
                  <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0A1428] border-b border-white/10">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="ml-2 font-label text-[11px] text-[#9CA3AF] truncate">
                      {featuredProject.title}
                    </span>
                  </div>
                  <img
                    src={featuredProject.image}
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
          14.6 — A CLIENT'S VIEW (Variant 6 geometry; honest pending state — no fake quote or stars)
          ============================================================ */}
      <section
        id="client-feedback"
        aria-labelledby="about-client-view-heading"
        className="relative py-20 sm:py-24 bg-[#FAFAF8] border-t border-[#D9E5EF] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[600px] opacity-60"
        />

        <div className="container-agence relative z-10">
          <div className="max-w-2xl space-y-3 mb-10">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                06 / A CLIENT’S VIEW
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>
            <h2
              id="about-client-view-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="text-[#0B1220]">A client’s </span>
              <span className="text-[#0693E3]">view.</span>
            </h2>
            <p className="text-[#334155] text-base sm:text-lg">
              What it’s like to work with Agence 25, in the words of a client.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-[20px] overflow-hidden border border-[#D9E5EF] bg-white shadow-sm">
                <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#F1F7FC] border-b border-[#D9E5EF]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                </div>
                <img
                  src={tcmProject.image}
                  alt={tcmProject.imageAlt}
                  className="w-full h-auto block object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-1">
                <div>
                  <div className="text-sm font-bold text-[#0B1220]">{tcmProject.title}</div>
                  <div className="text-xs text-[#334155]">{tcmProject.subtitle}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(tcmProject)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-[#0693E3] text-[#006DAA] hover:bg-[#E8F5FD] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>View the project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[24px] bg-[#F1F7FC] border border-[#D9E5EF] p-7 sm:p-9 space-y-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#CBE6FA] inline-flex items-center justify-center text-[#006DAA]">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-label text-xs uppercase tracking-wider text-[#006DAA]">
                  Review gate — Approved client quote needed
                </p>
                <p className="text-base text-[#334155] leading-relaxed">
                  Client testimonial wording and attribution are awaiting owner approval. In
                  accordance with project guidelines, no placeholder quotes, fabricated portraits,
                  or unverified star ratings are displayed here. This section will be hidden in
                  production until an approved quote is provided.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          14.7 — TALK ABOUT YOUR PROJECT (Selected variant 1 split form)
          ============================================================ */}
      <section
        id="talk-about-your-project"
        aria-labelledby="about-contact-heading"
        className="relative py-20 sm:py-24 bg-[#E8F5FD] border-t border-[#CBE6FA] overflow-hidden"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="light"
          className="absolute right-0 top-0 w-[620px] opacity-65"
        />

        <div className="container-agence relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#334155]">
                07 / TALK ABOUT YOUR PROJECT
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>

            <h2
              id="about-contact-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="text-[#0B1220]">Talk about </span>
              <span className="text-[#0693E3]">your project.</span>
            </h2>

            <p className="text-[#334155] text-base sm:text-lg leading-relaxed">
              Share what you’d like to improve, and we can talk about how I can help your business
              move forward.
            </p>

            <div className="inline-flex items-center gap-4 pt-2 text-sm font-medium text-[#0B1220]">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#CBE6FA]">
                <MapPin className="w-4 h-4 text-[#0693E3]" aria-hidden="true" />
                <span>Zürich</span>
              </span>
              <span className="text-[#334155]">DE / FR / EN</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-white border border-[#D9E5EF] p-6 sm:p-9 shadow-lg">
              <EnquiryForm mode="about" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
