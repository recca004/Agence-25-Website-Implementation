import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Calendar, Code2, ShoppingCart, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { sitePath } from '../../utils/navigation';
import { HeroSculptureCanvas } from '../HeroSculptureCanvas';
import { BlueRibbonBackdrop } from '../BlueRibbonBackdrop';

gsap.registerPlugin(ScrollTrigger);

interface HeroAndWorkSectionProps {
  activeHomeSection: string;
  onNavigate: (path: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onNavigateService: (serviceAnchor: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

// Reduced preview widths (~30% smaller) positioned on the right flank of the 7-col artwork zone
// Back-to-front stack order: TCM -> Lia Noble -> Samaritains -> Écrin du félin
const HERO_STACK_CONFIG: Record<
  ProjectItem['id'],
  { top: string; left: string; width: string; rotate: number; zIndex: number }
> = {
  tcm: { top: '2%', left: '68%', width: '30%', rotate: -2, zIndex: 10 },
  'lia-noble': { top: '23%', left: '61%', width: '31%', rotate: 1, zIndex: 20 },
  samaritains: { top: '44%', left: '67%', width: '32%', rotate: -1, zIndex: 30 },
  'ecrin-du-felin': { top: '64%', left: '59%', width: '33%', rotate: -2, zIndex: 40 },
};

const ORBIT_LABELS = [
  {
    label: 'Websites',
    serviceId: 'web-design',
    icon: Code2,
    pos: 'top-[4%] left-[2%]',
  },
  {
    label: 'E-commerce',
    serviceId: 'e-commerce',
    icon: ShoppingCart,
    pos: 'top-[6%] left-[38%]',
  },
  {
    label: 'Online Booking',
    serviceId: 'online-booking',
    icon: Calendar,
    pos: 'bottom-[12%] left-[2%]',
  },
  {
    label: 'AI Automation',
    serviceId: 'ai-automation',
    icon: Sparkles,
    pos: 'bottom-[6%] left-[32%]',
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
  onNavigate,
  onSelectProject,
  onNavigateService,
  onJumpToSection,
}: HeroAndWorkSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const workGridRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const heroSlotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const workSlotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const movingCardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const captionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const scrollProgressRef = useRef(0);
  const rebuildFnRef = useRef<(() => void) | null>(null);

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

  const handleImageLoaded = useCallback(() => {
    rebuildFnRef.current?.();
  }, []);

  // GSAP ScrollTrigger scrubbed shared-card transition on desktop
  useLayoutEffect(() => {
    if (
      !isDesktopInteractive ||
      !stageRef.current ||
      !heroTriggerRef.current ||
      !workGridRef.current
    ) {
      scrollProgressRef.current = 0;
      rebuildFnRef.current = null;
      return;
    }

    const stage = stageRef.current;
    const heroTrigger = heroTriggerRef.current;
    const workGrid = workGridRef.current;
    let active = true;
    let timelineCtx: gsap.Context | null = null;
    let debounceTimer: number | undefined;

    const buildTimeline = () => {
      if (!active) return;

      timelineCtx?.revert();
      ScrollTrigger.refresh();

      timelineCtx = gsap.context(() => {
        const stageRect = stage.getBoundingClientRect();
        const workGridTop = workGrid.getBoundingClientRect().top - stageRect.top;
        const scrollDistance = Math.max(360, workGridTop - window.innerHeight * 0.48);

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroTrigger,
            start: 'top top',
            end: `+=${scrollDistance}`,
            scrub: 0.4,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              scrollProgressRef.current = self.progress;
            },
          },
        });

        PROJECTS.forEach((project, idx) => {
          const heroEl = heroSlotRefs.current[project.id];
          const workEl = workSlotRefs.current[project.id];
          const cardEl = movingCardRefs.current[project.id];
          if (!heroEl || !workEl || !cardEl) return;

          const hRect = heroEl.getBoundingClientRect();
          const wRect = workEl.getBoundingClientRect();
          if (hRect.width <= 0 || wRect.width <= 0 || wRect.height <= 0) return;

          const startX = hRect.left - stageRect.left;
          const startY = hRect.top - stageRect.top;
          const endX = wRect.left - stageRect.left;
          const endY = wRect.top - stageRect.top;
          const endW = wRect.width;
          const endH = wRect.height;

          const startScaleX = hRect.width / endW;
          const startScaleY = hRect.height / endH;
          const cfg = HERO_STACK_CONFIG[project.id];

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

          const staggerStart = idx * 0.04;
          const moveDuration = 0.84 - idx * 0.02;

          masterTl.to(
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

          if (captionEl) {
            masterTl.to(
              captionEl,
              { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' },
              0.7,
            );
          }
        });

        if (orbitRef.current) {
          masterTl.to(
            orbitRef.current,
            {
              opacity: 0,
              y: -24,
              duration: 0.3,
              ease: 'power1.out',
            },
            0,
          );
        }
      }, stageRef);

      ScrollTrigger.refresh();
    };

    const scheduleRebuild = () => {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        if (active) buildTimeline();
      }, 100);
    };

    rebuildFnRef.current = scheduleRebuild;
    buildTimeline();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRebuild);
    }

    const ro = new ResizeObserver(scheduleRebuild);
    ro.observe(stage);
    window.addEventListener('orientationchange', scheduleRebuild);

    return () => {
      active = false;
      rebuildFnRef.current = null;
      window.clearTimeout(debounceTimer);
      ro.disconnect();
      window.removeEventListener('orientationchange', scheduleRebuild);
      timelineCtx?.revert();
    };
  }, [isDesktopInteractive]);

  return (
    <div
      ref={stageRef}
      className="relative bg-[var(--theme-background)] text-[var(--theme-text)] overflow-x-clip transition-colors duration-200"
    >
      {/* ============================================================
          01 / HERO (Wide 1760px container, pb-0 owned by hero-grid)
          ============================================================ */}
      <section
        id="hero"
        ref={heroTriggerRef}
        aria-label="Hero introduction"
        className="relative pt-[96px] lg:pt-[112px] pb-0 flex flex-col justify-between border-b border-[var(--theme-border)]"
      >
        <div className="container-wide relative z-20 flex-1 flex flex-col justify-center">
          <div className="hero-grid">
            {/* Left Copy Column (5 of 12 columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  Zürich, Switzerland
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h1
                className="font-extrabold tracking-[-0.03em] leading-[1.05] max-w-[14ch]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                <span className="text-[var(--theme-text)]">
                  We build websites, e-commerce, online booking{' '}
                </span>
                <span className="text-[var(--theme-accent)]">and AI automation.</span>
              </h1>

              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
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
                  className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm sm:text-base font-semibold transition-colors duration-200"
                >
                  <span>See our work</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/contact/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm sm:text-base font-semibold transition-colors duration-200"
                >
                  <span>Start a project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Visual Stage (7 of 12 columns): Dedicated Artwork Frame + Right-Side Previews */}
            <div className="lg:col-span-7 relative flex flex-col justify-center">
              <div className="relative w-full">
                {/* Interactive Three.js Sculpture Frame */}
                <HeroSculptureCanvas
                  scrollProgressRef={scrollProgressRef}
                  reducedMotion={reducedMotion}
                />

                {/* Restrained Orbiting Service Labels (Desktop / Tablet, positioned clear of sculpture core & previews) */}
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
                        className={`pointer-events-auto absolute ${item.pos} inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 rounded-none bg-[var(--theme-surface)]/95 border border-[var(--theme-border)] text-[var(--theme-text-secondary)] font-label uppercase hover:border-[var(--theme-accent)] hover:text-[var(--theme-text)] transition-colors duration-200 cursor-pointer`}
                      >
                        <Icon
                          className="w-3.5 h-3.5 text-[var(--theme-accent-text)]"
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Unrotated Desktop Anchor Slots for GSAP Shared-Element Transition */}
                {isDesktopInteractive && (
                  <div className="hidden lg:block absolute inset-0 pointer-events-none">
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
                          }}
                          className="absolute aspect-[16/10]"
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Strip: Experience indicators + Scroll cue + Strategy metadata */}
        <div className="container-wide relative z-20 py-6 lg:py-8 border-t border-[var(--theme-border)] flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 sm:gap-9">
            <div className="pr-6 border-r border-[var(--theme-border)]">
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--theme-text)]">
                100+
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                Websites delivered
              </div>
            </div>
            <div className="pr-6 border-r border-[var(--theme-border)]">
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--theme-text)]">
                60+
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                Clients
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--theme-text)]">
                5
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                Countries
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onJumpToSection('work')}
            className="inline-flex items-center gap-3 min-h-[44px] font-label uppercase text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-none border border-[var(--theme-border)] inline-flex items-center justify-center">
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>Scroll to explore</span>
          </button>

          <p className="hidden lg:block font-label uppercase text-[var(--theme-text-muted)] text-right leading-relaxed">
            Strategy / Design / Development / Automation
          </p>
        </div>

        {/* Right-side Section Index (Ultra-wide Desktop only) */}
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
                  className={`w-2.5 h-2.5 rounded-none border transition-colors ${
                    isActive
                      ? 'bg-[var(--theme-accent)] border-[var(--theme-accent)]'
                      : 'border-[var(--theme-border)] group-hover:border-[var(--theme-text)]'
                  }`}
                />
                <span
                  className={`font-label uppercase transition-colors ${
                    isActive
                      ? 'text-[var(--theme-text)]'
                      : 'text-[var(--theme-text-muted)] group-hover:text-[var(--theme-text)]'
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
          02 / SELECTED WORK (Wide 1760px container, split-head pattern)
          ============================================================ */}
      <section
        id="work"
        aria-labelledby="selected-work-heading"
        className="section relative"
      >
        <BlueRibbonBackdrop
          variant="right-sweep"
          className="absolute right-0 top-0 w-[680px] max-w-[90vw] opacity-65"
        />

        <div className="container-wide relative z-20">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  02 / SELECTED WORK
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="selected-work-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05] max-w-2xl"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[var(--theme-text)]">Different businesses.</span>
                <span className="block text-[var(--theme-accent)]">Real digital impact.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-5">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                Explore our selected projects across health &amp; wellness, emergency training,
                personal publishing, and showcase platforms.
              </p>
              <a
                href={sitePath('/work/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
              >
                <span>View all projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Expansive 2-Column Work Grid Slots */}
          <div ref={workGridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {PROJECTS.map((project, idx) => (
              <div key={project.id} className="space-y-4 pb-4 border-b border-[var(--theme-border)]">
                {isDesktopInteractive ? (
                  <div
                    ref={(el) => {
                      workSlotRefs.current[project.id] = el;
                    }}
                    className="w-full aspect-[16/10] rounded-none"
                    aria-hidden="true"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title}`}
                    className="group block w-full aspect-[16/10] rounded-none overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-left cursor-pointer transition-colors"
                  >
                    <img
                      src={sitePath(project.image)}
                      alt={project.imageAlt}
                      onLoad={handleImageLoaded}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                {/* Settled Caption Row */}
                <div
                  ref={(el) => {
                    captionRefs.current[project.id] = el;
                  }}
                  className="flex items-start justify-between gap-4 pt-3 border-t border-[var(--theme-border)]"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-label text-[var(--theme-accent-text)] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[var(--theme-text)] leading-snug">
                        {project.title}
                      </h3>
                    </div>
                    <p className="font-label uppercase text-[var(--theme-text-muted)]">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-[var(--theme-text-secondary)] leading-[1.55] pt-0.5">
                      {project.scopeSummary}
                    </p>
                  </div>
                  <a
                    href={sitePath(project.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(project.route);
                    }}
                    aria-label={`View ${project.title}`}
                    className="w-11 h-11 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-alt)] text-[var(--theme-text)] hover:text-[var(--theme-accent-text)] inline-flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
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
              className="pointer-events-auto group rounded-none overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] transition-colors duration-200 cursor-pointer text-left"
            >
              <img
                src={sitePath(project.image)}
                alt={project.imageAlt}
                onLoad={handleImageLoaded}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
