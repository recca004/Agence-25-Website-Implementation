# Agence 25 — Changelog

All notable implementation milestones across the Agence 25 website build are recorded here.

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
