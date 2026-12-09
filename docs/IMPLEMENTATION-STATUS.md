# Agence 25 — Implementation Status (Phase 3 · v1.7 Full-Width Layout, Visual Cleanup & Legal Pages)

Date: 9 December 2026  
Stack: React 19, TypeScript, Vite, Tailwind CSS v4, `@fontsource-variable/inter`, `@fontsource-variable/geist-mono`, Three.js, GSAP ScrollTrigger  
Preview State: Static website preview (`"This is a website preview. Enquiries are not sent."`) across 17 public routes + accessible 404 fallback.

---

## 1. Completed Pages & Routes (17 Public Routes + 404 Fallback)

| Page / Template | Route(s) | Status | Source File(s) |
|---|---|---|---|
| Homepage | `/` | Phase 3 refined full-width hero (`container-wide`, balanced H1, enlarged Three.js sculpture zone, unified ScrollTrigger) + `.container-standard` sections | `src/pages/HomePage.tsx`, `src/components/home/*`, `src/components/HeroSculptureCanvas.tsx` |
| About | `/about/` | Phase 3 simplified text-led hero & editorial layout; real screenshots only; hidden testimonial slot (`ClientFeedbackSection`) until quote approval | `src/pages/AboutPage.tsx`, `src/components/ClientFeedbackSection.tsx` |
| Work overview | `/work/` | Full-width editorial project grid with real screenshots (`container-wide`) | `src/pages/WorkPage.tsx` |
| Individual project pages (×4) | `/work/tcm-praxis-weissenberger-lu/`, `/work/samaritains-fribourg/`, `/work/lia-noble/`, `/work/ecrin-du-felin/` | Clean editorial case-study layout without internal development notes | `src/pages/ProjectDetailPage.tsx` |
| Services overview | `/services/` | Sequential `01–05` service cards/rows with clean UI and FAQ accordion (`container-standard`) | `src/pages/ServicesPage.tsx` |
| Individual service pages (×5) | `/services/web-design/`, `/services/online-booking/`, `/services/e-commerce/`, `/services/ai-automation/`, `/services/website-care/` | Consistent `01–05` sequential service detail pages linking cleanly to `/contact/` | `src/pages/ServiceDetailPage.tsx` |
| Process | `/process/` | Clean five-stage `.numbered-row` delivery guide (`container-standard`) | `src/pages/ProcessPage.tsx` |
| Contact | `/contact/` | Shared `EnquiryForm` with clear preview disclaimer (`"This is a website preview. Enquiries are not sent."`) | `src/pages/ContactPage.tsx` |
| Privacy policy | `/privacy-policy/` | Dedicated `.container-reading` (`720px`) Swiss FADP privacy policy with TOC, factual preview audit, GDPR note, and `noindex, nofollow` | `src/pages/PrivacyPolicyPage.tsx` |
| Legal notice | `/legal-notice/` | Dedicated `.container-reading` (`720px`) imprint/legal notice with structured hairline operator rows, unconfirmed legal placeholders, and `noindex, nofollow` | `src/pages/LegalNoticePage.tsx` |
| 404 Not Found | Any unknown path | Accessible 404 fallback (`dist/404.html` on GitHub Pages) | `src/pages/NotFoundPage.tsx` |

---

## 2. Shared Components, Routing & Layout System

- **Full-Width Breakpoint Container System (`src/index.css`):** `.container-wide` (`1760px`), `.container-standard` (`1600px`), `.container-reading` (`720px`), responsive `--gutter` (`20px` / `32px` / `40px` / `64px`), and `--section-space` (`64px` / `80px` / `96px` / `128px`), plus reusable layout patterns (`.section`, `.split-head`, `.hairline-grid`, `.numbered-row`, `.hero-grid`).
- **Base-Aware History API Routing (`src/utils/sitePath.ts`, `src/utils/navigation.ts`, `src/App.tsx`):** `getSiteBase()`, `stripSiteBase()`, and idempotent `sitePath()` handle both `'/'` and `'/Agence-25-Website-Implementation/'`, supporting 17 routes + `404`, back/forward navigation, per-route `<title>` / `<meta name="description">`, and runtime `noindex, nofollow` meta management on `/privacy-policy/` and `/legal-notice/`.
- **Global Chrome (`SiteHeader.tsx`, `SiteFooter.tsx`):** Clean customer-facing language indicator (`English (EN)`), `sitePath`-wrapped routes, and real footer navigation links to `/privacy-policy/` and `/legal-notice/` (legal modals removed).
- **Consistent Sequential Service Numbering (`src/data/services.ts`):** `01` Web Design, `02` Online Booking, `03` E-commerce, `04` AI Automation, `05` Website Care while keeping all internal IDs (`online-booking`, `e-commerce`, etc.) and `HOME_SERVICES_ORDER` unchanged.
- **GitHub Pages Build & Preview (`package.json`, `scripts/prepare-pages-preview.mjs`, `.github/workflows/preview-pages.yml`):** Generates all 17 static HTML entry files + `dist/404.html` + `.nojekyll`, injects preview `noindex, nofollow`, verifies all bundled images, and excludes internal docs.

---

## 3. Pending Owner Content & Pre-Launch Confirmations

1. **Legal & Business Verification (`docs/LEGAL-REVIEW.md`):** Confirmed legal entity/form, registered Zürich street address, verified direct email/phone, commercial register/UID/VAT status, final hosting DPA, live form backend + retention period, and GDPR scope before removing `noindex, nofollow`.
2. **Visual & Editorial Content:** Genuine portrait photograph of Mario, approved client testimonial for `ClientFeedbackSection`, dedicated case-study details for `Lia Noble`, `Écrin du félin`, and `Samaritains Fribourg`, e-commerce/automation/care screenshots, optional DE/FR translations, and guide pricing/timeline approvals.

---

## 4. Verification & Test Results (9 December 2026)

- **`tsc --noEmit` (`lint_applet`):** Passed with exit code `0` (0 errors).
- **Standard Build (`compile_applet` & `npm run build`):** Passed with exit code `0`; bundled self-hosted `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` `.woff2` files cleanly.
- **GitHub Pages Subpath Build (`npm run build:gh-pages`):** Passed with exit code `0`; verified `dist/` contains root `index.html`, 16 sub-route `index.html` files (all 17 routes), `404.html`, `.nojekyll`, `4` project `.webp` assets, rewritten `/Agence-25-Website-Implementation/assets/*` references, `<meta name="robots" content="noindex, nofollow" />`, and zero `/docs/` leakage.
- **Static & Copy Audits (`grep` across `src/` & `index.html`):** Zero `rounded-(sm|md|lg|xl|2xl|3xl|full)`, zero `shadow-`, zero `Rethink`, zero external Google Font CDN links, zero internal placeholder/draft/pending wording in UI TSX files, and zero hardcoded root `href="/` or `src="/` links bypassing `sitePath`.
- **Route, Data & Contrast Check (`npx tsx`):** Verified `17` canonical routes + `not-found` fallback (`Failures: 0`), `01,02,03,04,05` service ordering, `4/4` `public/images/projects/*.webp` files on disk, and WCAG 2.1 contrast calculation (`17.92:1` ink on light, `19.69:1` white on dark, `10.06:1` `#56C4FF` on dark, `5.33:1` `#006DAA` on `#FAFAF8`, `4.55:1` `#64748B` on `#FAFAF8`, `5.57:1` white on `#006DAA`, and `3.34:1` white on `#0693E3` resting button logged in `docs/LEGAL-REVIEW.md`).
- **Dev Server HTTP Verification (`http://localhost:3000`):** Verified `GET` requests across `/`, `/about/`, `/work/`, `/services/`, `/process/`, `/contact/`, `/privacy-policy/`, `/legal-notice/` all return `HTTP 200`.
- **Environment Constraints (Not Executed in Sandbox):** Headless browser rendering/screenshots (`320px`–`1920px`) could not be run because Chromium/Playwright binaries are not installed in this sandbox. Git commit/push and GitHub Actions deployment could not run because this sandbox workspace has no `.git` repository or GitHub credentials.
