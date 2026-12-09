# Agence 25 — Global Design System Specification

Version 1.6 · 8 December 2026  
Status: Normative design token and component styling reference for all 15 public routes and shared components.

---

## 1. Visual Direction

The Global Design System combines creative digital craft with structured Swiss editorial precision:

- **Expressive signature visuals** reserved for the interactive Three.js hero sculpture, Hero-to-Work ScrollTrigger transition, and bespoke SVG illustrations on Homepage (`ServicesSection`, `ProcessSection`) and page accents.
- **Sharp rectangular UI geometry (`0px`)** across all interface containers, interactive controls, form fields, dropdowns, accordions, modals, and image frames.
- **`1px` hairline structural grid** separating dark and light content blocks cleanly without heavy drop shadows, glass blur (`backdrop-blur`), or decorative CSS gradients.
- **Monospace metadata rails** (`Geist Mono Variable`) paired with tight, heavy geometric display headings (`Inter Variable`, weight `800`) and crisp `16px` readable body copy.

> The discarded tagline *"Swiss Digital Craft"* must never appear in UI copy, metadata, or artwork.

---

## 2. Typography Tokens

Fonts are self-hosted via `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` (no external CDN requests, no `Rethink Sans`).

| Role | Font Family | Size | Weight | Tracking | Line Height | CSS Selector / Token |
|---|---|---|---|---|---|---|
| Display (`h1`–`h4`) | `'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif` | `h1`: `clamp(2.25rem, 4.5vw, 4.75rem)` · `h2`: `clamp(1.9rem, 3.5vw, 3.5rem)` | `800` (`font-extrabold`) | `-0.03em` | `1.05` | `--font-display` |
| Body | `'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif` | `16px` (`--body-size`) | `400` | `0em` | `1.55` | `--font-body` |
| Metadata & Labels | `'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, monospace` | `12px` minimum | `750` | `0.08em` | `normal` | `.font-label`, `--font-label` |

### Font-Metric Stability Rule
All GSAP ScrollTrigger bounds measurements (`HeroAndWorkSection.tsx`) wait for `document.fonts?.ready` before measuring card slots and recalculate via a debounced `ResizeObserver` so variable font loading never leaves Hero-to-Work cards misaligned.

---

## 3. Color & Surface Tokens

| Token | Hex | Usage |
|---|---|---|
| `--color-brand` | `#0693E3` | Signature blue emphasis words, active links, primary buttons on dark |
| `--color-brand-bright` | `#25A4F0` | Accessible focus outlines (`:focus-visible`) and bright accents |
| `--color-brand-deep` | `#006DAA` | High-contrast primary CTAs on light surfaces & skip link |
| `--color-dark` | `#050B17` | Primary dark canvas (Hero, Work, Footer, dark headers) |
| `--color-dark-surface` | `#0A1428` | Flat dark card & FAQ container surface (`#0B1526` for founder panel) |
| `--color-border-dark` | `#1E2E4A` | `1px` hairline structural borders on dark backgrounds |
| `--color-light` | `#FAFAF8` | Warm off-white primary light canvas |
| `--color-white` | `#FFFFFF` | Flat light card and form panel surface |
| `--color-pale` | `#E8F5FD` | Flat callout panels, step cards, placeholder photo frames, contact outer surface |
| `--color-border-light` | `#D9E5EF` | `1px` hairline borders on light surfaces (`#CBE6FA` on pale-blue cards) |
| `--color-ink` | `#0B1220` | Primary body & heading ink on light surfaces |
| `--color-muted-light` | `#334155` | Secondary copy on light surfaces |
| `--color-muted-dark` | `#D1D5DB` | Secondary copy on dark surfaces |

---

## 4. Geometry, Borders & Surfaces

- **Border Radius (`0px` Everywhere in UI):** `--radius-ui`, `--radius-card`, `--radius-control`, and `--radius-pill` all evaluate to `0px`. Pill buttons, rounded cards, rounded badges, and browser traffic-light circles are replaced with `0px` rectangular controls and Swiss metadata bars (`PROJECT PREVIEW` / `CASE REFERENCE`).
- **Hairline Borders:** Standard containers use `1px solid` hairline dividers (`#D9E5EF`, `#CBE6FA`, or `#1E2E4A`).
- **Flat Surfaces:** No `shadow-*`, `backdrop-blur`, or `bg-gradient-*` classes on standard UI cards, buttons, modals, headers, or forms.
- **Preserved Artwork Exception:** Do not flatten or box-out organic artwork where creative motion or bespoke illustration is the subject:
  - Interactive WebGL Three.js hero sculpture (`HeroSculptureCanvas.tsx`)
  - Custom service card SVG artworks (`ServicesSection.tsx`)
  - Rising curved connector & five step SVG illustrations (`ProcessSection.tsx`)
  - Subtle background vector ribbons (`BlueRibbonBackdrop.tsx`)
- **Touch Targets & Minimum Text:** Interactive buttons/links maintain `>= 44px` hit heights on primary CTAs (minimum `24px` everywhere) and functional text never drops below `12px`.

---

## 5. Motion & Accessibility Rules

- Reduced motion (`@media (prefers-reduced-motion: reduce)`) collapses transition/animation durations, disables GSAP ScrollTrigger pinning on `HeroAndWorkSection`, pauses idle Three.js animation, and exposes static readable layouts immediately.
- Focus rings (`2px solid #25A4F0`, `outline-offset: 2px`) remain visible for keyboard navigation across all buttons, links, accordions, drawers, and form controls.
- Forms run in strict client-side validation & design-review preview mode until a backend submission endpoint and privacy notice are approved.
