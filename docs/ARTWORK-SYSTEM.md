# Agence 25 — Artwork System

Version: v1.9.5 — Hero Composition & Artwork Refinement
Status: accepted for development-preview publication
Date: 10 December 2026

## 1. Creative direction

The secondary artwork system translates the homepage Three.js sculpture into restrained two-dimensional SVG artwork. It uses small blue/cyan particles, fine orbital curves, rectangular interface geometry and precise technical linework. It must remain secondary to copy, real project imagery and interactive controls.

The homepage sculpture and continuous Hero-to-Work animation remain the signature artwork. Secondary artwork must not duplicate the sculpture, introduce additional WebGL renderers, large ribbons, heavy glow, stock imagery or fabricated client interfaces.

## 2. Retired ribbon system

`src/components/BlueRibbonBackdrop.tsx` is retired and deleted in v1.9. The repeated sweeping ribbon background is no longer approved for customer-facing sections. The organic ribbon geometry inside `HeroSculptureCanvas.tsx` is separate signature geometry and remains preserved.

## 2a. v1.9 artwork audit classification

- **Signature artwork:** `HeroSculptureCanvas` organic ribbon geometry, orbital particles, lights and static poster fallback; preserved without replacement.
- **Signature/functional interaction:** the four desktop hero portfolio preview cards and continuous Hero-to-Work shared-element animation; preserved and regression-tested.
- **Functional project imagery:** owner-supplied project screenshots in homepage Work, Work overview and case-study pages; preserved as primary visual evidence.
- **Functional illustration:** the five `ServiceIllustration` variants and the small stage illustrations inside homepage process cards; these explain the adjacent service or stage without claiming to be real client interfaces.
- **Process connection:** `ProcessConnector` and the dedicated process-page timeline; measured or structural visual aids for sequence.
- **Controlled decorative background:** `ParticleFieldBackdrop`; permitted only in dedicated negative space and hidden or reduced where it would interfere with reading.
- **Unnecessary decoration:** repeated `BlueRibbonBackdrop` sweeps; retired and deleted.
- **Functional iconography:** Lucide icons in navigation, service metadata, form and accordion controls; not treated as artwork replacements.

## 3. Particle-field component

Component: `src/components/artwork/ParticleFieldBackdrop.tsx`

Supported properties:

- `variant`: `horizontal`, `diagonal`, `cluster`, `orbital`
- `density`: controlled scalar clamped by the component
- `intensity`: visual opacity scalar, reduced in light mode
- `className`: responsive placement and sizing
- `animated`: enables optional grouped drift animation
- `seed`: deterministic generation seed

Particles are generated deterministically with a seeded local PRNG so positions remain stable across React renders. The component uses one lightweight SVG, not canvas or WebGL.

### Variants

1. **Horizontal flow** — wide editorial or transitional sections.
2. **Diagonal flow** — service introductions and angled visual compositions.
3. **Particle cluster** — concentrated artwork near headings or focal illustrations.
4. **Orbital field** — technical services, systems and process compositions.

### Theme behaviour

- Dark mode: blue/cyan particles with low opacity against the dark surface.
- Light mode: deeper blue particles with reduced intensity and no bright additive effect.
- Artwork is pointer-events-none, focusless and `aria-hidden`.

### Motion rules

Motion is a slow grouped SVG transform through `.particle-field-motion`. It never animates hundreds of independent DOM nodes. An IntersectionObserver pauses optional motion while the artwork is outside the viewport. `prefers-reduced-motion: reduce` disables the animation. Small mobile text sections hide optional decorative fields; service illustrations may retain their own small static particle details.

## 4. Service illustration family

Component: `src/components/artwork/ServiceIllustration.tsx`

One shared SVG architecture supports the five stable service IDs:

- `web-design` — responsive browser frame, page grid and smaller mobile layout.
- `online-booking` — calendar grid, selected appointment and confirmation state.
- `e-commerce` — catalogue, product selection, basket and checkout flow.
- `ai-automation` — input, processing node, branches, review checkpoint and outputs.
- `maintenance` — website status, health line, monitoring/protection symbol and maintenance cycle.

A separate `connected-services` overview composition is approved only for the Services introduction. Website design remains the central focal point; booking, e-commerce, AI automation and monitoring/protection elements connect to it through thin dashed technical lines, nodes and restrained particles. It reuses the same primitives and does not create a fictional sixth business service, a fake client interface or an additional outer wrapper panel around the artwork.

Sizes:

- `compact`: homepage cards and compact service rows; the shared coordinate space is cropped tighter so the drawing uses more card width without increasing card height.
- `standard`: Services overview cards.
- `hero`: individual service heroes and the connected-services overview composition.

All variants share stroke thickness, rectangular geometry, theme-aware blue/cyan colours, transparent backgrounds, abstract blocks and small particle details. They are not real client screenshots and do not invent metrics, providers, brands or results.

## 5. Responsive artwork rules

- **320–479px:** decorative section-level particle fields hidden; service illustration details may remain; never behind forms or body copy.
- **480–767px:** low-density artwork only in dedicated visual areas.
- **768–1023px:** restrained artwork away from primary reading areas.
- **1024–1279px:** moderate compositions; readability takes priority over forcing five columns.
- **1280–1439px:** full desktop process connector and moderate particle compositions.
- **1440–1919px:** wider fields with balanced negative space.
- **1920–2559px:** proportions maintained; geometry is not endlessly stretched.
- **2560px+:** decorative artwork may extend outside the shared grid; functional content remains inside the 1760px container.

Density is clamped and does not increase without limit as viewport width increases.

## 6. Process connector architecture

Component: `src/components/artwork/ProcessConnector.tsx`

The connector measures actual rendered card positions using React refs, `ResizeObserver`, window resize handling and font-load recalculation. It does not use fixed artwork coordinates.

- **1280px+ horizontal row:** five measured nodes align with card centres; short vertical ticks connect nodes to card tops. The line follows the approved stepped card offsets.
- **768–1279px wrapped layouts:** no single misleading horizontal connector is drawn. Cards retain clear numbered reading order.
- **Below 768px:** vertical sequence with a left-side hairline and one measured node per stage. The line starts at the first node and ends at the final node; card content is padded away from the timeline.

Decorative SVG is `aria-hidden`, and DOM order remains the source of meaning.

## 7. Placement guidelines

- Homepage hero: preserve existing WebGL sculpture and Hero-to-Work animation.
- Selected Work: real project screenshots dominate; no competing decoration.
- Homepage Services: service illustration family, optional restrained particle field.
- Homepage Process: measured connector plus low-density orbital field.
- About/home about teaser: content-led and personal; no decorative backgrounds behind introduction.
- FAQ/contact: no large decorative artwork.
- Work/case studies: real documented visuals dominate.
- Services overview: connected-services hero illustration at desktop, service illustration family below, plus confirmed project/pricing content.
- Service detail pages: matching service hero illustration.
- Process page: editorial numbered timeline with restrained orbital field.
- Contact/legal/404: little or no decorative artwork.

## 8. Performance and accessibility requirements

- One WebGL scene only: the existing homepage hero.
- Secondary artwork uses inline SVG/CSS.
- No external image requests or paid asset dependencies.
- No large raster/video backgrounds, expensive filters or excessive blur.
- Artwork must not create horizontal overflow or layout shifts.
- Decorative elements are excluded from keyboard focus and assistive reading order.
- Stage order is communicated by DOM order and visible numbers, not colour alone.
- Static artwork remains complete if optional motion is disabled.

## 9. v1.9 verification record

Authoritative local reports are stored in `test-results/v1.9/`:

- `final-acceptance-report.json` — responsive, route, theme, connector, motion and hero regression data.
- `build.log` — GitHub Pages production build output.
- `review-desktop.jpg`, `review-responsive.jpg`, `review-services.jpg`, `review-process-page.jpg` — visual review contact sheets.
- PNG captures for homepage, services, process and individual service heroes.

Current implementation status and exact executed results are recorded in `docs/IMPLEMENTATION-STATUS.md`. Any unchecked item must remain listed as a limitation rather than being described as passed.

## 10. v1.9.1 refinement record

v1.9.1 keeps the same code-generated SVG artwork strategy and adds three genuine illustration detail levels:

- `compact`: simplified service shape, minimal connectors and reduced particles for rows/cards/mobile.
- `standard`: complete service concept with intermediate states and technical guides for overview cards.
- `hero`: expanded composition, orbital/directional guides, additional state panels and restrained signal motion for service detail pages.

The five service narratives are responsive web frames; booking slot selection/confirmation; catalogue/product/basket/checkout; input/processing/human review/outputs; and monitoring/backup/update/protection. `maintenance` remains the internal service ID while `/services/website-care/` remains the public route.

Particle fields now use curved directional distribution, cluster density variation, smaller distant particles, mathematical edge fading and clearer negative space. An intensity of zero resolves to a fully invisible field. React Bits canvas effects were researched but rejected; no new renderer or dependency was added.

The mobile homepage process timeline is outside card surfaces in a measured left gutter. The line starts at the first node and ends at the final node. Tablet keeps wrapped rows connector-free, with the fifth card spanning the row.

Contact sheets and verification evidence are listed in `docs/V1.9.1-VISUAL-REVIEW.md`.

## 11. v1.9.5 refinement record

v1.9.5 keeps the same single-renderer artwork architecture and corrects composition rather than adding a parallel system:

- the desktop homepage sculpture scale is calculated from measured sculpture vertices across the permitted rotation range, the live canvas aspect ratio and the measured right-side visual target;
- the calculated scale remains stable during animation and is recalculated on resize/layout changes rather than every frame;
- transparent WebGL clear color, the existing theme aura and narrow edge-opacity falloff remove the visible rectangular canvas boundary without hiding the sculpture;
- the Services introduction replaces the obsolete booking/shop/screenshot collage with the connected-services overview composition while preserving the real TCM connected-services example further down the page;
- compact service illustrations crop the shared SVG coordinate space more tightly so homepage cards use more of their existing artwork area without increasing card height.

No additional WebGL renderer, raster artwork, runtime dependency or duplicate artwork component is introduced.

## 12. v1.11 motion and connector refinement record

v1.11 keeps the single SVG/CSS artwork system and adds restrained one-shot motion inside it — no new renderer, runtime dependency or animation framework:

- **Viewport-triggered, one-shot, static final state.** Signal dots travel existing connector geometry exactly once when artwork enters the viewport (~3.4–3.6s, fade in/out), triggered through `useViewportSignal` (IntersectionObserver → SMIL `beginElement`). Nothing loops; the static composition is what remains. Animations never start under `prefers-reduced-motion`, and SSR markup is deterministic because triggering is browser-only. Small service-card illustrations stay static.
- **Signal routes per artwork.** Web design: desktop frame into the mobile layout. Online booking: selected calendar date to the confirmation card. E-commerce: product through selection to checkout. AI automation: input through the workflow nodes to the outputs. Website care: monitoring line to the protection shield. Connected services: four staggered passes between the satellite services and the central website. Process: one signal through all five stage nodes.
- **Process connector geometry.** The connector distance above cards is responsive — 32–44px depending on measured width — replacing the fixed 18px offset. Nodes join through a Catmull-Rom spline converted to cubic beziers, so the line reads as one smooth path instead of rigid steps. The stepped desktop card progression is shallower (12/9/6/3/0). Mobile vertical timeline and wrapped tablet layout are unchanged.
- **Background guides subordinated.** The two diagonal dashed guides that crossed foreground compositions were removed; the orbital ellipse is enlarged so only peripheral segments show, at reduced opacity. Guides support the artwork; they never cross important functional elements.
- The previous infinite `service-signal-pulse` loops were removed: permanent animation loops are not part of this system.
