import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Calendar, Code2, ShoppingCart, Sparkles } from 'lucide-react';
import { getProjects, ProjectItem } from '../../data/projects';
import { useI18n } from '../../i18n/I18nContext';
import { HeroSculptureCanvas } from '../HeroSculptureCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroAndWorkSectionProps {
  onNavigate: (path: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onNavigateService: (serviceAnchor: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

// Smaller preview anchors on the right flank; the full-width artwork remains the focal point.
// Back-to-front stack order: TCM -> Lia Noble -> Samaritains -> Écrin du félin
const HERO_STACK_CONFIG: Record<
  ProjectItem['id'],
  { top: string; left: string; width: string; rotate: number; zIndex: number }
> = {
  tcm: { top: '2%', left: '72.3%', width: '25.7%', rotate: -2, zIndex: 10 },
  'lia-noble': { top: '23%', left: '66.2%', width: '26.8%', rotate: 1, zIndex: 20 },
  samaritains: { top: '44%', left: '70.2%', width: '26.8%', rotate: -1, zIndex: 30 },
  'ecrin-du-felin': { top: '64%', left: '64%', width: '28%', rotate: -2, zIndex: 40 },
};

const ORBIT_LAYOUT = [
  { serviceId: 'web-design', icon: Code2, pos: 'top-[4%] left-[2%]' },
  { serviceId: 'e-commerce', icon: ShoppingCart, pos: 'top-[6%] left-[38%]' },
  { serviceId: 'online-booking', icon: Calendar, pos: 'bottom-[12%] left-[2%]' },
  { serviceId: 'ai-automation', icon: Sparkles, pos: 'bottom-[6%] left-[32%]' },
];

export function HeroAndWorkSection({
  onNavigate,
  onSelectProject,
  onNavigateService,
  onJumpToSection,
}: HeroAndWorkSectionProps) {
  const { locale, t, url } = useI18n();
  const projects = getProjects(locale);
  const orbitLabels = ORBIT_LAYOUT.map((item) => ({
    ...item,
    label:
      item.serviceId === 'web-design'
        ? t.home.hero.orbitWebsites
        : item.serviceId === 'e-commerce'
          ? t.home.hero.orbitEcommerce
          : item.serviceId === 'online-booking'
            ? t.home.hero.orbitBooking
            : t.home.hero.orbitAi,
  }));
  const stageRef = useRef<HTMLDivElement>(null);
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const workGridRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const heroSlotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const workSlotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const movingCardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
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

        projects.forEach((project, idx) => {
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
        aria-label={t.home.hero.aria}
        className="relative pt-[var(--header-height)] pb-0 flex flex-col justify-between border-b border-[var(--theme-border)]"
      >
        <div className="container-wide relative z-20 flex-1 flex flex-col justify-center">
          <div className="hero-grid">
            {/* Left Copy Column (6 of 12 columns) */}
            <div className="relative z-20 min-w-0 lg:col-span-6 space-y-6 pt-6 lg:pt-0">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.home.hero.location}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h1
                className="font-extrabold tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'var(--h1-size)' }}
              >
                <span className="text-[var(--theme-text)]">
                  {t.home.hero.titleLead}
                </span>
                <span className="text-[var(--theme-accent)]">{t.home.hero.titleAccent}</span>
              </h1>

              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                {t.home.hero.intro}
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
                  <span>{t.home.hero.seeWork}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={url('/start-a-project/')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/start-a-project/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] text-sm sm:text-base font-semibold transition-colors duration-200"
                >
                  <span>{t.home.hero.startProject}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Visual Stage (6 of 12 columns): Dedicated Artwork Frame + Right-Side Previews */}
            <div className="relative lg:static lg:col-span-6 min-w-0 flex flex-col justify-center">
              {/* One canvas: in-flow on mobile, full-bleed behind the desktop content. */}
              <div className="hero-artwork-layer">
                <HeroSculptureCanvas
                  scrollProgressRef={scrollProgressRef}
                  reducedMotion={reducedMotion}
                />
              </div>
              <div
                data-hero-visual-stage
                className="absolute inset-0 lg:relative lg:inset-auto lg:w-full lg:aspect-[16/10] lg:max-h-[640px] z-10 pointer-events-none"
              >

                {/* Restrained Orbiting Service Labels (Desktop / Tablet, positioned clear of sculpture core & previews) */}
                <div
                  ref={orbitRef}
                  className="hidden sm:block absolute inset-0 pointer-events-none z-30"
                >
                  {orbitLabels.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.serviceId}
                        type="button"
                        onClick={() => onNavigateService(item.serviceId)}
                        className={`pointer-events-auto absolute ${item.pos} inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-none bg-[var(--theme-surface)]/95 border border-[var(--theme-border)] text-[var(--theme-text-secondary)] font-label uppercase hover:border-[var(--theme-accent)] hover:text-[var(--theme-text)] transition-colors duration-200 cursor-pointer`}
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
                    {projects.map((project) => {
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
        <div className="container-wide relative z-20 py-6 border-t border-[var(--theme-border)] flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 sm:gap-9">
            <div className="pr-6 border-r border-[var(--theme-border)]">
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--theme-text)]">
                Zürich
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                {t.home.hero.basedLabel}
              </div>
            </div>
            <div className="pr-6 border-r border-[var(--theme-border)]">
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--theme-text)]">
                2024
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                {t.home.hero.foundedLabel}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--theme-text)]">
                DE · FR · EN
              </div>
              <div className="font-label uppercase text-[var(--theme-text-secondary)] mt-1">
                {t.home.hero.languagesLabel}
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
            <span>{t.home.hero.scrollCue}</span>
          </button>

          <p className="hidden xl:block font-label uppercase text-[var(--theme-text-muted)] text-right leading-relaxed">
            {t.home.hero.strategyMeta}
          </p>
        </div>

      </section>

      {/* ============================================================
          02 / SELECTED WORK (Wide 1760px container, split-head pattern)
          ============================================================ */}
      <section
        id="work"
        aria-labelledby="selected-work-heading"
        className="section section-showcase relative"
      >
        <div className="container-wide relative z-20">
          <div className="split-head">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <p className="font-label uppercase text-[var(--theme-text-secondary)]">
                  {t.home.work.eyebrow}
                </p>
                <span className="w-10 h-[2px] bg-[var(--color-brand)]" aria-hidden="true" />
              </div>

              <h2
                id="selected-work-heading"
                className="font-extrabold tracking-[-0.03em] leading-[1.05] max-w-2xl"
                style={{ fontSize: 'var(--h2-size)' }}
              >
                <span className="block text-[var(--theme-text)]">{t.home.work.titleA}</span>
                <span className="block text-[var(--theme-accent)]">{t.home.work.titleB}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[var(--theme-border)] space-y-5">
              <p className="text-[var(--theme-text-secondary)] text-base leading-[1.55] max-w-md">
                {t.home.work.intro}
              </p>
              <a
                href={url('/work/')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work/');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] font-label uppercase text-[var(--theme-accent-text)] hover:text-[var(--theme-text)] transition-colors"
              >
                <span>{t.home.work.viewAll}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Expansive 2-Column Work Grid Slots */}
          <div ref={workGridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, idx) => (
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
                  <a
                    href={url(project.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProject(project);
                    }}
                    aria-label={t.home.hero.viewProject.replace('{title}', project.title)}
                    className="group block w-full aspect-[16/10] rounded-none overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-left cursor-pointer transition-colors"
                  >
                    <img
                      src={url(project.image)}
                      alt={project.imageAlt}
                      onLoad={handleImageLoaded}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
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
                  <span
                    aria-hidden="true"
                    className="w-11 h-11 rounded-none border border-[var(--theme-border)] text-[var(--theme-text-secondary)] inline-flex items-center justify-center shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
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
          {projects.map((project) => (
            <a
              key={project.id}
              ref={(el) => {
                movingCardRefs.current[project.id] = el;
              }}
              href={url(project.route)}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(project);
              }}
              aria-label={t.home.hero.viewProject.replace('{title}', project.title)}
              className="pointer-events-auto group rounded-none overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] transition-colors duration-200 cursor-pointer text-left"
            >
              <img
                src={url(project.image)}
                alt={project.imageAlt}
                onLoad={handleImageLoaded}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
