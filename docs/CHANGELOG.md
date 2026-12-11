# Agence 25 — Changelog

All notable implementation milestones across the Agence 25 website build are recorded here.

> Documentation note (v1.9.2 review): entries below are chronological history. Where they mention retired ribbon artwork, fixed section bands, the 1600px standard container, old type clamps or universal section spacing, those instructions are superseded by the root `DESIGN.md`, `docs/DESIGN-SYSTEM.md` and v1.9/v1.9.1 refinement notes.

---

## [2.0.0-rc.1] — 2026-12-11 — Final Production Release Candidate

### Added
- **Trilingual public website** — English (root), French (`/fr/`), Swiss Standard German (`/de/`):
  54 prerendered public routes plus localized error pages, reciprocal hreflang alternates,
  matching-language canonicals, `<html lang>` per locale (`de-CH` for Swiss German), localized
  titles/descriptions/OG metadata, language switching to the corresponding page with valid service
  preselection preserved, and a sitemap covering all 54 entries with alternates. All FR/DE copy is
  marked pending owner review. Hydration is language-aware: a localized missing-route shell is
  re-rendered client-side instead of noisily reusing the shared English 404 document.
- **Structured data** per route per locale (`src/data/structuredData.ts`): Organization +
  ProfessionalService, WebSite, Service and BreadcrumbList JSON-LD built only from verified visible
  content — no invented reviews, ratings, results or business identifiers.
- **Backend corrections (TypeScript reference)** following independent review: durable acceptance
  fully decoupled from email delivery (201 after atomic storage; notification states pending/sent/
  failed with retry attempts persisted); idempotency keys — a network retry returns the original
  reference without duplicating the request or notifications; collision-safe references with
  database uniqueness; protected HMAC duplicate fingerprints inside a duplicate window;
  runtime validation of all untrusted input (types before string access, controlled 400s for
  invalid JSON, unknown kinds, wrong types, unsupported enums, invalid metadata, oversized bodies);
  real HTTP boundary tests. Backend suite: 58/58 including the v2 HTTP boundary tests.
- **PHP production adapter** (`server/php/`) mirroring the contract for the existing shared
  hosting: PDO/SQLite persistence outside the web root, environment-only secrets, pluggable mail
  transport (`mail` production / `log` staging), worker-based delivery so acceptance never depends
  on mail transport health, Bearer-protected worker + minimal admin (list/get/set-status/export/
  delete). Locally verified **33/33 HTTP boundary checks** on PHP 8.5 — see `server/php/README.md`.
- **Analytics preparation** (`src/lib/analytics/tracker.ts`): consent-aware, disabled by default,
  approved event set enforced by tests, no personal form data ever, preview/test traffic excluded.
  Measurement plan with the inventoried live tracking stack in `docs/MEASUREMENT-PLAN.md`.
- **WordPress migration inventory** (`docs/WORDPRESS-MIGRATION-INVENTORY.md`): 179 live URLs
  classified migrate/preserve/replace/retire/pending, verified business facts, the translated-slug
  redirect problem, existing tracking integrations, tools inventory. WordPress untouched.
- **Production build** `npm run build:production`: root asset paths, production canonicals,
  production robots+sitemap — while every page keeps `noindex, nofollow` until the documented
  launch switch. Rollback keeps WordPress in place until verified cutover.
- **i18n acceptance gate** (`tests/v2/i18n-gate.cjs`): 54 localized routes validated for html lang,
  hreflang reciprocity, canonicals, sitemap coverage, language switching and locale isolation —
  wired into CI as `test:i18n`.

### Changed
- Privacy policy now describes the actual production processing in honest dual-state framing
  (accurate for the preview today and production at launch) across EN/FR/DE: same-hosting endpoint,
  database outside public access, references, receipts without response-time promises, spam
  metadata handling, keyed-hash rate limiting, authenticated review/export/deletion, analytics
  consent gating. Owner-dependent facts remain marked launch blockers.
- Acceptance gate extended programmatically to all localized routes (55 probes: EN in both themes,
  FR/DE in canonical dark) — full link audit, structural and accessibility coverage per language.

### Fixed
- Language switcher double-prefix (`/fr/fr/...`) — locale prefixing is now idempotent everywhere.
- Asset paths (`/images/...`) no longer receive locale prefixes — localized pages load media.
- `<html lang>` now syncs during client-side language switches.
- Localized 404 hydration mismatch (React #418) resolved by conditional hydration.
- **Switching to English re-applied the active locale prefix** (final review catch): because
  English lives unprefixed at the root, EN switch targets were indistinguishable from neutral
  navigation input and were re-prefixed — on any FR/DE page the English switch pointed back at the
  active locale in both static HTML and live navigation (FR↔DE directions only ever worked by
  accident). Switchers now pass the target locale explicitly and build hrefs with the deployment
  base only; the i18n gate pins the regression with static and behavioural →EN coverage.
- Decorative eyebrow accent bars removed across all pages per the refined hairline construction
  rule; vestigial `preselectedService` navigation parameter dropped (preselection flows through
  the `?service=` query string).

### Preserved
- All v1.11 interface work, the Technical Editorial design, both themes, the preview-only honest
  form behavior (no transmission on GitHub Pages), all 18 neutral routes per language, approved
  pricing identical across languages, and every existing quality gate. Nothing is live in
  production; no endpoint or secret appears in any build.

---

## [1.11.0] — 2026-12-11 — Production Integrations & Final Interface Refinement

### Added
- One-shot, viewport-triggered artwork motion across the SVG system: a signal travels the process connector through all five stages on the homepage, and each service hero artwork carries one restrained signal pass along its existing connector geometry (desktop-to-mobile for web design, date-to-confirmation for online booking, product-to-checkout for e-commerce, workflow-to-outputs for AI automation, monitoring-to-shield for website care, four staggered centre-outward passes for connected services). Animations play once when artwork enters the viewport (~3.4–3.6s), never loop, leave the static composition visible, and never start under `prefers-reduced-motion`. The previous infinite pulse loops were removed.
- Shared request-handling contract (`src/lib/requests/`) covering both forms: request types, processing statuses, validation rules, length limits, header-injection protection, typed references, duplicate fingerprints and spam heuristics — one implementation shared by browser and server.
- Transport layer with explicit environment separation: no endpoint configured → honest local-validation mode (GitHub Pages preview, unchanged); a configured production endpoint → HTTPS POST adapter. No secrets in client code.
- Submission state machine covering every documented interaction state — initial, validation errors, sending, accepted, network failure, server failure, rate-limited, duplicate, retry — with entered data always preserved; both forms now render failure panels with kind-specific guidance and retry, plus an invisible honeypot field and submission-timing metadata for spam protection.
- Server-side reference implementation (`server/`): provider-agnostic request handler (validate → spam → rate-limit → dedupe → store → notify), minimal private request store with review/export/delete, owner-notification and customer-receipt email composition. 28 automated tests (`bun test tests/v1.11/`, wired into pre-push validation) cover the contract, every transport outcome, every state transition, end-to-end handler flows including email-failure honesty, and store management.
- `docs/PRODUCTION-INTEGRATION.md`: infrastructure audit (publicly verified facts about agence25.com, DNS, email), backend options comparison with recommendation, security and data-handling requirements, email flow design, request-management workflow, environment separation, production deployment preparation, rollback procedure, and the consolidated owner decision checklist.
- Complete link audit inside the acceptance gate: every public link on all 19 routes inventoried with source route, component context, label, href, target, real HTTP status, meaningful-static-HTML proof (never the fallback shell), hash-target verification in static markup, and service-preselection validation; machine-readable inventory written to `test-results/v1.9.2/link-audit.json`. External, mailto and tel links are classified separately — currently none are published, and any future appearance is deliberate-review-only.

### Changed
- Process connector (homepage): distance above cards is now responsive (32–44px by available width) instead of a fixed 18px, nodes connect through a smooth Catmull-Rom spline rather than a rigid polyline, and the stepped desktop card progression is shallower (12/9/6/3/0 spacing). Mobile vertical timeline and wrapped tablet layout are unchanged.
- Service illustration background guides no longer cross the compositions: the two full-width diagonal dashes are removed, the orbital ellipse is enlarged so its visible segments stay peripheral, and guide opacity is reduced so guides support rather than dominate. Service identities, shapes and foreground connectors are unchanged.
- Case studies now follow the shared public structure: Project goal → Solution provided → Scope & deliverables → Design and implementation → What visitors can do. Solution provided is a distinct section built from confirmed scope and observable features for all four projects; Samaritains Fribourg, Lia Noble and Écrin du félin gained supported project goals framed as goals rather than undocumented historical challenges. No client requirements, research, decisions or outcomes were invented.
- Acceptance gate input-contrast probe is visibility-aware: controls invisible to visitors (anti-spam honeypots) are out of scope by design, visible-input measurement is unchanged.
- Pre-push validation now runs the backend request tests in addition to lint, build and the acceptance gate.

### Preserved
- Both visitor journeys, all approved form fields, pricing, themes, prerendering, hydration determinism, route-level splitting, homepage Three.js artwork and the preview-only honest form behavior. The GitHub Pages preview still transmits nothing; no production endpoint is configured anywhere in the repository or CI.

---

## [1.10.1] — 2026-12-11 — Pricing, Contact & Portfolio Refinement

### Added
- `/start-a-project/` public route carrying the approved detailed project enquiry composition (Talk about your project heading, full enquiry fields, three-step explanation, Zürich location, DE/FR/EN languages), with distinct route metadata and prerendered static HTML. The site now has 18 public routes plus the 404 fallback.
- New simpler general contact experience at `/contact/`: "Let's get in touch" copy, a compact message form (name, email, optional company, reason for contacting us, subject, message), a dedicated-project hint when "New project" is selected, and a secondary Start a project path. General contacts are never asked for a budget, service selection, website URL or project description.
- URL-based service preselection (`/start-a-project/?service=<slug>`), validated against known services and applied after hydration so server-rendered markup stays deterministic; preselection now survives direct links and refreshes.
- `Contact` item in the desktop and mobile main navigation (Work | Services | Process | About | Contact).

### Changed
- Approved public guide prices updated in the shared `GUIDE_PRICES` source and synchronized across the homepage FAQ, Services overview, all service detail pages and documentation: small website CHF 1,000–3,000; business website / online booking CHF 500–7,000; advanced e-commerce / custom / AI CHF 1,500–12,000; large project / integrations CHF 5,000–20,000; ongoing monthly care CHF 150–650 / month. Smaller budgets are explained as covering focused setups, integrations or improvements to existing websites rather than complete new builds. All ranges remain non-binding guides; previously approved narrower scoped ranges are preserved where compatible.
- Estimated budget options updated to: Under CHF 500; CHF 500 – under 1,500; CHF 1,500 – under 3,000; CHF 3,000 – under 5,000; CHF 5,000 – under 7,000; CHF 7,000 – under 12,000; CHF 12,000–20,000; Over CHF 20,000; Not decided yet. Target date placeholder replaced with "e.g. Next month, a specific date, or flexible".
- Start a project CTAs across header, footer, homepage, Work, Process, service detail and project detail pages now open `/start-a-project/`; general contact and existing-client support paths open `/contact/`. Navigation keeps real anchor hrefs so it works without JavaScript.
- Case study design sections retitled "Design and implementation"; decision copy reframed from unconfirmed first-person history to observable delivered features with clearly framed intended benefits.
- Privacy Policy section 5 updated to describe the actual two preview forms.

### Removed
- Public measurement-plan messaging from all four case studies ("No business results have been measured…" / "Proposed measurement — no results measured yet"). The proposed KPIs and evidence requirements are preserved internally in `docs/V1.10-EVIDENCE-ACCESSIBILITY-AI-RESEARCH.md` (appendix); no results section is displayed because no verified results exist, and no outcomes were invented.
- The enquiry modal and the duplicated embedded detailed enquiry forms on the About and Services pages: the complete detailed form now lives in exactly one place (`/start-a-project/`), and those pages lead with clear project CTAs instead. Visitor-journey check: modal openers were non-functional without JavaScript and duplicated the dedicated page; anchor CTAs work everywhere. Dialog focus-management code was retired with the modal; acceptance coverage for it was removed from the gate accordingly.
- Obsolete `EnquiryForm` mode variants (`home`/`about`/`services`): one project-enquiry implementation remains, preserving input contrast, focus visibility, accessible errors and data-preservation behavior.

### Preserved
- All v1.10 accessibility, prerendering, hydration and performance foundations; the Technical Editorial design system, palette, typography, themes, homepage artwork/animation and route-level code splitting are unchanged.

---

## [1.10.0] — 2026-12-10 — Evidence-Led Portfolio, Accessibility & AI-Ready Foundations

### Added
- Build-time prerendering of all 17 canonical routes plus the 404 fallback: every page now serves meaningful route-specific HTML before JavaScript runs, generated from the existing React tree through `src/entry-server.tsx` and `scripts/prepare-pages-preview.mjs`, with hydration-safe theme-neutral artwork driven by CSS custom properties.
- One shared route-metadata source (`src/data/routeMeta.ts`) feeding both the client runtime and generated HTML: per-route titles, descriptions, Open Graph metadata, language and indexing instructions. Preview `noindex, nofollow` protection is unchanged.
- Evidence-led case study architecture: `evidenceSections` in `src/data/projects.ts` carries an explicit evidence status per section (confirmed fact, observable feature, retrospective analysis, intended benefit, test result, measured outcome, measurement plan), rendered by the shared `ProjectDetailPage` with honest framing. All four projects now publish proposed outcome measurements — explicitly labeled as unmeasured.
- Permanent accessibility validation in the v1.9.2 acceptance gate: rendered text contrast, required non-text (input boundary) contrast, keyboard focus visibility with real Tab navigation, focus obscured by the fixed header, programmatic form labels, accessible error semantics, 24px target sizes, heading-level order, plus raw-HTML prerendering verification across representative routes in both themes.
- Permanent agency standards in `docs/DEVELOPMENT-WORKFLOW.md` §11: evidence-led design, accessibility-first development targeting WCAG 2.2 AA, AI-ready content, measurement-ready projects and existing-code-first implementation.

### Changed
- Input boundary contrast corrected through the shared `--theme-input-border` token: measured 1.28–1.45:1 before, now 3.32–3.82:1 in both themes, without touching decorative card borders.
- Form fields no longer suppress the global `:focus-visible` outline; keyboard focus on inputs uses the shared strong indicator instead of a border-color-only change.
- `scroll-padding-top` compensation for the fixed 72px header, so anchor targets and programmatically focused controls are not hidden behind it.
- The theme toggle is hydration-neutral with a stable accessible name (no render-time theme branching), and artwork components render theme-neutral markup themed through CSS variables.
- The reduced-motion guard now prevents even a transient WebGL canvas mount for visitors who requested reduced motion.

### Preserved
- All v1.9.5 artwork and viewport behavior: exact hero viewport fit, four-line desktop H1, Hero-to-Work animation, sculpture bounds and rotations, services artwork, mobile/tablet/reduced-motion/no-WebGL fallbacks, route-level code splitting and the preview-only enquiry flow. No new runtime dependencies, no framework migration.

## [1.9.5] — 2026-12-10 — Hero Composition & Artwork Refinement

### Added
- Connected-services Services overview illustration using the existing `ServiceIllustration` architecture, with website design as the central focal point connected to booking, e-commerce, AI automation and monitoring/protection elements.
- Targeted acceptance/visual-audit measurements for desktop viewport heights, hero strip visibility, header offsets, portfolio-preview boundaries, projected sculpture bounds, live resizing, reduced motion, WebGL fallback and Services overview artwork preservation.

### Changed
- Homepage desktop hero now fits the initial viewport with the information strip visible, uses the shared `--header-height` source, and uses a 6/6 copy/visual composition so the approved H1 forms approximately four balanced lines.
- Three.js sculpture scale is calculated from measured geometry across the permitted rotation range and current canvas dimensions, preserving a large right-side composition without renderer clipping; canvas edges use restrained opacity falloff.
- Hero-to-Work preview anchors and scroll evidence were recalibrated for the corrected hero geometry while preserving the shared-element animation.
- Homepage service illustrations use more of their existing compact artwork area without increasing card height.
- Fixed-header offsets across pages, header and mobile drawer now use `--header-height` consistently.

### Removed
- Obsolete Services introduction booking/shop information panels, TCM screenshot preview, caption and wrappers. The real TCM connected-services example lower on the page is preserved.

### Preserved
- All 17 public routes, approved copy, real project screenshots, dark/light themes, preview-only enquiry behavior, route-level splitting, Process connector, Hero-to-Work animation, reduced-motion/static fallbacks and the single-WebGL-renderer architecture.
- No new runtime dependencies and no additional artwork renderer.

## [1.9.4] — 2026-12-10 — v1.9.3.1 Code Guardian Verification Hardening

### Changed
- Corrected Code Guardian visual audit exit behavior, route-status validation, inventory checks, missing-data classification, content-container measurement and computed design-style comparison.
- Expanded static audit review candidates for repeated function bodies, JSX structures, utilities, CSS declarations, state/event patterns, unused exports, overrides and replaced implementations.
- Corrected pre-commit staged-content isolation and pre-push outgoing-revision validation using isolated snapshots.
- Improved Devin lifecycle baselines, Stop-hook classification and actual hook invocation evidence.
- Expanded isolated fixture tests for mandatory visual failures, duplicate implementations, unused imports, staged-content isolation and approved component/artwork variants.

### Preserved
- No production component redesign, no new runtime dependency and no change to the approved public website behavior.

## [v1.9.3] — 2026-12-10 — Code Guardian, Consistency Audit & Maintenance Guardrails

### Added
- Root `AGENTS.md` with concise existing-code-first, smallest-useful-change, cleanup and verification rules.
- Reusable `.devin/skills/code-guardian` skill with audit, clean, refactor, consistency, visual, fix, verify and report modes.
- Project Devin lifecycle hooks in `.devin/hooks.v1.json` plus portable hook scripts.
- Version-controlled Git hook scripts in `.githooks/` and `scripts/code-guardian/`.
- Code measurement, static audit and visual-audit tooling; v1.9.3 evidence under ignored `test-results/v1.9.3/`.

### Changed
- Documentation version/status alignment for v1.9.3. Historical v1.9/v1.9.1/v1.9.2 references and `tests/v1.9.2/` paths remain intentional because they are accurate versioned artifacts.
- Development workflow now documents hook installation, removal and lightweight maintenance rules.

### Removed
- Verified unused ServiceIllustration variable/expression cleanup only; no public behavior change.

## [v1.9.2] — 2026-12-10 — Impeccable Refinement, Reliability Gate & Performance Splitting

### Added
- Mandatory v1.9.2 acceptance gate (`tests/v1.9.2/acceptance-gate.cjs`) with explicit assertions and nonzero failure exits, plus GitHub Pages enforcement before artifact upload.
- Route-level React lazy loading for all pages, separating the Three.js/GSAP-heavy homepage chunk from internal-route first visits.
- Brand SVG favicon, browser theme color and code-generated social sharing image with GitHub Pages base paths.
- v1.9.2 implementation and evidence structure under `tests/v1.9.2/` and `test-results/v1.9.2/`.

### Changed
- Enquiry modal accessibility: dialog semantics, initial focus, focus trap/restoration, Escape/backdrop handling, background interaction prevention and in-memory form-state preservation.
- Homepage project previews and non-interactive moving cards use link semantics rather than button semantics while preserving the shared-element Hero-to-Work animation.
- Contact mobile order, tablet header breakpoint behavior, Services/Work/Process editorial spacing, compound-word handling, accordion metadata, and preview-only enquiry copy.
- WebGL animation loop suspends hidden/offscreen scheduling; selective below-fold images use lazy/async decoding.
- Services connected-services and budget documentation corrected to approved status.

### Removed
- Rendered unconfirmed career figures (`100+ websites`, `60+ clients`, `20+ maintained`, `5 countries`) pending owner confirmation; retained internally only as unconfirmed context.
- Verified unused dependencies (`@google/genai`, `dotenv`, `express`, `motion`, `@types/express`) and dead legacy CSS hooks (`--section-space`, `.container-agence`, `.section-header`, `.editorial-grid`).

## [v1.9.1] - 2026-12-09 - Service Artwork, Layout and Responsive Process Refinement

### Added
- Reusable vertical spacing utilities: `section-showcase`, `section-standard`, `section-compact`, `section-cta` and `section-strip`.
- Three genuine compact/standard/hero detail levels for all five service illustrations.
- v1.9.1 rendered-measurement acceptance script and reproducible illustration contact-sheet generator.
- Browser selection/caret styling and stronger mobile hit targets for compact standalone links.

### Changed
- Service heroes now group label, heading, description and CTAs in a tested 7/5 desktop composition with unframed hero artwork.
- Homepage and Services overview cards use artwork-first compositions without nested artwork frames or duplicate large-card icons.
- Particle fields use curved directional flows, density variation, depth scaling, negative space and mathematical edge fading; zero intensity is fully invisible.
- Mobile process timeline moved into a dedicated gutter outside cards; fifth tablet process card spans the full row.

### Preserved
- All 17 routes, copy, service IDs/routes, brand colours, typography, rectangular geometry, themes, Three.js sculpture and Hero-to-Work animation.
- No new runtime dependencies, raster artwork assets, commercial component source or additional WebGL renderer.

---

## [v1.9] - 2026-12-09 - Artwork System and Responsive Process Refinement

### Added
- `ParticleFieldBackdrop` with deterministic horizontal, diagonal, cluster and orbital SVG particle variants.
- `ServiceIllustration` with five theme-aware service illustrations across compact, standard and hero sizes.
- `ProcessConnector` using measured element positions, ResizeObserver and responsive SVG geometry.
- Dedicated Process page timeline styling and restrained orbital artwork.
- v1.9 Playwright validation scripts in `tests/v1.9/`; generated screenshots and reports remain in excluded local `test-results/v1.9/` artifacts.
- `docs/ARTWORK-SYSTEM.md`.

### Changed
- Homepage service cards, Services overview and service detail heroes now use the shared service illustration family.
- Homepage process connector is measured from rendered cards instead of fixed SVG coordinates.
- Mobile process uses a visible left-side vertical timeline; wrapped tablet layouts avoid misleading cross-card connectors.

### Removed
- Retired and deleted `src/components/BlueRibbonBackdrop.tsx` and all customer-facing usages.

### Preserved
- Existing copy, all routes, dark/light themes, shared containers, real project screenshots, Three.js homepage sculpture, Hero-to-Work animation and approved mobile layout decisions.

---

## [v1.8.1] — 2026-12-09 — Mobile Layout Refinement

### Changed
- **Mobile Homepage Hero (`src/components/home/HeroAndWorkSection.tsx`, `src/pages/HomePage.tsx`):**
  - Removed the compact `2×2` mobile hero portfolio preview grid (`< 1024px`) and its reserved spacing so each portfolio project appears only once on mobile inside `#work` Selected Work (`grid-cols-1` below `768px`, `md:grid-cols-2` at `768px+`).
  - Conditionally mounted the unrotated `heroSlotRefs` container only when `isDesktopInteractive` is active (`>= 1024px` and motion allowed), eliminating empty reserved portfolio slot nodes below `1024px` while preserving the entire `>= 1024px` desktop floating cards and bidirectional GSAP ScrollTrigger animation.
  - Respected `prefers-reduced-motion` during programmatic `scrollIntoView` calls (`'auto'` vs `'smooth'`).
- **Mobile & Tablet Services Hero (`src/pages/ServicesPage.tsx`):**
  - Unmounted the right-side hero visual stack (Online booking panel, Online shop panel, TCM Praxis screenshot + caption) and decorative `BlueRibbonBackdrop` below `1024px` (`isDesktop` + `hidden lg:block`) so hidden visuals occupy zero layout space and receive no keyboard focus.
  - Tightened mobile and tablet hero padding (`pt-10 pb-12 md:pt-12 md:pb-14 lg:py-[var(--section-space)]`), let copy span full container width below `1024px`, and added `flex-wrap lg:flex-nowrap` to the `md+` 5-service anchor bar while leaving `>= 1024px` desktop unchanged.
- **Responsive Footer (`src/components/SiteFooter.tsx`):** Changed footer grid from `md:grid-cols-12 gap-10` to `md:grid-cols-2 lg:grid-cols-12 gap-8` (`lg:col-span-4/2/3/3`), eliminating `26px` horizontal overflow caused by the `Start a project ↗` CTA column at `768px` and tightening `1024px` column balance.

---

## [v1.8] — 2026-12-09 — Phase 4: Global Theme System and About Page Optimisation

### Added
- **Global Dark & Light Theme Architecture (`index.html`, `src/index.css`, `src/context/ThemeContext.tsx`, `src/main.tsx`):**
  - Default `data-theme="dark"` theme with persistent `localStorage` storage (`agence25-theme`) and `try/catch` safety.
  - Synchronous pre-hydration `<script>` inside `index.html` applying `data-theme` and `color-scheme` prior to paint (no FOUC).
  - Semantic CSS variables (`--theme-background`, `--theme-surface`, `--theme-surface-alt`, `--theme-text`, `--theme-text-secondary`, `--theme-text-muted`, `--theme-accent`, `--theme-accent-text`, `--theme-border`, `--theme-border-strong`, `--theme-button-*`, `--theme-input-*`, `--theme-focus`, `--theme-overlay`, `--theme-error-*`).
- **Header Theme Switcher (`SiteHeader.tsx`):** Accessible Sun/Moon icon button (`44×44px`, `0px` radius, `aria-label="Switch to light mode"` / `"Switch to dark mode"`) positioned beside the language selector on desktop and inside the mobile drawer.

### Changed
- **Unified Global Theme Adoption (`App.tsx`, all sections & pages):** Removed route/section-based `isLightHeaderSurface` / `isLightSurface` colour switching and decorative dark/light page section bands. Updated `SiteHeader`, `SiteFooter`, `BlueRibbonBackdrop` (with `React.useId()`), `Accordion`, `EnquiryForm`, `EnquiryModal`, `ClientFeedbackSection`, `HeroAndWorkSection`, `ServicesSection`, `ProcessSection`, `AboutTeaserSection`, `FaqAndContactSection`, and all 17 page routes + `NotFoundPage` to follow the active global theme cleanly.
- **Three.js Theme Adaptation (`HeroSculptureCanvas.tsx`):** Added lightweight `theme` effect adjusting `hemiLight`, `rimLight`, glass/filament/orbit/node/particle materials, blending (`AdditiveBlending` in dark mode, `NormalBlending` in light mode), radial CSS aura, and SVG poster fallback without tearing down or recreating the WebGLRenderer or ScrollTrigger state.
- **Primary CTA Contrast Fix:** Standardised all primary CTA buttons to `--theme-button-background: #006DAA` (`5.57:1` WCAG AA contrast with `#FFFFFF`) and `--theme-button-hover: #00588A` (`7.60:1`).
- **About Page Optimisation (`AboutPage.tsx`):** Removed old Section `05` (*A project that shows how I think* / `#design-decisions` featured project block), refined Sections `01–04` with a subtle `/process/` link inside `04`, preserved hidden `ClientFeedbackSection` as `05`, and made Contact section numbering dynamic (`05` while testimonial section is hidden, `06` when active).
- **Legal & Privacy Updates (`LegalNoticePage.tsx`, `PrivacyPolicyPage.tsx`):** Simplified `/legal-notice/` by removing `4. Portfolio references and client websites` and renumbering `1–5`; updated `/privacy-policy/` Section `6. Cookies, fonts, and browser storage` to disclose non-personal `agence25-theme` `localStorage` usage.

---

## [v1.7] — 2026-12-09 — Phase 3: Full-Width Layout, Visual Cleanup & Legal Pages

### Added
- **Legal Pages (`container-reading` `720px`):** Dedicated `/privacy-policy/` (`PrivacyPolicyPage.tsx`) and `/legal-notice/` (`LegalNoticePage.tsx`) pages with Swiss FADP structure, GDPR note, factual preview audit, unconfirmed legal field placeholders (zero fabricated details), clickable table of contents, and `noindex, nofollow` robots directives.
- **Reusable Layout Primitives (`src/index.css`):** `.container-wide` (`1760px`), `.container-standard` (`1600px`), `.container-reading` (`720px`), responsive `--gutter` (`20/32/40/64px`), `--section-space` (`64/80/96/128px`), `.section`, `.split-head`, `.hairline-grid`, `.numbered-row`, and `.hero-grid`.
- **Conditional Testimonial Component (`ClientFeedbackSection.tsx`):** Clean reusable testimonial/case component returning `null` while approved quotes are empty.
- **GitHub Pages Subpath Support:** Idempotent `getSiteBase()`, `stripSiteBase()`, and `sitePath()` in `src/utils/sitePath.ts` (re-exported in `src/utils/navigation.ts`); `VITE_SITE_BASE` in `vite.config.ts`; expanded `scripts/prepare-pages-preview.mjs` to 17 routes + `404.html` + `.nojekyll`; preserved manual `.github/workflows/preview-pages.yml` (`workflow_dispatch`).
- **Internal Documentation:** Added `docs/LEGAL-REVIEW.md` and `docs/GITHUB-PREVIEW.md`.

### Changed
- **Homepage Hero & ScrollTrigger (`HeroSculptureCanvas.tsx`, `HeroAndWorkSection.tsx`):** Widened hero grid (`container-wide`), removed excess bottom padding on hero `<section>`, let H1 wrap naturally inside `max-w-[14ch]`, gave Three.js sculpture a wider responsive `aspect-[16/11] sm:aspect-[16/10]` frame offset slightly left (`restX = -0.45`), reduced right-hand stack preview widths (~`30%–33%`), switched slot measurement anchors to unrotated refs, and consolidated into a single ScrollTrigger `masterTl` keyed to `workGridTop - window.innerHeight * 0.48`.
- **About Page Simplification (`AboutPage.tsx`):** Removed empty portrait placeholder box, removed dashboard mockup, fixed service/project card image attribution (removed misattributed `lia-noble` screenshot on e-commerce card), simplified Working Together to a 5-col `.hairline-grid`, showed single `TCM Praxis` design decision without switcher, and removed nested decorative icon boxes.
- **Consistent Service Numbering (`src/data/services.ts`, `ServicesPage.tsx`):** Aligned `online-booking` (`02`) and `e-commerce` (`03`) sequentially across overview and detail pages while preserving internal IDs.
- **Customer-Facing Cleanup & Footer Navigation:** Removed internal prototype/draft/pending wording from all UI components (`SiteHeader.tsx`, `AboutTeaserSection.tsx`, `ProjectDetailPage.tsx`, `ServicesPage.tsx`, `ServiceDetailPage.tsx`, `ProcessPage.tsx`), converted legal footer buttons/modals into real `/privacy-policy/` and `/legal-notice/` links (`SiteFooter.tsx`), and standardised the calm preview enquiry disclaimer (`"This is a website preview. Enquiries are not sent."`) with Privacy policy links in `EnquiryForm.tsx` / `EnquiryModal.tsx`.

---

## [v1.6] — 2026-12-08 — Global Design System Update

### Added
- Self-hosted variable font packages `@fontsource-variable/inter` and `@fontsource-variable/geist-mono`.
- Normative design system specification (`docs/DESIGN-SYSTEM.md`) and project changelog (`docs/CHANGELOG.md`).
- Font-load (`document.fonts?.ready`) and debounced `ResizeObserver` timeline recalculation in `HeroAndWorkSection.tsx`.

### Changed
- **Typography:** Migrated display typography to `Inter Variable` (`800`, `-0.03em` tracking, `1.05` line-height), body typography to `Inter Variable` (`16px`, `400`, `1.55` line-height), and technical metadata labels (`.font-label`) to `Geist Mono Variable` (`12px`, `750`, `0.08em` tracking).
- **UI Geometry & Borders:** Enforced `0px` UI border radius (`--radius-ui: 0px`) and `1px` hairline structural dividers across all controls, cards, and media frames.

### Removed
- Removed unused `@fontsource/rethink-sans` and static `@fontsource/geist-mono` packages from `package.json`.

---

## [v1.5] — 2026-12-08 — Phase 2 Multi-Page Structure

### Added
- History API routing (`src/utils/navigation.ts`, `src/App.tsx`) supporting direct URL access, refresh, back/forward navigation, and 15 canonical routes plus `NotFoundPage`.
- New draft pages: `/work/`, 4 Project detail pages, 5 Service detail pages, `/process/`, and `/contact/`.
- Shared data modules: `src/data/projects.ts`, `src/data/services.ts`, `src/data/process.ts`, `src/data/faq.ts`.

---

## [v1.0 – v1.4] — 2026-12-08 — Phase 1 Core Pages & Visual References

### Added
- Initial React 19 + TypeScript + Vite + Three.js + GSAP ScrollTrigger implementation covering Homepage (`/`), About (`/about/`), and Services overview (`/services/`).

## Shared site grid and hero refinement — 9 December 2026

This update supersedes earlier 1760px wide / 1600px standard layout rules. All page sections, header and footer share the border-box 1760px site container; existing wide/standard/agence classes are aliases. Legal text remains a centered 720px reading column inside the common grid. Gutters: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, 80px at 2560px. Standard section spacing: 64/80/96/112/128px at base/768/1024/1280/1440. Existing compact mobile hero exceptions remain.

Desktop uses a single full-bleed Three.js canvas behind the content grid, with a larger initial sculpture and a measured right-side rotation target. The existing shared project anchors are 22–24% of the right frame (previously 30–33%). Final Work grid sizes remain unchanged. Mobile artwork and static Selected Work behavior are preserved. The fixed right-side section index is removed. Header and footer Process links open /process/; active header states reflect page routes, not homepage scrolling. Intentional in-page CTAs and FAQ links remain.

Verification status: source changes committed for GitHub Pages preview; CI build and visual browser review are separate checks. No new responsive or animation test results are asserted here.
