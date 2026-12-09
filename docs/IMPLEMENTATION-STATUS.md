# Agence 25 — Implementation Status (Phase 2 · v1.6 Global Design System)

Date: 8 December 2026  
Stack: React 19, TypeScript, Vite, Tailwind CSS v4, `@fontsource-variable/inter`, `@fontsource-variable/geist-mono`, Three.js, GSAP ScrollTrigger  
Prototype State: Design-review multi-page prototype updated with the Global Design System (forms operate in client-side validation/preview mode; no live data transmission).

---

## 1. Completed Pages & Routes (15 Public Routes + 404 Fallback)

| Page / Template | Route(s) | Status | Source File(s) |
|---|---|---|---|
| Homepage | `/` | Phase 1 approved layout preserved (Three.js hero sculpture + Hero-to-Work ScrollTrigger transition, updated internal links) | `src/pages/HomePage.tsx`, `src/components/home/*` |
| About | `/about/` | Phase 1 seven-section layout preserved; project CTAs linked to `/work/<slug>/` | `src/pages/AboutPage.tsx` |
| Work overview | `/work/` | Phase 2 draft structure implemented with real project screenshots | `src/pages/WorkPage.tsx` |
| Individual project pages (×4) | `/work/tcm-praxis-weissenberger-lu/`, `/work/samaritains-fribourg/`, `/work/lia-noble/`, `/work/ecrin-du-felin/` | Phase 2 reusable draft case study template (`ProjectDetailPage`) | `src/pages/ProjectDetailPage.tsx` |
| Services overview | `/services/` | Phase 1 selected four-section layout preserved; temporary scroll-to-form workaround replaced with links to `/services/<slug>/` | `src/pages/ServicesPage.tsx` |
| Individual service pages (×5) | `/services/web-design/`, `/services/online-booking/`, `/services/e-commerce/`, `/services/ai-automation/`, `/services/website-care/` | Phase 2 reusable draft service template (`ServiceDetailPage`) | `src/pages/ServiceDetailPage.tsx` |
| Process | `/process/` | Phase 2 draft five-stage overview (`ProcessPage`) | `src/pages/ProcessPage.tsx` |
| Contact | `/contact/` | Dedicated enquiry page reusing shared `EnquiryForm` | `src/pages/ContactPage.tsx` |
| 404 Not Found | Any unknown path | Accessible fallback showing requested path and primary navigation links | `src/pages/NotFoundPage.tsx` |

---

## 2. Shared Components & Data Sources

- **Navigation & History Routing:** `src/utils/navigation.ts` (`AppRoute` union, `parseRoute`, `getCanonicalPath`) paired with `window.history.pushState` / `popstate` in `src/App.tsx` for direct URL access, refresh, back/forward navigation, per-route `<title>` and `<meta name="description">`, and automatic light/dark header adaptation.
- **Global Chrome:** `SiteHeader.tsx` (fixed 3-zone header linking to `/work/`, `/services/`, `/process/`, `/about/`, and `/contact/`, with keyboard-accessible mobile drawer, Escape close, outside click close, and focus return) and `SiteFooter.tsx` (navigation links, all 5 individual service links, `/contact/` CTA, and prototype Privacy/Legal dialogs).
- **Reusable Content Data:**
  - `src/data/projects.ts` — Single source of truth for the 4 confirmed projects, client/industry metadata, confirmed services, and documented design decisions.
  - `src/data/services.ts` — Single source of truth for all 5 services, draft detail copy, problems/goals, typical inclusions, confirmed project mappings, and service FAQs.
  - `src/data/process.ts` — Shared summary steps for Homepage/About and expanded 5-stage client expectations/approval checkpoints for `/process/` and service detail pages.
  - `src/data/faq.ts` — Shared accordion items for Homepage and Services overview.
- **Forms & Interactive UI:** `EnquiryForm.tsx`, `EnquiryModal.tsx`, `Accordion.tsx`, `BlueRibbonBackdrop.tsx`, `BrandWordmark.tsx`, `HeroSculptureCanvas.tsx`.
- **Global Design System (`src/index.css`):** Self-hosted `@fontsource-variable/inter` (display `800`, `-0.03em`, `1.05`; body `16px`, `400`, `1.55`) and `@fontsource-variable/geist-mono` (`.font-label`: `12px`, `750`, `0.08em`); `0px` UI border radius (`--radius-ui: 0px`) and `1px` hairline structural borders across all controls, cards, modals, accordions, and media frames; `Rethink Sans` removed; organic SVG artworks and Three.js hero sculpture preserved.
- **Internal Documentation Separation:** Source docs organized in `/docs/` (`PRD.md`, `DESIGN.md`, `DESIGN-SYSTEM.md`, `Copy.md`, `IMAGE-INDEX.md`, `CHANGELOG.md`, `IMPLEMENTATION-STATUS.md`); `public/` contains only runtime images under `public/images/projects/`.

---

## 3. Working Interactions

- Continuous GSAP ScrollTrigger + Three.js Hero-to-Work transition on desktop Homepage (`>= 1024px` without reduced motion) with static/mobile fallback and reduced-motion support.
- Orbiting service buttons in Hero and cards in Homepage Services link directly to individual `/services/<slug>/` routes.
- Selected Work cards (Hero mobile preview, Work grid, and caption links), Work overview cards, and About page project CTAs open individual `/work/<slug>/` pages.
- Service cards and rows on `/services/` open individual `/services/<slug>/` pages; Contact CTAs from service and project detail pages pre-select the corresponding service in `/contact/` via React state (no personal data in URLs).
- Accessible FAQ/Help Choosing accordions (`aria-expanded`, `aria-controls`, keyboard operable).
- Prototype `EnquiryForm` validates required fields (`name`, `email`, `message`) with error summary and inline field messages, preserves state on error, and displays a clear design-review preview banner (no live transmission).

---

## 4. Missing Content, Missing Assets & Pending Owner Approvals

1. **Assets:**
   - Genuine founder portrait of Mario (Homepage About teaser & About hero currently display clearly labelled neutral placeholders).
   - Dedicated booking-flow screenshots (beyond `tcm-praxis-weissenberger-lu.webp`), approved e-commerce / AI automation / website care project examples, and introduction/reel video (buttons kept hidden until assets exist).
   - Official vector logo asset exports if different from CSS/typographic `BrandWordmark`.
2. **Copy & Content Approvals:**
   - Dedicated copywriting and visual design passes for all Phase 2 draft pages (`/work/`, `/work/<slug>/`, `/services/<slug>/`, `/process/`, `/contact/`).
   - Documented business challenges, design rationales, and outcomes for `Lia Noble`, `Écrin du félin`, and `Samaritains Fribourg`, plus verification of `TCM Praxis` rationale.
   - Owner-approved client testimonial & attribution for About section `06` (currently rendered as an honest review-gate notice without fake quotes, ratings, or portraits).
   - Final approval of pricing bands, VAT/third-party fee disclosures, delivery timelines, monthly care terms, Privacy policy / Legal notice wording (Swiss FADP), and DE/FR translations.
3. **Production Integration:**
   - Real server-side enquiry submission endpoint, spam protection, and verified receiving email address for `EnquiryForm`.

---

## 5. Verification & Test Results

Performed on 8 December 2026 after the v1.6 Global Design System update and documentation edits:

- **TypeScript Lint (`lint_applet` / `tsc --noEmit`):** Passed with exit code `0` (0 errors).
- **Production Build (`compile_applet` & `npm run build` / `vite build`):** Passed with exit code `0`; verified `dist/assets/` bundles `@fontsource-variable/inter` (`inter-*-wght-normal-*.woff2`) and `@fontsource-variable/geist-mono` (`geist-mono-*-wght-normal-*.woff2`) variable fonts with zero `Rethink Sans` font files, and `dist/` excludes internal markdown documentation.
- **Source Audit (`grep` across `src/`):** Confirmed zero occurrences of curved UI utility classes, `shadow-*`, `backdrop-blur`, `bg-gradient`, `Rethink Sans`, sub-`12px` text classes, or the discarded `"Swiss Digital Craft"` tagline.
- **Route & Data Verification Script (`npx tsx`):** Verified all 15 canonical routes (with and without trailing slashes) resolve via `parseRoute` and `getCanonicalPath`, 4 unknown paths resolve to `not-found`, `PROJECTS` (`4`), `SERVICES` (`5`), and `DETAILED_PROCESS_STAGES` (`5`) validate cleanly, and all `public/images/projects/*.webp` files exist on disk (`Failures: 0`).
- **Local Dev Server HTTP Check (`http://localhost:3000`):** Verified `/` and representative internal/fallback routes (`/about/`, `/work/`, `/work/tcm-praxis-weissenberger-lu/`, `/services/`, `/services/web-design/`, `/process/`, `/contact/`, `/unknown-check/`) return `HTTP 200`.
- **Not Yet Automated in Headless Browser:** Chromium and Playwright are not installed in this sandbox environment, so live computed font-weight checks, Hero-to-Work scroll choreography timing, and visual pixel inspection across `320px`–`1920px` viewports should be verified in a local browser/Playwright session during design review.
