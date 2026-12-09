# Agence 25 — Implementation Status (Phase 4 · v1.8.1 Mobile Layout Refinement)

Date: 9 December 2026  
Stack: React 19, TypeScript, Vite, Tailwind CSS v4, `@fontsource-variable/inter`, `@fontsource-variable/geist-mono`, Three.js, GSAP ScrollTrigger  
Preview State: Static website preview (`"This is a website preview. Enquiries are not sent."`) across 17 public routes + accessible 404 fallback, with persistent dark/light global theming (`data-theme="dark"` default) and refined `< 1024px` mobile/tablet hero layouts (local preview only, unpushed pending visual approval).

---

## 1. Completed Pages & Routes (17 Public Routes + 404 Fallback)

| Page / Template | Route(s) | Status | Source File(s) |
|---|---|---|---|
| Homepage | `/` | v1.8.1 refined: removed compact mobile hero portfolio grid & unmounted empty desktop hero slots below `1024px`; mobile follows Headline → Copy → CTA → Sculpture → Stats → static Selected Work (`grid-cols-1 md:grid-cols-2`, zero duplicate project images); desktop `>= 1024px` hero & ScrollTrigger transition preserved | `src/pages/HomePage.tsx`, `src/components/home/HeroAndWorkSection.tsx`, `src/components/HeroSculptureCanvas.tsx` |
| About | `/about/` | Phase 4 optimised: removed old Section `05` (*A project that shows how I think*), subtle `/process/` link added in `04`, dynamic Contact numbering (`05` while testimonial section is hidden, `06` when active), full dual-theme tokens | `src/pages/AboutPage.tsx`, `src/components/ClientFeedbackSection.tsx` |
| Work overview | `/work/` | Global dual-theme tokens, unmodified real project screenshots (`container-wide`) | `src/pages/WorkPage.tsx` |
| Individual project pages (×4) | `/work/tcm-praxis-weissenberger-lu/`, `/work/samaritains-fribourg/`, `/work/lia-noble/`, `/work/ecrin-du-felin/` | Editorial case-study layout following active dark/light theme tokens | `src/pages/ProjectDetailPage.tsx` |
| Services overview | `/services/` | v1.8.1 refined: right-side visual stack (`Online booking`, `Online shop`, TCM screenshot + caption) and hero ribbon backdrop unmounted below `1024px`; compact mobile/tablet padding (`pt-10 pb-12 md:pt-12 md:pb-14`); wrapping `md` 5-service shortcut bar (`flex-wrap lg:flex-nowrap`); `>= 1024px` 2-col hero preserved unchanged | `src/pages/ServicesPage.tsx` |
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
- **Reactive WebGL & SVG Illustrations (`HeroSculptureCanvas.tsx`, `BlueRibbonBackdrop.tsx`, `ServicesSection.tsx`, `ProcessSection.tsx`):** Theme changes update lights, material opacities, blending (`AdditiveBlending` vs `NormalBlending`), SVG gradients (`React.useId()`), and strokes in place without recreating WebGL contexts or tearing down ScrollTrigger timelines.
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

This update supersedes earlier 1760px wide / 1600px standard layout rules. All page sections, header and footer share the border-box 1760px site container; existing wide/standard/agence classes are aliases. Legal text remains a centered 720px reading column inside the common grid. Gutters: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, 80px at 2560px. Standard section spacing: 64/80/96/112/128px at base/768/1024/1280/1440. Existing compact mobile hero exceptions remain.

Desktop uses a single full-bleed Three.js canvas behind the content grid, with a larger initial sculpture and a measured right-side rotation target. The existing shared project anchors are 22–24% of the right frame (previously 30–33%). Final Work grid sizes remain unchanged. Mobile artwork and static Selected Work behavior are preserved. The fixed right-side section index is removed. Header and footer Process links open /process/; active header states reflect page routes, not homepage scrolling. Intentional in-page CTAs and FAQ links remain.

Verification status: source changes committed for GitHub Pages preview; CI build and visual browser review are separate checks. No new responsive or animation test results are asserted here.
