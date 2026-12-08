import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Calendar, Code2, ShoppingCart, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { HeroSculptureCanvas } from '../HeroSculptureCanvas';
import { BlueRibbonBackdrop } from '../BlueRibbonBackdrop';

gsap.registerPlugin(ScrollTrigger);

interface HeroAndWorkSectionProps {
  activeHomeSection: string;
  onSelectProject: (project: ProjectItem) => void;
  onNavigateService: (serviceAnchor: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

// Hero stack order from back to front matching 01-hero-selected.webp:
// Back: tcm -> lia-noble -> samaritains -> Front: ecrin-du-felin
const HERO_STACK_CONFIG: Record<
  ProjectItem['id'],
  { top: string; left: string; width: string; rotate: number; zIndex: number }
> = {
  tcm: { top: '2%', left: '34%', width: '58%', rotate: -2, zIndex: 10 },
  'lia-noble': { top: '17%', left: '22%', width: '61%', rotate: -1, zIndex: 20 },
  samaritains: { top: '31%', left: '10%', width: '64%', rotate: -1, zIndex: 30 },
  'ecrin-du-felin': { top: '52%', left: '0%', width: '68%', rotate: -2, zIndex: 40 },
};

const ORBIT_LABELS = [
  {
    label: 'Websites',
    serviceId: 'web-design',
    icon: Code2,
    pos: 'top-[13%] left-[4%]',
  },
  {
    label: 'E-commerce',
    serviceId: 'e-commerce',
    icon: ShoppingCart,
    pos: 'top-[17%] right-[12%]',
  },
  {
    label: 'Online Booking',
    serviceId: 'online-booking',
    icon: Calendar,
    pos: 'bottom-[20%] left-[8%]',
  },
  {
    label: 'AI Automation',
    serviceId: 'ai-automation',
    icon: Sparkles,
    pos: 'bottom-[14%] right-[4%]',
  },
];

const DESKTOP_INDEX = [
  { id: 'hero', num: '01', label: 'Home' },
  { id: 'work', num: '02', label: 'Work' },
  { id: 'services', num: '03', label: 'Services' },
  { id: 'process', num: '04', label: 'Process' },
  { id: 'contact', num: '05', label: 'Contact' },
];

export function HeroAndWorkSection({
  activeHomeSection,
  onSelectProject,
  onNavigateService,
  onJumpToSection,
}: HeroAndWorkSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const heroSlotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const workSlotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const movingCardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const captionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const heroBadgeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const scrollProgressRef = useRef(0);

  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');

    const updateModes = () => {
      setReducedMotion(mqMotion.matches);
      setIsDesktopInteractive(mqDesktop.matches && !mqMotion.matches);
    };
    updateModes();

    mqMotion.addEventListener('change', updateModes);
    mqDesktop.addEventListener('change', updateModes);
    return () => {
      mqMotion.removeEventListener('change', updateModes);
      mqDesktop.removeEventListener('change', updateModes);
    };
  }, []);

  // GSAP ScrollTrigger scrubbed shared-card transition on desktop
  useLayoutEffect(() => {
    if (!isDesktopInteractive || !stageRef.current || !heroTriggerRef.current) {
      scrollProgressRef.current = 0;
      return;
    }

    const stage = stageRef.current;

    const ctx = gsap.context(() => {
      const computeAndSetTimeline = () => {
        const stageRect = stage.getBoundingClientRect();

        PROJECTS.forEach((project, idx) => {
          const heroEl = heroSlotRefs.current[project.id];
          const workEl = workSlotRefs.current[project.id];
          const cardEl = movingCardRefs.current[project.id];
          if (!heroEl || !workEl || !cardEl) return;

          const hRect = heroEl.getBoundingClientRect();
          const wRect = workEl.getBoundingClientRect();

          const startX = hRect.left - stageRect.left;
          const startY = hRect.top - stageRect.top;
          const startW = hRect.width;
          const startH = hRect.height;

          const endX = wRect.left - stageRect.left;
          const endY = wRect.top - stageRect.top;
          const endW = wRect.width;
          const endH = wRect.height;

          const startScaleX = startW / endW;
          const startScaleY = startH / endH;
          const cfg = HERO_STACK_CONFIG[project.id];

          // Card uses final Work width/height as layout box so typography never blurs/stretches,
          // scaling cleanly from Hero stack size down/up into the 2-column grid.
          gsap.set(cardEl, {
            position: 'absolute',
            left: endX,
            top: endY,
            width: endW,
            height: endH,
            transformOrigin: 'top left',
            x: startX - endX,
            y: startY - endY,
            scaleX: startScaleX,
            scaleY: startScaleY,
            rotation: cfg.rotate,
            zIndex: cfg.zIndex,
          });

          const captionEl = captionRefs.current[project.id];
          if (captionEl) {
            gsap.set(captionEl, { opacity: 0, y: 12 });
          }

          const heroBadgeEl = heroBadgeRefs.current[project.id];
          if (heroBadgeEl) {
            gsap.set(heroBadgeEl, { opacity: project.id === 'ecrin-du-felin' ? 1 : 0 });
          }

          // Individual staggered path from Hero stack -> settled Work grid
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroTriggerRef.current,
              start: 'top top',
              end: () => {
                const workTop = workEl.getBoundingClientRect().top - stage.getBoundingClientRect().top;
                return `+=${Math.max(workTop * 0.72, window.innerHeight * 0.9)}`;
              },
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
              },
            },
          });

          const staggerStart = idx * 0.04;
          const moveDuration = 0.82 - idx * 0.03;

          tl.to(
            cardEl,
            {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              rotation: 0,
              ease: 'power2.inOut',
              duration: moveDuration,
            },
            staggerStart,
          );

          if (heroBadgeEl) {
            tl.to(
              heroBadgeEl,
              { opacity: 0, duration: 0.25, ease: 'power1.out' },
              0.08,
            );
          }

          if (captionEl) {
            tl.to(
              captionEl,
              { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
              0.68,
            );
          }
        });

        // Fade out orbiting service badges as scroll leaves hero
        if (orbitRef.current) {
          gsap.to(orbitRef.current, {
            opacity: 0,
            y: -28,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: heroTriggerRef.current,
              start: 'top top',
              end: '+=320',
              scrub: true,
            },
          });
        }
      };

      computeAndSetTimeline();

      const ro = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });
      ro.observe(stage);

      return () => {
        ro.disconnect();
      };
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [isDesktopInteractive]);

  return (
    <div ref={stageRef} className="relative bg-[#050B17] text-white overflow-x-clip">
      {/* ============================================================
          01 / HERO
          ============================================================ */}
      <section
        id="hero"
        ref={heroTriggerRef}
        aria-label="Hero introduction"
        className="relative min-h-[min(100vh,920px)] pt-[96px] pb-14 lg:pb-16 flex flex-col justify-between"
      >
        <HeroSculptureCanvas
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />

        {/* Subtle blue radial glow behind left text area without clutter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_30%,rgba(6,147,227,0.12),transparent_55%)]"
        />

        <div className="container-agence relative z-20 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />

            <h1
              className="font-extrabold tracking-[-0.03em] leading-[1.04]"
              style={{ fontSize: 'var(--h1-size)' }}
            >
              <span className="block text-white">We build</span>
              <span className="block text-white">websites,</span>
              <span className="block text-white">e-commerce,</span>
              <span className="block text-white">online booking</span>
              <span className="block text-[#25A4F0]">and AI automation.</span>
            </h1>

            <p className="text-[#D1D5DB] text-base sm:text-lg leading-relaxed max-w-md">
              Digital solutions that attract, convert and automate your business, from stunning
              websites to smart, AI-powered workflows.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToSection('work');
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm sm:text-base font-semibold transition-colors duration-200 shadow-[0_0_28px_rgba(6,147,227,0.35)]"
              >
                <span>See our work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Center / Right Interactive Sculpture & Project Stack Zone */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[430px] lg:min-h-[540px] flex items-center justify-center">
            {/* Orbiting Service Labels (Desktop / Tablet) */}
            <div
              ref={orbitRef}
              className="hidden sm:block absolute inset-0 pointer-events-none z-30"
            >
              {ORBIT_LABELS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.serviceId}
                    type="button"
                    onClick={() => onNavigateService(item.serviceId)}
                    className={`pointer-events-auto absolute ${item.pos} inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#0A1830]/82 border border-[#25A4F0]/35 text-white text-sm font-semibold shadow-[0_8px_28px_rgba(5,11,23,0.6)] hover:border-[#25A4F0] hover:bg-[#0E2447] transition-all duration-200 cursor-pointer`}
                  >
                    <Icon className="w-4 h-4 text-[#56C4FF]" aria-hidden="true" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onJumpToSection('work')}
                className="pointer-events-auto absolute top-1/2 left-[34%] -translate-y-1/2 hidden xl:inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#0A1830]/90 border border-[#56C4FF]/50 text-xs font-medium text-white shadow-[0_0_24px_rgba(6,147,227,0.4)] hover:bg-[#0693E3] transition-colors cursor-pointer"
              >
                <span>Explore projects</span>
              </button>
            </div>

            {/* Reserved Hero Stack Slots (Desktop Interactive Anchor Targets) */}
            <div className="hidden lg:block relative w-full max-w-[540px] h-[470px] ml-auto">
              {PROJECTS.map((project) => {
                const cfg = HERO_STACK_CONFIG[project.id];
                return (
                  <div
                    key={project.id}
                    ref={(el) => {
                      heroSlotRefs.current[project.id] = el;
                    }}
                    aria-hidden="true"
                    style={{
                      top: cfg.top,
                      left: cfg.left,
                      width: cfg.width,
                      transform: `rotate(${cfg.rotate}deg)`,
                    }}
                    className="absolute aspect-[16/10] pointer-events-none"
                  />
                );
              })}
            </div>

            {/* Mobile / Tablet Compact Preview Grid (when desktop shared transition is off) */}
            {!isDesktopInteractive && (
              <div className="lg:hidden relative z-20 grid grid-cols-2 gap-3 w-full max-w-lg pt-2">
                {[...PROJECTS].reverse().map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title}`}
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-white/20 bg-[#0A1428] text-left shadow-lg cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#050B17]/90 via-[#050B17]/60 to-transparent">
                      <p className="text-[11px] font-semibold text-white truncate">
                        {project.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Hero Strip: Experience indicators + Scroll cue + Strategy metadata */}
        <div className="container-agence relative z-20 pt-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 sm:gap-9">
            <div className="pr-6 border-r border-white/15">
              <div className="text-2xl sm:text-3xl font-bold tabular-nums text-white">100+</div>
              <div className="text-xs text-[#D1D5DB] mt-0.5">Websites delivered</div>
            </div>
            <div className="pr-6 border-r border-white/15">
              <div className="text-2xl sm:text-3xl font-bold tabular-nums text-white">60+</div>
              <div className="text-xs text-[#D1D5DB] mt-0.5">Clients</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold tabular-nums text-white">5</div>
              <div className="text-xs text-[#D1D5DB] mt-0.5">Countries</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onJumpToSection('work')}
            className="inline-flex items-center gap-3 min-h-[44px] text-xs font-label text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full border border-white/30 inline-flex items-center justify-center">
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>Scroll to explore</span>
          </button>

          <p className="hidden lg:block font-label text-[11px] tracking-wider uppercase text-[#9CA3AF] text-right leading-relaxed">
            Strategy / Design / Development / Automation
          </p>
        </div>

        {/* Right-side Section Index (Desktop only) */}
        <aside
          aria-label="Section index"
          className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
        >
          {DESKTOP_INDEX.map((item) => {
            const isActive = activeHomeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToSection(item.id)}
                className="group flex items-center gap-2.5 text-left cursor-pointer"
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full border transition-colors ${
                    isActive
                      ? 'bg-[#25A4F0] border-[#25A4F0] shadow-[0_0_10px_rgba(37,164,240,0.8)]'
                      : 'border-white/35 group-hover:border-white'
                  }`}
                />
                <span
                  className={`font-label text-[11px] transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-[#9CA3AF] group-hover:text-white'
                  }`}
                >
                  {item.num} {item.label}
                </span>
              </button>
            );
          })}
        </aside>
      </section>

      {/* ============================================================
          02 / SELECTED WORK
          ============================================================ */}
      <section
        id="work"
        aria-labelledby="selected-work-heading"
        className="relative pt-16 sm:pt-24 pb-20 sm:pb-28"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          theme="dark"
          className="absolute right-0 top-0 w-[680px] max-w-[90vw] opacity-75"
        />

        <div className="container-agence relative z-20">
          <div className="max-w-2xl mb-12 sm:mb-16 space-y-3">
            <div className="flex items-center gap-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#D1D5DB]">
                02 / SELECTED WORK
              </p>
              <span className="w-10 h-[2px] bg-[#0693E3] rounded-full" aria-hidden="true" />
            </div>

            <h2
              id="selected-work-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'var(--h2-size)' }}
            >
              <span className="block text-white">Different businesses.</span>
              <span className="block text-[#25A4F0]">Real digital impact.</span>
            </h2>

            <p className="text-[#D1D5DB] text-base sm:text-lg pt-1">
              Explore our selected projects.
            </p>
          </div>

          {/* Reserved 2-Column Work Grid Slots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {PROJECTS.map((project) => (
              <div key={project.id} className="space-y-4">
                {isDesktopInteractive ? (
                  /* Reserved destination geometry box on desktop while movingCardRefs animates into place */
                  <div
                    ref={(el) => {
                      workSlotRefs.current[project.id] = el;
                    }}
                    className="w-full aspect-[16/10] rounded-[20px]"
                    aria-hidden="true"
                  />
                ) : (
                  /* Static / Mobile / Reduced-motion Work Card */
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title}`}
                    className="group block w-full aspect-[16/10] rounded-[20px] overflow-hidden border border-white/15 bg-[#0A1428] shadow-xl text-left cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                {/* Caption row settled beneath each grid slot */}
                <div
                  ref={(el) => {
                    captionRefs.current[project.id] = el;
                  }}
                  className="flex items-center justify-between gap-4 px-1"
                >
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{project.title}</h3>
                    <p className="text-sm text-[#9CA3AF] mt-0.5">{project.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title}`}
                    className="w-11 h-11 rounded-full border border-white/25 hover:border-[#25A4F0] hover:bg-[#0693E3]/15 text-white hover:text-[#25A4F0] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SINGLE SHARED MOVING PROJECT CARDS LAYER (Desktop Interactive)
          ============================================================ */}
      {isDesktopInteractive && (
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-[25]">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              ref={(el) => {
                movingCardRefs.current[project.id] = el;
              }}
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`View ${project.title}`}
              className="pointer-events-auto group rounded-[20px] overflow-hidden border border-white/25 hover:border-[#25A4F0] bg-[#0A1428] shadow-[0_18px_50px_rgba(5,11,23,0.75)] transition-colors duration-200 cursor-pointer text-left"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />

              {/* Front Hero stack overlay badge for Écrin du félin (fades out during scroll) */}
              <div
                ref={(el) => {
                  heroBadgeRefs.current[project.id] = el;
                }}
                className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#050B17]/95 via-[#050B17]/70 to-transparent flex items-end justify-between gap-3"
              >
                <div>
                  <div className="text-base font-bold text-white leading-tight">
                    {project.title}
                  </div>
                  <div className="text-xs text-[#D1D5DB] mt-0.5">{project.subtitle}</div>
                </div>
                <span className="w-9 h-9 rounded-full border border-white/35 inline-flex items-center justify-center text-white shrink-0">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
