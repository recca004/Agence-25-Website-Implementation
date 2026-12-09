# Agence 25 — Global Design System Specification

Version 1.7 · 9 December 2026  
Status: Normative layout, typography, color, and component token reference across all 17 public routes and 404 fallback.

---

## 1. Visual Direction

The Global Design System combines creative digital craft with structured Swiss editorial precision:

- **Expressive signature visuals** reserved for the interactive Three.js hero sculpture, Hero-to-Work ScrollTrigger transition, and bespoke SVG illustrations on Homepage (`ServicesSection`, `ProcessSection`) and page accents.
- **Full-width responsive container hierarchy** (`1760px` wide showcase, `1600px` standard sections, `720px` legal reading width) paired with generous outer gutters (`20px` to `64px`).
- **Sharp rectangular UI geometry (`0px`)** across all interface containers, interactive controls, form fields, dropdowns, accordions, modals, and image frames.
- **`1px` hairline structural grid** separating dark and light content blocks cleanly without heavy drop shadows, glass blur (`backdrop-blur`), or decorative CSS gradients.
- **Monospace metadata rails** (`Geist Mono Variable`) paired with tight, heavy geometric display headings (`Inter Variable`, weight `800`) and crisp `16px` readable body copy.

> The discarded tagline *"Swiss Digital Craft"* must never appear in UI copy, metadata, or artwork.

---

## 2. Layout Container & Spacing Tokens (`src/index.css`)

| Class / Token | Value | Usage |
|---|---|---|
| `.container-wide` / `--container-wide` | `1760px` (`max-width: calc(var(--container-wide) + 2 * var(--gutter))`, `border-box`) | Homepage Hero & Work showcase, Work overview project grid |
| `.container-standard` / `--container-standard` | `1600px` | Global header, footer, Services, Process, About, Contact, Detail templates |
| `.container-reading` / `--container-reading` | `720px` | Legal pages (`/privacy-policy/`, `/legal-notice/`) |
| `--gutter` | `20px` (`0–767px`), `32px` (`768px+`), `40px` (`1024px+`), `64px` (`1440px+`) | Horizontal page gutter across all containers |
| `--section-space` / `.section` | `64px` (`0–767px`), `80px` (`768px+`), `96px` (`1024px+`), `128px` (`1440px+`) | Vertical section rhythm (`padding-block`) |
| Reusable Grid Classes | `.split-head`, `.editorial-grid`, `.hairline-grid`, `.numbered-row`, `.hero-grid` | Consistent desktop alignment across pages |

---

## 3. Typography Tokens

Fonts are self-hosted via `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` (no external CDN requests, no `Rethink Sans`).

| Role | Font Family | Size | Weight | Tracking | Line Height | CSS Selector / Token |
|---|---|---|---|---|---|---|
| Display (`h1`–`h4`) | `'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif` | `h1`: `clamp(2.25rem, 4.5vw, 4.75rem)` · `h2`: `clamp(1.9rem, 3.5vw, 3.5rem)` | `800` (`font-extrabold`) | `-0.03em` | `1.05` | `--font-display` |
| Body | `'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif` | `16px` (`--body-size`) | `400` | `0em` | `1.55` | `--font-body` |
| Metadata & Labels | `'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, monospace` | `12px` minimum | `750` | `0.08em` | `normal` | `.font-label`, `--font-label` |

### Font-Metric & ScrollTrigger Stability Rule
All GSAP ScrollTrigger bounds measurements (`HeroAndWorkSection.tsx`) wait for `document.fonts?.ready`, measure unrotated `heroSlotRefs` anchor bounds, listen to image `onLoad` callbacks, and recalculate cleanly via a debounced `ResizeObserver` and `orientationchange` handler.

---

## 4. Color & Surface Tokens

| Token | Hex | Usage |
|---|---|---|
| `--color-brand` | `#0693E3` | Signature blue emphasis words, active links, primary buttons |
| `--color-brand-bright` | `#25A4F0` | Accessible focus outlines (`:focus-visible`) and bright display accents |
| `--color-brand-deep` | `#006DAA` | High-contrast text/hover blue on light surfaces (`>= 5.0:1`) |
| `--color-dark` | `#050B17` | Primary dark canvas (Hero, Work, Footer, dark headers) |
| `--color-dark-surface` | `#0A1428` | Flat dark card & FAQ container surface (`#0B1526` for founder panel) |
| `--color-border-dark` | `#1E2E4A` | `1px` hairline structural borders on dark backgrounds |
| `--color-light` | `#FAFAF8` | Warm off-white primary light canvas |
| `--color-white` | `#FFFFFF` | Flat light card and form panel surface |
| `--color-pale` | `#E8F5FD` | Flat callout panels, step cards, contact outer surface |
| `--color-border-light` | `#D9E5EF` | `1px` hairline borders on light surfaces (`#CBE6FA` on pale-blue cards) |
| `--color-ink` | `#0B1220` | Primary body & heading ink on light surfaces |
| `--color-muted-light` | `#334155` | Secondary copy on light surfaces |
| `--color-muted-dark` | `#D1D5DB` | Secondary copy on dark surfaces (`#56C4FF` for bright dark-surface metadata) |

---

## 5. Geometry, Borders, Motion & Accessibility Rules

- **Border Radius (`0px` Everywhere in UI):** `--radius-ui`, `--radius-card`, `--radius-control`, and `--radius-pill` all evaluate to `0px`.
- **Hairline Borders:** Standard containers use `1px solid` hairline dividers (`#D9E5EF`, `#CBE6FA`, or `#1E2E4A`).
- **Flat Surfaces:** No `shadow-*`, `backdrop-blur`, or `bg-gradient-*` classes on standard UI controls.
- **Preserved Artwork Exception:** Three.js WebGL sculpture (`HeroSculptureCanvas.tsx`), custom SVG card illustrations (`ServicesSection.tsx`), five-step curve (`ProcessSection.tsx`), and background ribbons (`BlueRibbonBackdrop.tsx`).
- **Motion & Accessibility:** Reduced motion (`@media (prefers-reduced-motion: reduce)`) disables ScrollTrigger pinning and idles WebGL motion. Focus rings (`2px solid #25A4F0`, `outline-offset: 2px`) remain visible everywhere. Forms run in client-side preview mode displaying `"This is a website preview. Enquiries are not sent."`
