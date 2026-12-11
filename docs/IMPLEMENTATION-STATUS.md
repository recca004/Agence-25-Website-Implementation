# Agence 25 — Implementation Status (v2.0.0-rc.1 Final Production Release Candidate)

Date: 11 December 2026
Stack: React 19, TypeScript, Vite, Tailwind CSS v4, `@fontsource-variable/inter`, `@fontsource-variable/geist-mono`, Three.js, GSAP ScrollTrigger
Preview State: deployed static GitHub Pages preview across 18 public routes + accessible 404 fallback at `https://recca004.github.io/Agence-25-Website-Implementation/`, with persistent dark/light global theming (`data-theme="dark"` default). Public enquiry forms intentionally perform local validation only; no enquiry is transmitted and no false delivery success is displayed.

---

## Current v2.0.0-rc.1 implementation summary

v2.0.0-rc.1 is the final production release candidate: a verified trilingual website with a
prepared-and-tested production backend, awaiting owner launch approval. Nothing is live in
production; the preview stays noindex,nofollow with local-validation-only forms.

- **Trilingual public website.** English (root), French (`/fr/`), Swiss Standard German (`/de/`):
  54 prerendered public pages + localized error handling, reciprocal hreflang, matching-language
  canonicals, `<html lang>` per locale (incl. `de-CH`), localized metadata/OG, language switching
  to the corresponding page with service preselection preserved, sitemap with 54 entries and
  alternates. Translations marked pending owner review.
- **Structured data.** JSON-LD per route per locale: Organization/ProfessionalService, WebSite,
  Service, BreadcrumbList — built only from verified visible content. No invented reviews,
  ratings, results or identifiers.
- **Production backend corrected and hardened (TypeScript reference).** Durable acceptance
  decoupled from email delivery; idempotency keys make retries safe; collision-safe references;
  protected (HMAC) duplicate fingerprints with a duplicate window; runtime validation of all
  untrusted input with controlled errors; persistent storage; authenticated review/export/delete;
  notification states with retry. 58/58 automated tests including real HTTP boundary tests.
- **PHP production adapter prepared and locally verified.** Mirrors the contract on the existing
  shared hosting (PDO/SQLite, environment-only secrets, Bearer-protected admin + worker,
  pluggable mail transport). Verified 33/33 at the real HTTP boundary including end-to-end
  worker delivery through the log transport. Activation requires owner approval — see
  `server/php/README.md`.
- **Analytics prepared, disabled.** Consent-aware tracker enforcing an approved event set with a
  no-personal-data contract, inactive everywhere until owner approval; existing live tracking
  stack inventoried in `docs/MEASUREMENT-PLAN.md` (GTM/GA4/Clarity/Facebook pixel).
- **WordPress migration inventory.** 179 live URLs inventoried and classified with verified
  business facts and the translated-slug redirect problem documented —
  `docs/WORDPRESS-MIGRATION-INVENTORY.md`. WordPress untouched.
- **Legal documents production-aware.** Privacy policy describes the actual production processing
  in honest dual-state framing (EN/FR/DE); owner-dependent facts remain marked launch blockers.
- **Production build verified.** `npm run build:production` — root asset paths, production
  canonicals, sitemap/robots, indexing protection intact until the documented launch switch.
  Rollback keeps WordPress in place until verified cutover.

Validation gates: acceptance gate 0 failures across 55 probed routes (all languages, both themes
for EN); i18n gate 0 failures across 54 localized routes; complete link audit green; backend
58/58; PHP boundary 33/33. Details in the v2.0-rc.1 final report.

Final-review corrections after the first rc.1 build: switching **to** English from a localized
page re-applied the active locale prefix (unprefixed EN targets are indistinguishable from
neutral navigation input — FR↔DE only worked by accident). Fixed at the source with explicit
target-locale disambiguation in both the static hrefs and the SPA pipeline, pinned by new i18n
gate coverage. Decorative eyebrow accent bars removed per the refined hairline construction
rule. Both corrections validated: acceptance gate 0 failures, i18n gate 0 failures.

---

## Previous v1.11.0 implementation summary

v1.11 combines the remaining interface corrections with production-integration preparation. Everything backend-related is **prepared and mock-tested — nothing is live in production**; see `docs/PRODUCTION-INTEGRATION.md` for the audit, recommendation, security model and owner decision checklist.

- **Process connector refined.** Responsive 32–44px distance above cards (was fixed 18px), smooth Catmull-Rom spline through the five measured nodes, shallower stepped card progression, and a one-shot signal animation travelling Research → Grow when the section enters the viewport. Mobile vertical timeline and wrapped tablet layout unchanged.
- **Service illustrations refined.** The dashed orbital guides no longer cross foreground compositions — diagonal crossing dashes removed, orbital ellipse enlarged to the periphery at quiet opacity. Service identities and shapes unchanged.
- **Artwork motion.** One-shot viewport-triggered signals (~3.4–3.6s) across all service heroes and the connected-services overview, implemented in the existing SVG system with no new dependencies; never looping, static final composition, never started for reduced-motion visitors. Infinite pulse loops removed.
- **Case studies completed.** Shared structure for all four projects: Project goal → Solution provided → Scope & deliverables → Design and implementation → What visitors can do. Solution provided uses confirmed scope and observable features; unconfirmed challenges are framed as supported project goals. Nothing invented.
- **Complete link audit.** 478 unique links across all 19 routes inventoried and validated inside the acceptance gate — source, context, label, real HTTP status, meaningful-static-HTML proof, hash targets, preselection values. Zero failures; no external/mailto/tel links are currently published.
- **Request-handling backend prepared.** Shared contract, environment-driven transport, submission state machine (all failure/retry states with data preservation), honeypot + timing spam protection in both forms, server reference implementation (validation, rate limiting, dedupe, store, email flows), 28 automated tests wired into pre-push. The preview remains honest local-validation; no endpoint is configured anywhere.
- **Production preparation documented.** Infrastructure audit of agence25.com (publicly verified facts), backend recommendation (existing hosting endpoint), email flows, request management workflow, environment separation, rollback, and the consolidated owner decision checklist — in `docs/PRODUCTION-INTEGRATION.md`.

All v1.10.x foundations are preserved unchanged.

## Previous v1.10.1 implementation summary

v1.10.1 is a targeted pricing, contact and visitor-journey refinement on top of the v1.10 foundations, not a redesign:

- **Approved guide prices updated** in the shared `GUIDE_PRICES` source (`src/data/faq.ts`) and synchronized across the homepage FAQ, Services overview, all five service detail pages and documentation: small website CHF 1,000–3,000; business website / online booking CHF 500–7,000; advanced e-commerce / custom / AI CHF 1,500–12,000; large project / integrations CHF 5,000–20,000; ongoing monthly care CHF 150–650 / month. Smaller budgets are explained as covering focused setups, integrations or improvements to existing websites rather than complete new builds. All ranges remain non-binding guides; compatible narrower scoped ranges on service detail pages are preserved.
- **Two distinct contact journeys.** `/contact/` is now a simpler general contact page (name, email, optional company, reason, subject, message — no budget, service selection, website URL or project description). `/start-a-project/` carries the approved detailed project enquiry composition. The site has 18 public routes plus the 404 fallback; both pages are prerendered with distinct metadata.
- **URL-based service preselection** (`/start-a-project/?service=<slug>`) validated against known services and applied after hydration, so preselection survives direct links and refreshes while server markup stays deterministic.
- **Header, footer and CTA destinations updated**: desktop and mobile menus are Work | Services | Process | About | Contact with the Start a project CTA opening `/start-a-project/`; project-related CTAs across home, Work, Process, service detail and project detail pages open `/start-a-project/` (with service preselection where relevant); general contact paths open `/contact/`. Navigation keeps real anchor hrefs.
- **Form consolidation.** The complete detailed enquiry form now lives in exactly one place (`/start-a-project/`); the About and Services pages lead with clear project CTAs instead of embedded duplicates, and the enquiry modal was retired (its openers were dead without JavaScript and duplicated the dedicated page). One `EnquiryForm` implementation remains with its approved accessibility behavior; the new general `ContactForm` reuses the same field styles, validation patterns, accessible errors and theme tokens. Both forms remain preview-only with honest copy — nothing claims a message was transmitted.
- **Case studies refined.** Public measurement-plan messaging removed from all four projects; proposed KPIs and evidence requirements preserved internally in `docs/V1.10-EVIDENCE-ACCESSIBILITY-AI-RESEARCH.md`. No results section is displayed because no verified results exist. Design sections retitled "Design and implementation" and reframed from unconfirmed first-person history to observable delivered features with clearly framed intended benefits.
- **Privacy Policy** section 5 updated to describe the actual two preview forms.

All v1.10 foundations are preserved unchanged: prerendering architecture, accessibility corrections, evidence taxonomy, permanent standards, Technical Editorial design system, homepage artwork/animation, themes and route-level code splitting.

## Previous v1.10 implementation summary

v1.10 is a technical-foundations release implementing the owner-approved research in `docs/V1.10-EVIDENCE-ACCESSIBILITY-AI-RESEARCH.md`:

- **Build-time prerendering.** All 17 canonical routes plus the 404 fallback are rendered to meaningful static HTML at build time from the existing React tree (`src/entry-server.tsx` + `scripts/prepare-pages-preview.mjs`). Route-specific titles, descriptions and Open Graph metadata come from one shared source (`src/data/routeMeta.ts`). Artwork markup is hydration-neutral and themed through CSS custom properties; no framework migration, no new runtime dependencies, preview `noindex, nofollow` unchanged.
- **Accessibility corrections.** Input boundary contrast corrected through the shared `--theme-input-border` token (measured 1.28–1.45:1 before, 3.32–3.82:1 after in both themes); form fields restored to the shared `:focus-visible` indicator; `scroll-padding-top` compensates the fixed header for anchor and focus scrolling; the reduced-motion guard prevents even a transient WebGL canvas mount.
- **Permanent validation.** The v1.9.2 acceptance gate now measures rendered text/non-text contrast, keyboard focus visibility, focus-obscuring, form labels, error semantics, target sizes, heading structure and raw-HTML prerendering across representative routes in both themes. Screen-reader verification remains pending as an honestly labeled manual requirement (see `docs/DEVELOPMENT-WORKFLOW.md` §11.2).
- **Evidence-led case studies.** `src/data/projects.ts` now carries `evidenceSections` with an explicit evidence status per section; the shared `ProjectDetailPage` renders them with honest framing. All four projects publish proposed outcome measurements explicitly labeled as unmeasured. Unconfirmed first-person design rationale remains unpublished pending owner confirmation.
- **Permanent standards.** `docs/DEVELOPMENT-WORKFLOW.md` §11 establishes evidence-led design, accessibility-first development (WCAG 2.2 AA target), AI-ready content, measurement-ready projects and existing-code-first implementation as permanent agency requirements.

All v1.9.5 artwork and viewport behavior is preserved: exact hero viewport fit, four-line desktop H1, Hero-to-Work animation, sculpture bounds/rotations, services artwork, mobile/tablet/reduced-motion/no-WebGL fallbacks and route-level code splitting.

## Previous v1.9.5 implementation summary

v1.9.5 is a targeted visual correction release, not a redesign. It corrects owner-reviewed homepage hero composition, Three.js sculpture framing and Services overview artwork while preserving the Technical Editorial identity, Signal/Circuit palette, Inter Variable + Geist Mono Variable typography, 1760px shared container, rectangular hairline construction, dark/light themes, forward/reverse Hero-to-Work transition, service illustration families, particle fields, all 17 routes and the 404 fallback.

The desktop homepage hero now fits the initial viewport with the information strip visible at supported desktop heights, uses the shared `--header-height` measurement, uses a 6/6 copy/visual grid for a balanced four-line H1, and removes the obsolete bottom artwork-layer gap. The sculpture scale is calculated from measured geometry across the permitted rotation range and current canvas dimensions rather than the previous fixed desktop scale. The Services introduction replaces the obsolete booking/shop/screenshot collage with a connected-services illustration built from the existing `ServiceIllustration` architecture; the real TCM connected-services example lower on the page remains unchanged. The detailed measurements and validation evidence are recorded in `docs/IMPLEMENTATION-REPORT-V1.9.5.md`.

v1.9.3/v1.9.3.1 remain the accepted maintenance/guardrail foundation: visual audits fail nonzero for mandatory defects, static audit coverage is broader, Git hooks validate staged/outgoing revisions in isolation, lifecycle Stop classification uses a session baseline, and isolated fixture tests verify detector behavior. Historical `tests/v1.9.2/` names are intentionally retained because they are working versioned test assets, not incorrect references.

Implemented and verified highlights:

- Route-based React lazy loading separates the homepage renderer/artwork bundle from internal routes. Internal first visits no longer download the homepage chunk.
- The v1.9.2 acceptance gate (`npm run test:acceptance` / `bun run test:acceptance`) is the authoritative browser gate and returns nonzero on failed criteria; it is wired into the GitHub Pages workflow before artifact upload. v1.9.5 extends it with targeted viewport-height, sculpture-bounds, Services artwork, resize, reduced-motion and WebGL-fallback checks.
- The enquiry dialog implements dialog semantics, initial focus, focus trapping, Escape/backdrop behavior, focus restoration and in-memory form-state preservation. No personal enquiry data is written to browser storage.
- Homepage project previews use real anchor semantics while preserving the Hero-to-Work animation and keyboard access.
- Unconfirmed owner-reported career figures are hidden from rendered public pages and retained only in internal documentation as pending confirmation.
- Contact mobile ordering places the heading/introduction/form before the explanatory process card; tablet header behavior uses the compact menu below the desktop breakpoint and preserves the 32px gutter at 768px.
- Services, Work, Process and project/service detail compositions received controlled editorial spacing, split-heading and typography refinements without removing approved connected-services or budget content.
- Metadata now includes a brand SVG favicon, theme color and code-generated social sharing artwork with deployment-aware base paths.
- Verified unused dependencies were removed; dead legacy CSS tokens/classes were removed; below-fold imagery uses selective lazy/async decoding; the WebGL render loop suspends scheduling while hidden or offscreen.
- v1.9.5 header, page-offset, mobile-drawer and hero padding measurements use one `--header-height` token instead of repeated hard-coded values.
- v1.9.5 homepage compact service illustrations crop the shared SVG coordinate space more tightly, using more card width without increasing card height.
- v1.9.5 does not add a runtime dependency, second WebGL renderer, duplicate artwork system or new public route.

Pre-launch dependencies remain unchanged: real enquiry delivery/backend/spam protection/receipt behavior, production legal entity/contact/privacy details, approved direct contact fallback, approved proof assets/testimonials/founder photography, and final translation launch strategy.

## Route status

All 18 public routes remain implemented and included in the static GitHub Pages preparation output, plus `404.html` and `.nojekyll`:

`/`; `/about/`; `/work/`; four project detail routes; `/services/`; five service detail routes; `/process/`; `/contact/`; `/start-a-project/`; `/privacy-policy/`; `/legal-notice/`; and the 404 fallback.

---

## Historical implementation record

The sections below are the earlier v1.8.x/v1.9.x implementation record. Where they conflict with the v1.9.5 summary, root `DESIGN.md`, `docs/DESIGN-SYSTEM.md`, or the v1.9.5 implementation report, the current v1.9.5 documents take precedence.


## 1. Completed Pages & Routes (18 Public Routes + 404 Fallback)

| Page / Template | Route(s) | Status | Source File(s) |
|---|---|---|---|
| Homepage | `/` | v1.8.1 refined: removed compact mobile hero portfolio grid & unmounted empty desktop hero slots below `1024px`; mobile follows Headline → Copy → CTA → Sculpture → Stats → static Selected Work (`grid-cols-1 md:grid-cols-2`, zero duplicate project images); desktop `>= 1024px` hero & ScrollTrigger transition preserved | `src/pages/HomePage.tsx`, `src/components/home/HeroAndWorkSection.tsx`, `src/components/HeroSculptureCanvas.tsx` |
| About | `/about/` | Phase 4 optimised: removed old Section `05` (*A project that shows how I think*), subtle `/process/` link added in `04`, dynamic Contact numbering (`05` while testimonial section is hidden, `06` when active), full dual-theme tokens | `src/pages/AboutPage.tsx`, `src/components/ClientFeedbackSection.tsx` |
| Work overview | `/work/` | Global dual-theme tokens, unmodified real project screenshots (`container-wide`) | `src/pages/WorkPage.tsx` |
| Individual project pages (×4) | `/work/tcm-praxis-weissenberger-lu/`, `/work/samaritains-fribourg/`, `/work/lia-noble/`, `/work/ecrin-du-felin/` | Editorial case-study layout following active dark/light theme tokens | `src/pages/ProjectDetailPage.tsx` |
| Services overview | `/services/` | v1.9.5: desktop right-side connected-services illustration built from the shared service-artwork system; obsolete booking/shop/TCM-preview collage removed; compact mobile/tablet hero remains free of large right-side artwork; wrapping 5-service shortcut bar and real TCM connected-services example lower on the page preserved | `src/pages/ServicesPage.tsx`, `src/components/artwork/ServiceIllustration.tsx` |
| Individual service pages (×5) | `/services/web-design/`, `/services/online-booking/`, `/services/e-commerce/`, `/services/ai-automation/`, `/services/website-care/` | Consistent `01–05` sequential service detail pages following active global theme | `src/pages/ServiceDetailPage.tsx` |
| Process | `/process/` | Five-stage `.numbered-row` delivery guide following active global theme | `src/pages/ProcessPage.tsx` |
| Contact | `/contact/` | Shared `EnquiryForm` with clear preview disclaimer (`"This is a website preview. Enquiries are not sent."`) following active global theme | `src/pages/ContactPage.tsx` |
| Privacy policy | `/privacy-policy/` | Updated Section `6` to disclose non-personal `agence25-theme` `localStorage` usage; full dark/light theme support; `noindex, nofollow` | `src/pages/PrivacyPolicyPage.tsx` |
| Legal notice | `/legal-notice/` | Simplified to sections `1–5` (removed Section `4. Portfolio references and client websites` and its TOC anchor); full dark/light theme support; `noindex, nofollow` | `src/pages/LegalNoticePage.tsx` |
| 404 Not Found | Any unknown path | Accessible 404 fallback (`dist/404.html` on GitHub Pages) following active global theme | `src/pages/NotFoundPage.tsx` |

---

## 2. Shared Theme Architecture, Components & Layout System

- **Global Dual-Theme Infrastructure (`index.html`, `src/index.css`, `src/context/ThemeContext.tsx`, `src/main.tsx`):**
  - Inline pre-paint script inside `index.html` sets `data-theme` (`'dark'` default for first-time visitors) and `color-scheme` from `localStorage.getItem('agence25-theme')` inside `try/catch` before React mounts, eliminating white/dark FOUC.
  - `ThemeProvider` (`useTheme`) exposes `theme`, `setTheme`, and `toggleTheme` while keeping `agence25-theme` synced cleanly.
  - Full semantic `--theme-*` token set for `[data-theme="dark"]` and `[data-theme="light"]`, with `#006DAA` (`5.57:1`) and hover `#00588A` (`7.60:1`) standardized across every primary CTA button.
- **Global Header Switcher (`SiteHeader.tsx`, `App.tsx`):** Removed route-based `isLightHeaderSurface` / section color overrides from `App.tsx`. Added accessible Sun/Moon toggle (`44×44px`, `0px` radius, `aria-label="Switch to light mode"` / `"Switch to dark mode"`) beside the language selector and in the mobile menu drawer.
- **Reactive WebGL & SVG Illustrations (`HeroSculptureCanvas.tsx`, `ServicesSection.tsx`, `ProcessSection.tsx`, service illustrations and particle fields):** Theme changes update lights, material opacities, blending (`AdditiveBlending` vs `NormalBlending`), SVG gradients (`React.useId()`), and strokes in place without recreating WebGL contexts or tearing down ScrollTrigger timelines. `BlueRibbonBackdrop` was retired in v1.9 and is superseded as active artwork.
- **Full-Width Breakpoint Container System & History Routing (`src/utils/sitePath.ts`, `src/utils/navigation.ts`):** Uses the shared `1760px` site container and `720px` inner reading column, base-aware routing across `/` and `/Agence-25-Website-Implementation/`, and `scripts/prepare-pages-preview.mjs`.

---

## 3. Pending Owner Content & Pre-Launch Confirmations

1. **Legal & Business Verification (`docs/LEGAL-REVIEW.md`):** Confirmed legal entity/form, registered Zürich street address, verified direct email/phone, commercial register/UID/VAT status, final hosting DPA, live form backend + retention period, and GDPR scope before removing `noindex, nofollow`.
2. **Visual & Editorial Content:** Genuine portrait photograph of Mario, approved client testimonial for `ClientFeedbackSection`, dedicated case-study details for `Lia Noble`, `Écrin du félin`, and `Samaritains Fribourg`, e-commerce/automation/care screenshots, optional DE/FR translations, and guide pricing/timeline approvals.

---

## 4. Verification & Test Results (9 December 2026 · v1.8.1)

- **`tsc --noEmit` (`lint_applet`):** Passed with exit code `0` (0 errors).
- **Production Build (`compile_applet` / Vite):** Passed with exit code `0`; bundled self-hosted `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` cleanly.
- **Headless Chromium Browser Verification (Chrome Headless Shell v1247 across `http://localhost:3000`):**
  - **All 8 viewport widths tested (`320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`):** Verified zero horizontal overflow (`scrollWidth <= innerWidth`) across both `/` and `/services/` after fixing `SiteFooter` tablet grid wrapping (`md:grid-cols-2 lg:grid-cols-12`) and `ServicesPage` `md` shortcut bar wrapping.
  - **Homepage `< 1024px` (`320–768px`):** Verified `0` images inside `#hero`, `0` empty slot containers inside `#hero`, `4` unique project images inside `#work`, and natural vertical ordering (`H1 < CTA < Work`).
  - **Homepage `>= 1024px` (`1024–1920px`):** Verified `4` hero anchor slots + `4` interactive floating project cards, ScrollTrigger forward scale/translation (`228px` → `625px`) and reverse return (`top: 181, width: 228`), live resize transitions (`1440px → 390px → 1440px`) without overflow or duplicate cards, and `prefers-reduced-motion: reduce` fallback (`0` hero slots, static SVG poster, `4` static Work images).
  - **Services `< 1024px` (`320–768px`) & `>= 1024px` (`1024–1920px`):** Verified `0` right-side preview panels/images and compact hero padding (`40px/48px` mobile, `48px/56px` tablet) below `1024px`, and intact 2-column visual composition (`1` TCM image + booking/shop cards) at `1024px+`.
  - **Theme Toggle, Persistence & Navigation:** Verified toggling `Switch to light mode`, persistence across reload via `localStorage` (`agence25-theme`), reduced-motion scrolling, and internal navigation (`/work/tcm-praxis-weissenberger-lu/`).
- **Environment Constraints:** Git commit/push and GitHub Actions deployment intentionally withheld (no `.git` repo in sandbox; per v1.8.1 instructions, awaiting owner visual approval).

## Shared site grid and hero refinement — 9 December 2026

This update supersedes earlier 1760px wide / 1600px standard layout rules. All page sections, header and footer share the border-box 1760px site container; existing wide/standard/agence classes are aliases. Legal text remains a centered 720px reading column inside the common grid. Gutters: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, 80px at 2560px. The universal 64/80/96/112/128px section rhythm in the original update is superseded by v1.9.1 spacing categories; exact responsive values are recorded in `docs/DESIGN-SYSTEM.md`. Existing compact mobile hero exceptions remain.

Desktop uses a single full-bleed Three.js canvas behind the content grid, with a larger initial sculpture and a measured right-side rotation target. The existing shared project anchors are 22–24% of the right frame (previously 30–33%). Final Work grid sizes remain unchanged. Mobile artwork and static Selected Work behavior are preserved. The fixed right-side section index is removed. Header and footer Process links open /process/; active header states reflect page routes, not homepage scrolling. Intentional in-page CTAs and FAQ links remain.

Verification status: source changes committed for GitHub Pages preview; CI build and visual browser review are separate checks. No new responsive or animation test results are asserted here.


---

## 5. v1.9 Verification & Test Results (9 December 2026)

### Implemented

- Retired and deleted `src/components/BlueRibbonBackdrop.tsx`; no rendered BlueRibbonBackdrop markup remains.
- Added `src/components/artwork/ParticleFieldBackdrop.tsx` with deterministic seeded horizontal, diagonal, cluster and orbital SVG variants.
- Added `src/components/artwork/ServiceIllustration.tsx` for `web-design`, `online-booking`, `e-commerce`, `ai-automation` and `maintenance`.
- Added `src/components/artwork/ProcessConnector.tsx` using measured element positions, `ResizeObserver`, window resize and font-load recalculation.
- Integrated the service illustration family into homepage service cards, Services overview cards/rows and individual service heroes.
- Replaced fixed homepage process connector coordinates with measured desktop nodes and vertical ticks; mobile uses a visible left vertical timeline; wrapped tablet layouts omit misleading cross-card connectors.
- Added a responsive editorial timeline and restrained orbital field to `/process/`.
- Added `docs/ARTWORK-SYSTEM.md` and local v1.9 browser evidence in `test-results/v1.9/`.

### Executed checks

- `bun install --frozen-lockfile`: passed; no dependency changes.
- `bun run lint` / `tsc --noEmit`: passed with exit code 0.
- `bun run build:gh-pages`: passed with exit code 0; script prepared 17 preview routes and `404.html`.
- Playwright final acceptance (`tests/v1.9/reports/final-acceptance-report.json`; generated local output in `test-results/v1.9/`):
  - 17 required widths from 320px through 3440px checked in both dark and light themes.
  - No horizontal overflow failures.
  - No BlueRibbon markup failures.
  - All 17 canonical routes returned HTTP 200 with one `h1` and no overflow.
  - Missing-route fallback rendered HTTP 200 with 404 content in local SPA development mode.
  - Desktop process node x-position deltas at 1440px: `[0, 0, 0, 0, 0]` pixels, within the required 2px tolerance. Boundary checks at 767/768/769, 1023/1024/1025 and 1279/1280/1281 showed the expected vertical/wrapped/horizontal connector modes with zero overflow (`boundary-check-report.json`).
  - Connector positions changed correctly after live resize from 1440px to 1280px.
  - Mobile vertical timeline present at 390px; wrapped tablet connectors absent at 768px and 1024px as designed.
  - Four desktop moving hero portfolio cards present; one homepage canvas only; four static mobile Work images; mobile moving layer hidden.
  - Theme toggle persisted as `light` through reload.
  - Reduced-motion particle animation computed as `none`; decorative artwork was not keyboard-focusable. Viewport motion check confirmed offscreen particle fields paused and in-view fields ran (`viewport-motion-check.json`).
  - Zero page errors and zero console errors in the acceptance run.
- Supplemental Playwright acceptance (`tests/v1.9/reports/supplemental-acceptance-report.json`):
  - Hero-to-Work forward center deltas: `[0, 0, 0, 0]` pixels; reverse deltas: `[0, 0, 0, 0]` pixels.
  - Mobile landscape 844×390: no overflow, one `h1`.
  - Keyboard first focus: visible “Skip to content” link.
  - Header navigation to `/services/` succeeded. Route-return check after `/process/` → home found exactly one homepage connector SVG and five connector nodes (`route-return-check.json`).
  - Contact preview form present with 8 fields/controls and prototype-only notice; no overflow. A local form-fill regression reached the “Enquiry details checked” preview confirmation with zero page errors (`form-regression-report.json`).
  - WebGL-disabled Chromium: no page errors, no DOM canvas, homepage content remained readable.
  - Internal link regression scanned all 17 routes and validated 20 unique internal hrefs, including hash targets: zero failures (`link-regression-report.json`).
  - 125%, 150% and 200% CSS zoom approximations: no overflow, five process cards remained present.

### Visual review evidence

Final screenshots and contact sheets are stored in `test-results/v1.9/final/`. Earlier baseline comparison captures are in `test-results/v1.9/baseline/`. Review sheets are in `test-results/v1.9/`.

### Known limitations and remaining issues

- Browser zoom at 125%, 150% and 200% could not be controlled as real Chrome browser zoom with the available Playwright API. CSS-zoom approximations at all three levels passed without overflow; this is not identical to native browser zoom.
- The large existing JavaScript bundle warning remains: about 1.15 MB minified / 305 kB gzip. This predates v1.9 and is not a build failure.
- Vite reports the existing `__dirname` use in `vite.config.ts` as a future native-config compatibility warning.
- `THREE.Clock` deprecation and headless screenshot WebGL `ReadPixels` performance warnings may still appear; no runtime page errors were observed.
- The local dev server serves unknown routes as the React SPA fallback with HTTP 200; the static GitHub Pages build generates a physical `404.html` through `prepare-pages-preview.mjs`.
- No production backend, paid service or external artwork dependency was added. Generated screenshots remain local validation artifacts rather than website assets.

## 6. v1.9.1 Verification & Test Results (9 December 2026)

### Implemented

- Grouped 7/5 service heroes on all five service detail pages, with responsive tablet/mobile ordering and unframed hero artwork.
- Artwork-first homepage and Services overview cards without duplicate large-card icons or nested artwork frames.
- Reusable vertical spacing utilities and page-level section category assignments.
- Compact, standard and hero variants for all five service illustrations.
- Directional, faded, depth-varied particle fields and corrected zero-intensity handling.
- Mobile process timeline gutter, full-row fifth tablet card and preserved measured desktop connector.
- Stronger mobile/tablet hit targets for primary navigation, footer, guide, legal/privacy index and hero orbital links.

### Executed checks

- `bun install --frozen-lockfile`: passed.
- `bun run lint` / TypeScript validation: passed.
- `bun run build:gh-pages`: passed; 17 preview routes, 4 project images and 404 fallback generated.
- `node tests/v1.9.1/v191-acceptance.cjs`: zero homepage overflow failures, zero route overflow failures, desktop connector deltas `[0,0,0,0,0]`, mobile gutter pass, tablet pass, service hero pass, illustration variant pass, particle edge pass, off-screen pause pass, reduced-motion pass, one homepage canvas, four mobile Work images, no duplicate moving layer, minimum measured mobile hero button height 44px, standalone touch-target pass, zero page errors and zero console errors.
- Retained v1.9 scripts `final-acceptance`, `supplemental-acceptance`, `boundary-check`, `link-regression-check`, `form-regression-check`, `zoom-check` and `zoom-layout-check`: all passed locally.

### Evidence

Generated evidence is under ignored `test-results/v1.9.1/`, including baseline captures, responsive review captures, hero-ratio comparison, process captures, dark/light service cards and illustration contact sheets. Detailed decisions are in `docs/V1.9.1-VISUAL-REVIEW.md`.
