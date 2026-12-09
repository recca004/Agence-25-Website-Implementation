# Agence 25 — Changelog

All notable implementation milestones across the design-review prototype are recorded here.

---

## [v1.6] — 2026-12-08 — Global Design System Update

### Added
- Self-hosted variable font packages `@fontsource-variable/inter` and `@fontsource-variable/geist-mono`.
- Normative design system specification (`docs/DESIGN-SYSTEM.md`) and project changelog (`docs/CHANGELOG.md`).
- Font-load (`document.fonts?.ready`) and debounced `ResizeObserver` timeline recalculation in `HeroAndWorkSection.tsx` for accurate GSAP ScrollTrigger slot measurements.
- Swiss rectangular preview header bars (`PROJECT PREVIEW` / `CASE REFERENCE`) on `AboutPage.tsx` replacing decorative circular window controls.

### Changed
- **Typography:** Migrated display typography to `Inter Variable` (`800`, `-0.03em` tracking, `1.05` line-height), body typography to `Inter Variable` (`16px`, `400`, `1.55` line-height), and technical metadata labels (`.font-label`) to `Geist Mono Variable` (`12px`, `750`, `0.08em` tracking).
- **UI Geometry & Borders:** Enforced `0px` UI border radius (`--radius-ui: 0px`, `rounded-none`) across buttons, cards, form fields, dropdowns, accordions, modals, image frames, and panels across all 15 routes. Standardized on `1px` hairline structural dividers (`#D9E5EF`, `#CBE6FA`, `#1E2E4A`).
- **Surfaces:** Removed `shadow-*`, `backdrop-blur`, and decorative CSS gradient orbs (`ServicesPage.tsx`) from standard UI components while preserving the interactive Three.js hero sculpture, custom SVG service/process artworks, and restrained ribbon backdrops.
- **Accessibility:** Eliminated sub-`12px` functional text across cards and metadata rails.
- **Documentation:** Updated `DESIGN.md`, `PRD.md`, `Copy.md`, `IMAGE-INDEX.md`, and `IMPLEMENTATION-STATUS.md` to v1.6.

### Removed
- Removed unused `@fontsource/rethink-sans` and static `@fontsource/geist-mono` packages from `package.json`.

---

## [v1.5] — 2026-12-08 — Phase 2 Multi-Page Structure

### Added
- History API routing (`src/utils/navigation.ts`, `src/App.tsx`) supporting direct URL access, refresh, back/forward navigation, and per-route metadata for 15 canonical routes plus `NotFoundPage` (`/404`).
- New draft pages: Work overview (`/work/`), 4 Project detail pages (`/work/<slug>/`), 5 Individual service detail pages (`/services/<slug>/`), Process overview (`/process/`), and Contact (`/contact/`).
- Shared structured data modules: `src/data/projects.ts`, `src/data/services.ts`, `src/data/process.ts`, `src/data/faq.ts`.
- Separated documentation into `/docs/` so `public/` serves only runtime project assets.

---

## [v1.0 – v1.4] — 2026-12-08 — Phase 1 Core Pages & Visual References

### Added
- Initial React 19 + TypeScript + Vite + Three.js + GSAP ScrollTrigger build covering Homepage (`/`), About (`/about/`), and Services overview (`/services/`).
- Interactive Three.js hero sculpture (`HeroSculptureCanvas.tsx`) and continuous Hero-to-Selected Work ScrollTrigger transition (`HeroAndWorkSection.tsx`).
- Shared header (`SiteHeader.tsx`), footer (`SiteFooter.tsx`), accessible `Accordion.tsx`, and prototype `EnquiryForm.tsx` / `EnquiryModal.tsx`.
- Owner-supplied client screenshots in `public/images/projects/`.
