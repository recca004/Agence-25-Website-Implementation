# Agence 25 — Global Design System Specification

Version 1.9.5 · 10 December 2026
Status: Normative layout, typography, global dual-theme (`data-theme="dark"` / `data-theme="light"`), and component token reference across all 17 public routes and 404 fallback.

---

## 1. Visual Direction

The Global Design System combines creative digital craft with structured Swiss editorial precision:

- **Expressive signature visuals** reserved for the interactive Three.js hero sculpture (`HeroSculptureCanvas.tsx`, dynamically adapted for dark and light themes), Hero-to-Work ScrollTrigger transition, bespoke SVG illustrations on Homepage (`ServicesSection`, `ProcessSection`), and restrained particle-field/page accents. `BlueRibbonBackdrop` is retired and must not be treated as active page artwork.
- **Global dark & light theme system:** First-time visitors default to `data-theme="dark"` unless overridden in `localStorage` (`agence25-theme`), toggleable globally from the header Sun/Moon control (`44×44px`, `0px` radius). Every route, section, card, modal, form, accordion, footer, and SVG obeys the active theme rather than flipping between decorative dark/light page bands.
- **Full-width responsive container hierarchy** (`1760px` shared site grid, `720px` inner legal reading width) paired with generous outer gutters (`20px` to `80px`).
- **Mobile & Tablet Visual Discipline (`< 1024px`, v1.8.1):** Desktop-only hero preview compositions (floating project previews on Homepage and the right-side booking/shop/screenshot stack on Services) are excluded from the DOM rather than hidden with opacity alone, ensuring zero reserved layout space, zero duplicate portfolio imagery, zero unintended focus targets, and zero unnecessary GSAP ScrollTrigger listeners below `1024px`.
- **Sharp rectangular UI geometry (`0px`)** across all interface containers, interactive controls, form fields, dropdowns, accordions, modals, and image frames.
- **`1px` hairline structural grid** separating content blocks cleanly without heavy drop shadows, glass blur (`backdrop-blur`), or decorative CSS gradients.
- **Monospace metadata rails** (`Geist Mono Variable`) paired with tight, heavy geometric display headings (`Inter Variable`, weight `800`) and crisp `16px` readable body copy.

> The discarded tagline *"Swiss Digital Craft"* must never appear in UI copy, metadata, or artwork.

---

## 2. Layout Container & Spacing Tokens (`src/index.css`)

| Class / Token | Value | Usage |
|---|---|---|
| `.container-wide` / `--container-wide` | `1760px` (`max-width: var(--container-wide)`, `box-sizing: border-box`) | Homepage Hero & Work showcase, Work overview project grid |
| `.container-standard` / `--container-standard` | `1760px` (alias of shared site width) | Global header, footer (`md:grid-cols-2 lg:grid-cols-12`), Services, Process, About, Contact, Detail templates |
| `.container-reading` / `--container-reading` | `720px` | Legal pages (`/privacy-policy/`, `/legal-notice/`) |
| `--gutter` | `20px` (base), `24px` (`480px+`), `32px` (`768px+`), `40px` (`1024px+`), `48px` (`1280px+`), `64px` (`1440px+`), `80px` (`2560px+`) | Horizontal page gutter across all containers |
| Reusable Grid Classes | `.split-head`, `.hairline-grid`, `.numbered-row`, `.hero-grid` | Consistent desktop alignment across pages |

### Actual responsive vertical spacing (`src/index.css`, v1.9.1 current)

The reusable spacing categories below are the active vertical rhythm. Values are padding per side at each breakpoint range.

| Token / utility | `<768px` | `768–1023px` | `1024–1279px` | `1280–1439px` | `1440px+` | Intended use |
|---|---:|---:|---:|---:|---:|---|
| `--space-showcase` / `.section-showcase` | 64px | 88px | 104px | 112px | 128px | major heroes and showcase/artwork sections |
| `--space-standard` / `.section-standard` and default `.section` | 56px | 72px | 88px | 96px | 96px | normal content sections |
| `--space-compact` / `.section-compact` | 40px | 48px | 56px | 64px | 64px | short information sections |
| `--space-cta` / `.section-cta` | 48px | 56px | 64px | 72px | 80px | closing calls to action |
| `--space-strip` / `.section-strip` | 24px | 28px | 32px | 36px | 40px | compact strips/reserved |

`--section-space`, `.container-agence`, `.section-header`, and `.editorial-grid` were removed in v1.9.2 after repository-wide usage checks found no active implementation references. Historical mentions remain only in older changelog/documentation entries.


---

## 3. Typography Tokens

Fonts are self-hosted via `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` (no external CDN requests, no `Rethink Sans`).

| Role | Font Family | Size | Weight | Tracking | Line Height | CSS Selector / Token |
|---|---|---|---|---|---|---|
| Display (`h1`–`h4`) | `'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif` | `h1`: `clamp(2.25rem, 4.4vw, 4.75rem)` · `h2`: `clamp(1.9rem, 3.4vw, 3.5rem)` | `800` (`font-extrabold`) | `-0.03em` | `1.05` | `--font-display` |
| Body | `'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif` | `16px` (`--body-size`) | `400` | `0em` | `1.55` | `--font-body` |
| Metadata & Labels | `'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, monospace` | `12px` minimum | `750` | `0.08em` | `normal` | `.font-label`, `--font-label` |

### Approved component-level typography exceptions

The core type ramp remains display/headline/title/body/action/label. Three narrow component sizes are approved for fit and are documented in root `DESIGN.md`: accordion questions at `1.0625rem` (17px), header/footer wordmarks at `1.45rem`/`1.6rem`, and desktop navigation links at `0.95rem`. These are not general-purpose body sizes.

### Font-Metric & ScrollTrigger Stability Rule
All GSAP ScrollTrigger bounds measurements (`HeroAndWorkSection.tsx`) wait for `document.fonts?.ready`, measure unrotated `heroSlotRefs` anchor bounds, listen to image `onLoad` callbacks, and recalculate cleanly via a debounced `ResizeObserver` and `orientationchange` handler. Theme changes never re-create the WebGLRenderer or tear down ScrollTrigger measurements.

---

## 4. Semantic Theme & Brand Tokens (`src/index.css`)

A synchronous inline script in `index.html` reads `localStorage.getItem('agence25-theme')` (default `'dark'`) inside `try/catch` prior to first paint and sets `data-theme` plus `color-scheme` on `<html>`, preventing FOUC.

| Semantic Token | Dark (`[data-theme="dark"]`, default) | Light (`[data-theme="light"]`) | Usage |
|---|---|---|---|
| `--color-brand` | `#0693E3` | `#0693E3` | Signature brand mark (`25`), accent bars, decorative highlights |
| `--theme-background` | `#050B17` | `#FAFAF8` | Global page and section canvas |
| `--theme-surface` | `#0A1428` | `#FFFFFF` | Cards, panels, accordions, header dropdowns, modal surfaces |
| `--theme-surface-alt` | `#0B1526` | `#E8F5FD` | Callouts, icon tiles, e-commerce tile, legal notice preview banners |
| `--theme-text` | `#FFFFFF` | `#0B1220` | Primary headings and body ink (`>= 16.8:1` on all theme surfaces) |
| `--theme-text-secondary` | `#D1D5DB` | `#334155` | Body copy, descriptions, accordion copy (`>= 9.3:1`) |
| `--theme-text-muted` | `#9CA3AF` | `#64748B` | Secondary labels, captions, form optional hints (`>= 4.55:1` on primary surfaces; use `--theme-text-secondary` over `--theme-surface-alt` in light mode) |
| `--theme-accent` | `#25A4F0` | `#0693E3` | Large `800`-weight display span highlights (`h1`/`h2`) |
| `--theme-accent-text` | `#56C4FF` | `#006DAA` | Small links, metadata numbers, breadcrumbs (`>= 5.02:1` light, `>= 9.39:1` dark) |
| `--theme-border` | `#1E2E4A` | `#D9E5EF` | `1px` hairline dividers and structural card/input borders |
| `--theme-border-strong` | `#2C436B` | `#CBE6FA` | Subtle highlight hairline borders on active badges/callout panels |
| `--theme-button-background` | `#006DAA` | `#006DAA` | Primary CTA background with `#FFFFFF` text (`5.57:1` WCAG AA) |
| `--theme-button-hover` | `#00588A` | `#00588A` | Primary CTA hover background (`7.60:1` WCAG AAA with `#FFFFFF`) |
| `--theme-input-background` | `#050B17` | `#FFFFFF` | Form input and select fill |
| `--theme-input-border` | `#1E2E4A` | `#D9E5EF` | Form input border |
| `--theme-focus` | `#56C4FF` | `#006DAA` | Accessible `:focus-visible` `2px` outline (`outline-offset: 2px`) |
| `--theme-error-bg` / `-border` / `-text` | `rgba(127,29,29,0.35)` / `#F87171` / `#FECACA` | `#FEF2F2` / `#FCA5A5` / `#991B1B` | High-contrast form validation errors |

---

## 5. Geometry, Borders, Motion & Accessibility Rules

- **Border Radius (`0px` Everywhere in UI):** `--radius-ui`, `--radius-card`, `--radius-control`, and `--radius-pill` all evaluate to `0px`.
- **Hairline Borders:** Standard containers use `1px solid` hairline dividers (`var(--theme-border)`, `var(--theme-border-strong)`).
- **Flat Surfaces:** No `shadow-*`, `backdrop-blur`, or decorative `bg-gradient-*` classes on standard UI controls.
- **Preserved Artwork Exception:** Three.js WebGL sculpture (`HeroSculptureCanvas.tsx`), custom SVG service/process illustrations, measured process connectors and particle fields—all dynamically theme-aware. Repeated `BlueRibbonBackdrop` ribbons are retired; organic curves remain only inside the hero sculpture and purposeful functional artwork.
- **Header Controls:** Desktop/mobile Sun/Moon switcher (`Switch to light mode` / `Switch to dark mode`) sized at `44×44px` (`0px` radius), alongside the language selector and `#006DAA` primary CTA.
- **Motion & Accessibility:** Reduced motion (`@media (prefers-reduced-motion: reduce)`) disables ScrollTrigger pinning, disables theme color transition duration (`0.001ms`), and idles WebGL motion. Forms run in client-side preview mode displaying `"This is a website preview. Enquiries are not sent."`

## Shared site grid and hero refinement — 9 December 2026

This update supersedes earlier 1760px wide / 1600px standard layout rules. All page sections, header and footer share the border-box 1760px site container; existing wide/standard/agence classes are aliases. Legal text remains a centered 720px reading column inside the common grid. Gutters: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, 80px at 2560px. The universal 64/80/96/112/128px section rhythm in the original update is superseded by the v1.9.1 spacing categories recorded above. Existing compact mobile hero exceptions remain.

Desktop uses a single full-bleed Three.js canvas behind the content grid, with a rotation-range-fitted sculpture and a measured right-side rotation target. The existing shared project anchors are approximately 25.7–28% of the right frame in the current 6/6 hero composition. Final Work grid sizes remain unchanged. Mobile artwork and static Selected Work behavior are preserved. The fixed right-side section index is removed. Header and footer Process links open /process/; active header states reflect page routes, not homepage scrolling. Intentional in-page CTAs and FAQ links remain.

Verification status: source changes committed for GitHub Pages preview; CI build and visual browser review are separate checks. No new responsive or animation test results are asserted here.

## v1.9.5 hero and artwork refinements

`--header-height` is the single 72px fixed-header measurement used by the header, routed page offsets, mobile drawer and homepage hero. The desktop homepage hero fits the initial viewport (`100dvh` with a `100vh` fallback) while preserving natural height on mobile, zoom and constrained accessibility scenarios. Desktop hero copy/visual columns use the approved 6/6 exception; the H1 retains Inter Variable 800, `-0.03em` tracking and `1.05` line-height, but no artificial `14ch` maximum.

The sculpture scale is derived from measured geometry across the permitted rotation range plus live canvas dimensions, and remains stable between resize/layout recalculation. Acceptance and visual audits measure projected renderer bounds, not only the DOM canvas rectangle. The Services overview uses the connected-services illustration variant as an overview composition only; it is not a sixth service.

## v1.9 Artwork additions

Secondary artwork uses `ParticleFieldBackdrop`, `ServiceIllustration` and `ProcessConnector` from `src/components/artwork/`. Artwork follows existing brand blues, 1px technical linework, 0px rectangular interface geometry, responsive gutters and the shared 1760px content container. Decorative SVG is aria-hidden, non-focusable, deterministic, lightweight and disabled or simplified where it would interfere with reading, small screens or reduced motion. The retired BlueRibbonBackdrop must not be reintroduced. Full rules: `docs/ARTWORK-SYSTEM.md`.

## v1.9.1 spacing and interaction additions

Vertical section spacing now uses reusable categories rather than one global size:

| Utility | Mobile | Desktop | Use |
|---|---:|---:|---|
| `section-showcase` | 64px | 88px at 768px, 104px at 1024px, 112px at 1280px, 128px at 1440px | major heroes/showcase artwork |
| `section-standard` | 56px | 72px at 768px, 88px at 1024px, 96px at 1280px/1440px | normal content |
| `section-compact` | 40px | 48px at 768px, 56px at 1024px, 64px at 1280px/1440px | short information sections |
| `section-cta` | 48px | 56px at 768px, 64px at 1024px, 72px at 1280px, 80px at 1440px | closing calls to action |
| `section-strip` | 24px | 28px at 768px, 32px at 1024px, 36px at 1280px, 40px at 1440px | compact strips/reserved |

`.section` defaults to `section-standard`. Horizontal gutters and the shared 1760px container are unchanged.

Standalone footer, guide, table-of-contents, primary navigation and orbital service links should use 44px minimum mobile/tablet hit targets where practical; compact 36px targets may be used at desktop widths. Inline sentence links remain text links. Browser selection uses the brand blue and form carets use the theme accent. Service illustration signal motion must remain restrained and disabled under reduced motion.
