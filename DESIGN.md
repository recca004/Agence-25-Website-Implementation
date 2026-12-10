---
name: Agence 25
description: Engineered editorial design system for a creative technical agency serving Swiss SMEs.
colors:
  signal-blue: "#0693E3"
  signal-blue-bright: "#25A4F0"
  signal-blue-deep: "#006DAA"
  signal-depth: "#00588A"
  circuit-cyan: "#56C4FF"
  circuit-night: "#050B17"
  circuit-navy: "#0A1428"
  circuit-navy-alt: "#0B1526"
  circuit-hairline: "#1E2E4A"
  circuit-hairline-strong: "#2C436B"
  pure-white: "#FFFFFF"
  ink-silver: "#D1D5DB"
  ink-muted: "#9CA3AF"
  paper-warm: "#FAFAF8"
  paper-blue: "#E8F5FD"
  ink-night: "#0B1220"
  ink-slate: "#334155"
  ink-slate-muted: "#64748B"
  paper-hairline: "#D9E5EF"
  paper-hairline-strong: "#CBE6FA"
  error-bg-dark: "rgba(127, 29, 29, 0.35)"
  error-border-dark: "#F87171"
  error-text-dark: "#FECACA"
  error-bg-light: "#FEF2F2"
  error-border-light: "#FCA5A5"
  error-text-light: "#991B1B"
typography:
  display:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  action:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  label:
    fontFamily: "'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 750
    lineHeight: 1.35
    letterSpacing: "0.08em"
  accordion-question:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  wordmark-header:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  wordmark-footer:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  navigation-link:
    fontFamily: "'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "0em"
rounded:
  ui: "0px"
  card: "0px"
  control: "0px"
  pill: "0px"
spacing:
  container-site: "1760px"
  container-reading: "720px"
  gutter-min: "20px"
  gutter-max: "80px"
  grid-gap: "clamp(16px, 2vw, 32px)"
  section-showcase: "64px"
  section-standard: "56px"
  section-compact: "40px"
  section-cta: "48px"
  section-strip: "24px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue-deep}"
    textColor: "{colors.pure-white}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "12px 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.signal-depth}"
    textColor: "{colors.pure-white}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "12px 28px"
    height: "48px"
  button-secondary:
    backgroundColor: "var(--theme-surface)"
    textColor: "var(--theme-text)"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "48px"
  input-text:
    backgroundColor: "var(--theme-input-background)"
    textColor: "var(--theme-input-text)"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
    height: "46px"
  card-surface:
    backgroundColor: "var(--theme-surface)"
    textColor: "var(--theme-text)"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    padding: "24px"
  navigation-link:
    backgroundColor: "transparent"
    textColor: "var(--theme-text-secondary)"
    typography: "{typography.action}"
    rounded: "{rounded.ui}"
    padding: "12px 0"
---

# Design System: Agence 25

## Overview

**Creative North Star: "The Technical Editorial"**

Agence 25 looks like an engineered editorial system for digital work: precise grids, heavy compressed typography, monospace metadata, hairline structure, and a disciplined blue signal palette. The site earns attention through craft and exactness rather than decorative noise. It is a creative technical agency, not a generic SaaS template, an architecture studio, or a rounded consumer-product interface.

The homepage carries the system's one large spectacle: a theme-aware Three.js glass-ribbon sculpture, orbital service labels, real project previews, and the continuous Hero-to-Work shared-element transition. After that moment, the system becomes deliberately calm. Services, Process, About, FAQ, Contact, legal pages, and case studies privilege reading, comparison, and action.

Historical mockup documentation sometimes describes fixed dark and light page bands or repeated ribbon backgrounds. Those directions are superseded. The current system uses one global dark/light theme pair across every route, and repeated ribbon artwork is retired. Organic curvature remains only inside the signature hero sculpture and purposeful artwork geometry.

**Key Characteristics:**
- Engineered editorial clarity with one controlled moment of technical spectacle.
- Inter Variable display and body typography; Geist Mono Variable metadata labels.
- Global dark default and light theme, both driven by semantic `--theme-*` tokens.
- Signal-blue palette used sparingly for emphasis, action, focus, and technical artwork.
- Unified 1760px border-box site container with responsive 20–80px gutters.
- Rectangular 0px UI geometry, flat tonal surfaces, and 1px hairline borders.
- Real project imagery as evidence; geometric SVG artwork as explanation, never fake UI.

## Colors

The palette is a focused blue signal system suspended in deep circuit navy or warm paper neutrals, with color doing structural rather than decorative work.

### Primary
- **Signal Blue** (`#0693E3`): the stable brand color. Used for the blue `25` in the wordmark, short accent bars, active illustration strokes, selection color, and core artwork.
- **Bright Signal** (`#25A4F0`): the large display-accent color in dark mode and a luminous blue in artwork. Use for short headline phrases, not whole paragraphs.
- **Deep Signal** (`#006DAA`): the primary button background in both themes and the small-text accent in light mode. It is the accessible action blue.
- **Signal Depth** (`#00588A`): the primary-button hover color in both themes.
- **Circuit Cyan** (`#56C4FF`): the small-text accent and focus color in dark mode. Use for metadata numbers, links, focus outlines, and luminous SVG strokes.

### Neutral
- **Circuit Night** (`#050B17`): dark-theme page canvas and input fill.
- **Circuit Navy** (`#0A1428`): dark-theme cards, panels, dropdowns, modal surfaces, and image frames.
- **Circuit Navy Alt** (`#0B1526`): dark-theme alternate surface for icon tiles, badges, callouts, and selected states.
- **Circuit Hairline** (`#1E2E4A`): dark-theme 1px structural borders and dividers.
- **Circuit Hairline Strong** (`#2C436B`): dark-theme stronger hairline for subtle active or highlighted boundaries.
- **Pure White** (`#FFFFFF`): dark-theme primary text, button text, and light-theme card surface.
- **Ink Silver** (`#D1D5DB`): dark-theme readable secondary copy.
- **Ink Muted** (`#9CA3AF`): dark-theme muted labels, captions, placeholders, and secondary metadata.
- **Paper Warm** (`#FAFAF8`): light-theme page canvas.
- **Paper Blue** (`#E8F5FD`): light-theme alternate surface for icon tiles, badges, callouts, and selected states.
- **Ink Night** (`#0B1220`): light-theme primary heading and body ink.
- **Ink Slate** (`#334155`): light-theme readable secondary copy.
- **Ink Slate Muted** (`#64748B`): light-theme muted labels, captions, placeholders, and secondary metadata.
- **Paper Hairline** (`#D9E5EF`): light-theme 1px structural borders and input borders.
- **Paper Hairline Strong** (`#CBE6FA`): light-theme stronger hairline for subtle active or highlighted boundaries.

### Validation
- **Dark error surface** (`rgba(127, 29, 29, 0.35)`), **dark error border** (`#F87171`), and **dark error text** (`#FECACA`): validation summaries and field errors in dark mode.
- **Light error surface** (`#FEF2F2`), **light error border** (`#FCA5A5`), and **light error text** (`#991B1B`): validation summaries and field errors in light mode.

### Named Rules
**The Signal Discipline Rule.** Blue is a signal, not a wash. Reserve it for actions, short headline emphasis, metadata accents, focus, borders on active states, and artwork. Never color every sentence or fill large sections with saturated blue.

**The Semantic Theme Rule.** Components consume semantic `--theme-*` variables rather than hard-coded dark or light hex values. The dark and light palettes are two expressions of one system, not separate visual identities.

**The Accessible Action Rule.** Primary actions use Deep Signal (`#006DAA`) with white text in both themes; hover uses Signal Depth (`#00588A`). Do not use the brighter brand blue as the main button fill.

## Typography

**Display Font:** Inter Variable (with Inter, system-ui, -apple-system, sans-serif fallback)  
**Body Font:** Inter Variable (with the same system fallback)  
**Label/Mono Font:** Geist Mono Variable (with Geist Mono, ui-monospace, SFMono-Regular, monospace fallback)

**Character:** Inter is tight, heavy, and contemporary; Geist Mono acts like a precise technical annotation layer. The pairing feels engineered and editorial rather than ornamental.

### Hierarchy
- **Display** (800, `clamp(2.25rem, 4.4vw, 4.75rem)`, `1.05` line height, `-0.03em` tracking): page H1s and the largest editorial statements. Often split into a neutral phrase plus a short blue accent phrase.
- **Headline** (800, `clamp(1.9rem, 3.4vw, 3.5rem)`, `1.05`, `-0.03em`): section H2s. Keep line lengths controlled and use `text-wrap: balance` through the base heading rules.
- **Title** (800, usually `1.25rem`/`text-xl`, tight leading): card titles, panel headings, project names, and service names.
- **Body** (400, `16px`, `1.55`): paragraphs, descriptions, form copy, and legal text. Reading columns stay narrow where comprehension matters; legal pages use the 720px inner container.
- **Action** (600, usually `14–16px`): button and navigation labels. Actions remain sentence case unless they are metadata-style links.
- **Label** (Geist Mono Variable, 750, `12px`, `0.08em`, uppercase in use): section indices, metadata rails, breadcrumbs, small service labels, statistics labels, and compact navigation markers. Use tabular numerals for metrics and numeric ordering.

### Named Rules
**The Two-Voice Type Rule.** Inter carries meaning; Geist Mono carries metadata. Do not set long paragraphs in mono, and do not use mono as a decorative substitute for weak hierarchy.

**The Tight Display Rule.** Display and headline type remain heavy (800), tight (`-0.03em`), and compact (`1.05`). Do not introduce serif editorial type, thin fashion weights, or loose default heading metrics.

**The Numeric Precision Rule.** Statistics, process numbers, and ordering labels use tabular numerals so the technical grid stays visually stable.

## Layout

The site uses one shared 1760px border-box container for header, footer, heroes, content sections, showcases, and detail templates. Container width includes the responsive gutter; `container-wide`, `container-standard`, `container-site`, and the legacy Agence container alias the same width. Legal and long-form reading use a centered 720px inner column inside the shared grid, not a competing page grid.

Horizontal gutters scale by viewport: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, and 80px at 2560px. Functional content remains inside the shared container even when decorative artwork extends beyond it.

Desktop layouts use a 12-column editorial grid. Split section headers usually place the heading in seven columns and supporting copy or action in five, often separated by a left hairline. Service detail heroes use a tested 7/5 ratio: back link, label, H1, description, and both CTAs stay together in the left column; the unframed hero illustration occupies the right column. Tablet falls back to simpler one- or two-column compositions instead of forcing cramped grids.

Vertical rhythm uses reusable spacing categories rather than one universal section size:

| Category | Mobile padding per side | Desktop padding per side | Use |
|---|---:|---:|---|
| Showcase | 64px | 112–128px | major heroes, homepage Work, signature artwork |
| Standard | 56px | 88–96px | normal content sections, examples, pricing, FAQ |
| Compact | 40px | 56–64px | short operational information and detail blocks |
| CTA | 48px | 64–80px | closing calls to action |
| Strip | 24px | 32–40px | compact strips and reserved utility bands |

The fixed header is 72px high with a bottom hairline. `--header-height` is the single source for that measurement; routed page offsets, the mobile drawer position and the homepage hero reserve use it rather than repeating a hard-coded pixel value. Sections commonly separate with a top 1px border rather than background bands. The homepage hero may use a full-bleed desktop canvas behind the content grid, but main copy and actions never depend on canvas or sit underneath artwork.

On capable desktop viewports the homepage hero is a viewport-fit composition: the section starts at document origin, uses `100dvh` with a `100vh` fallback and reserves the shared header height internally. The Zurich / 2024 / languages strip and scroll cue belong to the first viewport at normal desktop zoom, while natural content height remains available for mobile, zoom, text enlargement and short non-desktop layouts. The desktop copy/visual split is 6/6 so the approved H1 can compose to approximately four balanced lines without the retired narrow `14ch` measure.

Responsive behavior is reductive, not merely scaled down. Below 1024px, desktop-only hero preview compositions are removed from the DOM, the Hero-to-Work animation is replaced by static usable project cards, tablet process rows do not draw misleading horizontal connectors, and mobile process cards use a measured timeline in a dedicated left gutter.

### Named Rules
**The One Grid Rule.** Every page frame participates in the same 1760px border-box grid. Do not introduce a second max-width system for marketing pages, detail pages, header, or footer.

**The Measured Spectacle Rule.** The homepage Hero and Work transition may be expressive; everything after it must become easier to read and use. Internal pages demonstrate craft through precision, not competing animation.

**The Responsive Removal Rule.** If a composition only works on desktop, remove it cleanly below its breakpoint. Do not leave hidden spacing, duplicate images, inaccessible focus targets, or inactive animation listeners.

## Elevation & Depth

The system is flat and tonal. Depth comes from layered surface colors, 1px hairlines, overlay dimming, and controlled artwork lighting — not shadows, glassmorphism, blurred panels, or floating cards. Even modals are rectangular flat surfaces over a translucent theme overlay.

The Three.js hero sculpture is the only place where rendered material depth is part of the visual language. Its glass transmission, rim light, orbital ring, particles, and parallax belong to artwork, not interface chrome. SVG illustrations use line weight, opacity, and small tonal fills instead of cast shadows.

### Shadow Vocabulary

None. The shadow scale is intentionally empty.

### Named Rules
**The Tonal Layering Rule.** Use surface, alternate surface, border, and overlay tokens to create hierarchy. Do not add drop shadows, backdrop blur, glow wrappers, or floating-card effects to UI.

**The Artwork Depth Boundary Rule.** Rendered depth is allowed inside the signature sculpture and implied depth inside technical illustration, but interface containers remain flat and rectangular.

## Shapes

Interface geometry is rectangular. Buttons, cards, inputs, selects, dropdowns, accordions, modals, image frames, icon tiles, badges, navigation drawers, and chips use 0px radius. Structural separation is normally a 1px hairline in the theme border color; active or emphasized states may use the accent color or stronger hairline token.

The artwork language uses precise rectangular frames, blocks, technical guides, and square linecaps. Circular particles and nodes are point markers, not rounding of interface geometry. Organic curves are reserved for the signature hero ribbon/sculpture, orbital paths, connector lines, and small process pictograms where the shape communicates motion or sequence.

The retired repeated ribbon background must not be reintroduced. The organic ribbon geometry inside the homepage sculpture is separate signature geometry and remains preserved.

### Named Rules
**The Zero-Radius Interface Rule.** UI chrome is always rectangular (`0px`). Do not introduce rounded cards, pill buttons, soft bento shapes, rounded input fields, or circular avatars as system patterns.

**The Hairline Construction Rule.** Structure is drawn with 1px lines. Use spacing and tonal surfaces for hierarchy before increasing border weight; 2px is reserved for small active underlines, focus outlines, and accent ticks.

## Components

### Buttons
- **Shape:** sharp rectangular (`0px` radius).
- **Primary:** Deep Signal background (`#006DAA`), white text, semibold action type, usually 44–52px minimum height and 20–28px horizontal padding. Common padding is `12px 28px` for a 48px-high hero or page action.
- **Hover / Focus:** hover shifts to Signal Depth (`#00588A`) over about 200ms. Keyboard focus uses the global 2px theme-focus outline with 2px offset.
- **Secondary:** flat theme-surface fill, 1px theme-border hairline, theme text. Hover changes the border to accent and may move text toward accent; it does not lift or shadow.
- **Text / metadata action:** Geist Mono uppercase label in accent text color, often with a small arrow. Minimum standalone hit area is 44px on mobile/tablet; compact 36px targets may appear at desktop widths where audited.
- **Behavior:** one primary action per decision area. Do not place two filled primary buttons beside each other.

### Cards / Containers
- **Corner Style:** sharp rectangular (`0px`).
- **Background:** theme surface; alternate surface is reserved for selected states, icon tiles, callouts, badges, and CTA bands.
- **Shadow Strategy:** none; use the tonal layering rule.
- **Border:** 1px theme border at rest; hover or selected states may use accent or stronger border color.
- **Internal Padding:** commonly 24px for cards, 28–40px for large panels, and 16px for compact tiles.
- **Service cards:** artwork-first ordering — number, integrated illustration, hairline divider, title, description, bottom-aligned CTA. Avoid duplicate icons beside large illustrations and nested decorative artwork frames.

### Inputs / Fields
- **Style:** sharp rectangular, minimum 46px height, theme input background, 1px input border, 16px text, `10px 14px` padding, theme-colored caret.
- **Focus:** border changes to theme accent and the global visible focus outline remains available.
- **Error:** field border uses the theme error border; summaries use the theme error surface, border, and text. Error copy is real text near the field, not color alone.
- **Textareas:** same stroke, fill, padding, radius, and focus behavior as inputs; vertical resizing is acceptable.
- **Disabled / preview states:** reduce opacity only when the control is genuinely unavailable; the current public forms clearly state that enquiries are not sent.

### Navigation
- **Header:** fixed 72px-high rectangular bar in the theme background with a 1px bottom hairline. The wordmark is `agence` in theme text plus `25` in theme accent, set in tight Inter extrabold.
- **Desktop links:** medium Inter, secondary text color, hover to primary text. The active route uses a 2px accent underline; route state is based on the current page, not homepage scroll position.
- **Controls:** language, theme toggle, and menu controls are rectangular 44px-class hit targets. The theme switcher is a 44×44px square with a hairline border.
- **Mobile drawer:** rectangular panel below the header with 44px rows. Active items use alternate surface plus a 2px accent left border.
- **Footer:** hairline-separated editorial grid with Geist Mono group labels, 44px mobile/tablet link targets, and more compact desktop targets only where practical.

### Accordion
- **Style:** rectangular theme-surface item with 1px border. Open state uses accent border; closed hover uses stronger hairline.
- **Trigger:** full-width, minimum 64px high, left-aligned, with a 40×40px square icon tile and chevron rotation.
- **Content:** readable Inter body copy in secondary text, indented on desktop to align with the question text. Price-guide cells use small rectangular bordered tiles and tabular label numerals.
- **Behavior:** only one item needs to be open in the current homepage pattern; all controls expose `aria-expanded` and keyboard access.

### Modal / Overlay
- **Style:** centered rectangular panel, maximum width about 36rem, theme surface, 1px border, flat tonal overlay using the theme overlay color.
- **Behavior:** no backdrop blur or shadow. Escape closes, close button receives initial focus, and focus returns to the invoking control.
- **Use:** appropriate for the shared homepage enquiry dialog; dedicated contact pages use the same form language without modal chrome.

### Hero Sculpture and Hero-to-Work
The homepage signature is a single Three.js canvas containing an organic flowing blue glass ribbon, luminous inner filament, tilted orbital ring, octahedral nodes, particles, and a lower particle wave. Materials, lights, and blending adapt to the active theme without rebuilding the renderer. Pointer response is damped; scroll progress coordinates the sculpture with the shared-element transition.

Desktop sculpture scale is calculated from measured geometry across the permitted rotation range, the live canvas aspect ratio and the measured right-side visual target. The result is stable during animation and recalculated after layout or viewport resize; it must remain large and expressive without projected bounds leaving the renderer. The transparent renderer, theme aura and restrained edge-opacity falloff prevent a visible rectangular canvas boundary without masking the main sculpture.

Four real project previews begin as a measured desktop hero stack in the right-side visual area and travel into reserved Work grid slots through one GSAP ScrollTrigger-controlled timeline. The same project identities, screenshots, and DOM links persist; the system must not fade out one set of cards and fade in duplicates. Reduced motion, mobile/tablet widths, missing WebGL, or software-GL fallback produce usable static content.

### Service Illustration Family
Five service IDs share a geometric SVG illustration architecture: responsive web frames, booking slot confirmation, catalogue-to-checkout flow, AI input-to-review-to-output flow, and monitoring/backup/protection. Sizes are compact, standard, and hero. All use the same 320×200 coordinate geometry, rectangular frames and blocks, square linecaps, theme-aware blue/cyan strokes, transparent backgrounds, small particles, and restrained signal motion only in hero size. Compact artwork may crop that shared coordinate space to use card width efficiently without changing the underlying drawing language.

The Services overview additionally uses one `connected-services` overview composition: website design remains the central focal point, connected by thin technical lines to booking, e-commerce, AI automation and monitoring/protection elements. This is a compositional variant of the existing five-service system, not a sixth business service, not a fake client interface, and not a replacement for the real TCM example lower on the page.

The illustrations explain service concepts. They are not fake client interfaces, screenshots, metrics, provider logos, or evidence of results.

### Particle Field Backdrop
Particle fields are deterministic inline SVG compositions with seeded positions, four variants (horizontal, diagonal, cluster, orbital), density and intensity controls, edge fading, and theme-aware opacity. Optional motion is a slow grouped transform, paused off-screen and disabled for reduced motion. Fields belong only in dedicated negative space and are hidden or reduced where they would interfere with reading, forms, mobile layouts, or real project imagery.

### Process Connector
The process connector measures real card positions with refs, ResizeObserver, resize handling, and font-load recalculation. Desktop `xl` draws five measured horizontal/stepped nodes aligned to card centers. Tablet wrapped rows omit the misleading connector. Mobile draws a vertical sequence in a dedicated left gutter, beginning at the first node and ending at the final node. DOM order and visible numbers carry the meaning; the SVG is decorative.

## Do's and Don'ts

### Do:
- **Do** use the semantic `--theme-*` tokens for every surface, text, border, input, focus, overlay, and error state.
- **Do** keep the shared 1760px border-box container and responsive gutters consistent across header, footer, marketing pages, detail pages, and legal pages.
- **Do** use Inter Variable at weight 800 with `-0.03em` tracking for display hierarchy.
- **Do** use Geist Mono Variable at 12px/750/`0.08em` for metadata labels, section indices, compact numeric markers, and technical annotations.
- **Do** use blue sparingly as a signal for action, emphasis, focus, active states, and technical artwork.
- **Do** preserve one WebGL scene only: the homepage hero sculpture.
- **Do** preserve the continuous Hero-to-Work shared-element transition on capable desktop viewports.
- **Do** use real owner-supplied project screenshots in original colors as portfolio evidence.
- **Do** keep core copy, links, forms, and portfolio access usable without WebGL, without motion, and on mobile.
- **Do** use measured responsive connectors rather than fixed decorative lines that misrepresent layout.
- **Do** keep standalone links and controls at 44px-class hit targets on touch-sized screens.

### Don't:
- **Don't** reintroduce the retired repeated `BlueRibbonBackdrop` or ribbon sweeps behind customer-facing sections.
- **Don't** use rounded cards, pill buttons, circular avatars, soft bento grids, or consumer-app geometry in the interface.
- **Don't** add drop shadows, backdrop blur, glow wrappers, heavy gradients, spotlight cards, or glassmorphism to standard UI.
- **Don't** copy generic SaaS/template patterns, serif editorial moodboards, architecture-studio austerity, stock imagery, or another agency's composition.
- **Don't** bake text into images, fabricate client interfaces, invent screenshots, or present illustrations as real project evidence.
- **Don't** add more WebGL renderers, continuous canvas backgrounds, particle-heavy sections, or decorative render loops outside the approved artwork system.
- **Don't** hide essential information behind hover, pointer motion, canvas, or scroll animation.
- **Don't** force fixed dark/light section bands; every route follows the active global theme.
- **Don't** use bright brand blue as the primary button fill or as long-form text color.
- **Don't** let artwork overlap primary copy, form fields, or controls; decorative SVG remains aria-hidden and non-focusable.
