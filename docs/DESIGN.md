# Agence 25 — DESIGN.md

Version 1.9.1 · 9 December 2026 (documentation corrected for the v1.9.2 review; implementation unchanged)

Use with the root `DESIGN.md` (current visual rules), `PRODUCT.md` (confirmed product/business truth), [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) (technical tokens), PRD.md (requirements and acceptance), Copy.md (public copy), ARTWORK-SYSTEM.md (artwork architecture), GITHUB-PREVIEW.md, and LEGAL-REVIEW.md.

> **v1.9.2 documentation authority note:** This file is the detailed page-layout and interaction record. Where older mockup instructions conflict with the root visual rules, current implementation, v1.9 artwork decisions or v1.9.1 refinement notes, the newer rules win. Historical text is retained only when marked as superseded or clearly tied to archived reference images. Based on v1.3–v1.8. Selected references remain the main visual direction, adapted globally into semantic `[data-theme="dark"]` (default) and `[data-theme="light"]` tokens. Do not paste a mockup in as a website section.

### Design language across pages

**Creative digital agency, not architecture studio or generic SaaS.** The home hero is the expressive showpiece; internal pages keep the same brand but prioritise decisions, real work and readable content. Use one real wordmark, not the alternative logo or extra tagline drawn in the Services hero mockup. Do not reintroduce the removed Swiss Digital Craft tagline. Keep 2024 as the founding year and omit earlier career dates from public copy.

The following token block is retained as compact implementation orientation. v1.9.2 corrections are reflected inline: typography clamps are the current `4.4vw`/`3.4vw` values, and `--section-space` is deprecated legacy compatibility rather than the active section rhythm.

```css
:root {
  --color-brand: #0693E3;
  --color-brand-bright: #25A4F0;
  --color-brand-deep: #006DAA;
  --color-ink: #0B1220;
  --color-dark: #050B17;
  --color-dark-surface: #0A1428;
  --color-light: #FAFAF8;
  --color-pale: #E8F5FD;
  --color-white: #FFFFFF;
  --color-muted-light: #334155;
  --color-muted-dark: #D1D5DB;
  --color-border-light: #D9E5EF;
  --color-border-dark: #1E2E4A;
  --font-display: 'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif;
  --font-label: 'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, monospace;
  --container-site: 1760px;
  --container-wide: var(--container-site);
  --container-standard: var(--container-site);
  --container-reading: 720px;
  --gutter: 20px; /* 24px @ 480px, 32px @ 768px, 40px @ 1024px, 48px @ 1280px, 64px @ 1440px, 80px @ 2560px */
  --section-space: 64px; /* DEPRECATED legacy token: 80px @ 768px, 96px @ 1024px, 112px @ 1280px, 128px @ 1440px; use v1.9.1 spacing categories instead */
  --radius-ui: 0px;
  --radius-card: 0px;
  --radius-control: 0px;
  --radius-pill: 0px;
  --h1-size: clamp(2.25rem, 4.4vw, 4.75rem);
  --h2-size: clamp(1.9rem, 3.4vw, 3.5rem);
  --body-size: 16px;
  --motion-fast: 200ms;
  --motion-reveal: 450ms;
}
```

Use bold, closely spaced display type, readable body type (about 1.55 line height), generous whitespace, aligned grids and restrained hairline borders. Use blue for actions and headline emphasis, not every sentence. Check contrast; brand blue (`#0693E3`) on light surfaces uses `#006DAA` for text and small labels (`>= 5.0:1`), and `#56C4FF` on dark surfaces. One primary action per decision area. Set button hit areas to about 44px or larger. No text baked into images. No fake controls, cursor graphics or fabricated screenshots. Repeated decorative BlueRibbon artwork is retired; expressive curvature remains in the hero sculpture and purposeful artwork only. The current service selector uses the v1.9.1 integrated service-illustration family, not miniature 3D scenes, device previews or duplicate large-card icons.

### Shared components and routes

Use one global Header, Footer, button/link style, service data source, project data source, accordion and enquiry handler. Header links connect to dedicated routes: Work (`/work/`), Services (`/services/`), Process (`/process/`), and About (`/about/`). Homepage anchor links (`/#work`, `/#process`, `/#faq`) are not menu architecture; they remain only where intentionally used for in-page navigation, footer shortcuts or approved CTAs. All four project entries route to `/work/<slug>/`, all five services route to `/services/<slug>/` (`01–05`), primary Contact CTAs reach `/contact/` (or the shared modal on Homepage), and footer legal links open `/privacy-policy/` and `/legal-notice/`. Mark the active route on internal pages; the fixed home section index has been removed. The logo always returns to `/`. Unknown URLs render a dedicated `404` page rather than silently redirecting home. Service selection is optional across all forms, with an explicit `Not decided / Other` option. Avoid forcing a budget or service choice before an enquiry, and never pass personal data in URL query strings.

For layout and responsive work, start with the static HTML and CSS, then add animation. Use one accessible motion helper with reduced-motion support; do not apply WebGL to every page. Do not hard-code screenshots as full-section backgrounds or use the generated mockups as final webpage images.

### Creative direction

- Combine Concept A — Digital Playground with Concept B — The Art of Digital.
- Use the portfolio-led approach explored in Concept C — Work in Motion where it supports the selected hero and Work transition.
- Creative references: [StanVision](https://www.stan.vision/), [Studio Freight showcase](https://www.landing.love/sites/studiofreight-2/), and [Awwwards](https://www.awwwards.com/).
- Take inspiration from expressive art, typography, motion and interaction. Do not copy another agency's page or assets.
- Remove the label “Swiss Digital Craft” from the entire site, artwork, metadata and copy. The agency's location can still be stated when useful.
- Use real project screenshots, not invented client websites.
- The hero and Work section are the main visual experience. Services, Process, About and FAQ must be easier to read and use, with lighter motion.
- Keep the final Contact section focused on a clear next action.

### Page sequence (Historical Phase 1–3 Mockup Order vs Global Theme v1.8)

> **v1.8 Global Theme Override:** Historical Phase 1–3 mockups below showed fixed dark and warm off-white page-band flips (e.g., light Process/About/Contact bands vs dark Hero/Work/Services/FAQ bands). In **v1.8**, route- and section-based header colour switching (`isLightHeaderSurface`) was replaced by a consistent global theme (`data-theme="dark"` default, switchable to `data-theme="light"` via header Sun/Moon button). Every homepage section, internal page, Three.js sculpture, SVG graphic, modal, form, and footer follows the active `--theme-*` token set seamlessly, with all primary CTA buttons using `--theme-button-background: #006DAA` (`5.57:1` contrast with `#FFFFFF`).

| Order | Section | Background (v1.8 Active Theme) | Motion level | Main purpose |
|---|---|---|---|---|
| 01 | Hero | `--theme-background` | High | Explain the offer and demonstrate creativity |
| 02 | Selected Work | `--theme-background` | High at entry, low after settling | Show real client work |
| 03 | Services | `--theme-background` | Low | Explain what the agency delivers |
| 04 | Process | `--theme-background` | Low | Explain how projects are delivered |
| 05 | About Us | `--theme-background` | Low | Build trust and introduce the founder |
| 06 | FAQ | `--theme-background` | Low | Address common enquiry concerns |
| 07 | Contact | `--theme-surface` panel | Low | Start an enquiry |
| 08 | Footer | `--theme-background` | Minimal | Links, legal information and contact access |

The FAQ and Contact share one desktop composition (`6 / 6` split), with separate stacked sections on mobile.

### Visual system

See [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) for the complete normative v1.8 semantic dark/light CSS variable set (`--theme-*`), `0px` rectangular UI geometry (`--radius-ui: 0px`), `1px` hairline structural borders, and Three.js / SVG reactive theme rules.

## Global header

### Behavior

- Header remains available while scrolling, adopting `--theme-background` and `1px` `--theme-border` bottom divider consistently in both dark and light modes (replacing earlier route/section light/dark flipping).
- Includes Sun/Moon theme switcher (`44×44px`, `0px` radius, `aria-label="Switch to light mode"` / `"Switch to dark mode"`) positioned beside the language selector on desktop and inside the mobile menu drawer.
- Work → `/work/`; Services → `/services/`; Process → `/process/`; About → `/about/`; Start a project → `/contact/`. Homepage teaser anchors remain available (`/#work`, `/#process`, `/#faq`).
- The mobile menu must open, close, accept keyboard input, close on selection or Escape, and restore focus to its trigger.
- Language selector opens a small accessible menu; link only to working translations.
- Use normal anchor links as the fallback. Smooth scrolling must respect the user's reduced-motion setting.

# Homepage

## 01 Hero

**Reference — Selected:** Chosen hero: dark navy, large left headline, blue glass form, particles, orbiting service labels and four stacked project previews. Main reference for the shared-card scroll transition.

![01-hero-selected](images/home/01-hero-selected.webp)

### Composition

- Left: H1, supporting paragraph, primary CTA (`See our work ↗`), and experience indicators (`100+`, `60+`, `5`).
- Center: sculpted, flowing blue glass-like artwork with luminous edges and particle detail. A restrained orbit line surrounds the form.
- Right (`>= 1024px` desktop interactive only): four layered project previews, with Écrin du félin in front in the selected visual, distinct from the service labels.
- Mobile and tablet (`< 1024px`, added v1.8.1): omits floating hero previews, omits the compact hero portfolio grid, omits empty preview anchor containers/spacing, and disables desktop shared-card GSAP animation so the flow reads Headline → Supporting copy → Primary CTA → Artwork → Experience statistics → Selected Work (single-column below `768px`, zero duplicate project images).
- Background: `--theme-background` with subtle lower particle wave.
- Reserve a clear area behind text. Artwork must never cover the main heading, paragraph or controls.
- Do not bake a fake cursor into the final artwork.

### Entry, idle and pointer motion

| Event | Proposed behavior |
|---|---|
| Initial render | Header and main copy are readable without waiting for JavaScript. Show a lightweight artwork poster before 3D assets are ready. |
| Entry | Heading reveals line by line, with a small vertical shift. Copy and buttons follow with a short stagger. Target total under 1.2 seconds. |
| Artwork ready | Fade in the 3D canvas or motion asset without shifting layout. |
| Idle | Slow form rotation, gentle orbit motion and subtle particles; no rapid flashing. |
| Pointer moves | Artwork responds with a small damped tilt or deformation. Project cards have a restrained parallax response. |
| Hover a project | Highlight its edge, show its name and a clear open-project action. Do not hide other projects or block the page copy. |
| Click a project | Open its portfolio detail or case study via a real link. |
| Hover a service | Show a small active state; clicking goes to that service in the Services section. |
| Click See our work | Scroll to the settled Work section, using the same hero-to-Work timeline as normal scrolling if motion is allowed. |
| Click reel | Open an accessible video dialog with play, pause, close and keyboard controls; no forced audio. |
| Click scroll cue | Move to Work. |

On touch screens, use a stable composition and tap actions in place of pointer-only effects. All primary links must remain reachable without WebGL.

## 02 Selected Work

**Reference — Liked / working reference:** Four real project previews settle into a two-column grid, with a blue ribbon trail behind the section. Keep the final grid readable and clickable.

![02-selected-work](images/home/02-selected-work.png)

### Layout

- Same dark background as Hero, with a fading blue ribbon and particle trail connecting the two sections.
- H2 at top-left; ample space between heading and grid.
- Desktop two-column grid: TCM and Samaritains in row one, Lia Noble and Écrin du félin in row two.
- Use large, accurate website previews with names and categories below, not heavy overlays on the screenshots.
- Mobile: one column, same project order, simple links.

### Signature hero-to-Work transition (main interaction)

**Owner request:** As the visitor scrolls down from Hero into Work, the original portfolio entries slide down, animate into place and become the Work grid. The experience must feel continuous. It must also allow access to the portfolio entries when they settle.

Do not fade out one independent set of cards and fade in another. Use the same four project identities and shared visual elements from Hero to Work.

#### Scroll storyboard

| Progress | Artwork | Project cards | Other elements |
|---|---|---|---|
| 0% | Full interactive hero sculpture and particles | Layered, angled hero stack | Hero copy and service labels visible |
| 0–20% | Pointer motion softens; camera/form starts a gentle shift | Begin separating cards along individual paths | Hero copy starts leaving the viewport |
| 20–45% | Orbit and particles guide movement toward Work | Cards detach, slide down and spread into two columns | Service labels fade away; Work heading begins entering |
| 45–75% | Sculpture recedes; ribbon/particles continue as a background trail | Cards scale up, straighten toward zero rotation and align with measured grid slots | Work heading becomes fully readable |
| 75–100% | Background motion settles | Four cards land in final slots; labels and arrows become fully visible | Work section is fully usable; normal scrolling resumes |

These percentages describe a proposed scrubbed timeline, not fixed scroll distances. Tune the total scroll distance after testing. Initial desktop target: about 1.25–1.75 viewport heights for the transition, with a short pin only if needed. Avoid trapping the visitor in an animation.

#### Shared-element implementation notes

1. Store all projects in one data source keyed by the IDs above. Use original screenshots for both visual states.
2. Reserve the final Work grid slots in normal document flow before animation. Their sizes must be stable to prevent page jumps.
3. Measure hero card bounds and grid slot bounds after fonts, images and layout are ready. Recalculate on resize or orientation change.
4. Keep the project surfaces as DOM elements layered above the canvas where practical. This supports real links, text and screen readers. Use CSS perspective and transforms for the 3D card appearance.
5. Use one GSAP ScrollTrigger-controlled timeline to map scroll position to each card's position, size and rotation. GSAP Flip can measure or help interpolate layout changes; test the chosen approach before adding complexity.
6. Move cards along smooth, separate paths. Stagger their departure slightly while preserving the intended final order. No card should teleport or change its image mid-transition.
7. Keep the same visual card until it reaches its destination. If an overlay layer is needed, use a single visual representation at a time and avoid duplicate accessible links. Match the final frame to the real Work layout before releasing any transform.
8. Coordinate WebGL artwork opacity/camera values with the same timeline. Stop expensive artwork updates when it is off-screen.
9. At the end, clear temporary transforms where needed and restore standard document layout, pointer and keyboard behavior.
10. Scrolling upward must reverse the same sequence, including project position, scale, angle and background motion. A fast scroll or refresh in the middle must still show the correct state.

#### Interaction after landing

- Hover: small image scale (about 1.02), blue accent on the arrow, no large layout shift.
- Click: open the project detail. An optional shared-image page transition can be added later; ordinary navigation is the reliable first version.
- Keyboard: each project link gets a visible focus outline and clear accessible name.
- Browser back: restore the Work location and scroll state where practical.

#### Mobile and reduced-motion alternatives

- Mobile: use a shorter, simple slide-and-fade from the hero preview group to the stacked Work list. No long pinned scroll or heavy 3D scene on small devices by default.
- Reduced motion: show static Hero artwork and an ordinary Work grid. Links and scroll anchors work immediately. No forced parallax, camera rotation or long pin.
- WebGL error / slow device: show the poster image and standard DOM project cards. The Work grid must work without the canvas.

## 03 Services

**Reference — Liked / working reference:** Dark four-card services teaser with simple blue artwork, numbered cards and split heading. Maintenance row is a proposed addition.

![03-services](images/home/03-services.png)

### Composition and artwork

- Historical mockup background note only: the actual v1.8+ section follows the global `--theme-*` tokens rather than a fixed dark band.
- Large heading on the left; short explanation and action on the right.
- Four equal service cards across on large screens. v1.9.1 card anatomy is artwork-first: number, integrated service illustration, hairline divider, title, short description and bottom-aligned CTA; duplicate large-card icons and nested artwork frames are removed.
- Artwork ideas: browser-like glass shape, stacked commerce panels, calendar/checkmark, two connected automation forms. Prefer optimized static images or SVG when movement adds little value.
- Keep the card text independent of the artwork. Each card can link to a service detail page, once that page exists.
- Tablet: two columns. Mobile: one column. Maintenance row follows the cards.

### Motion

Reveal the heading and cards with short opacity/vertical transitions; about 350–500ms each and 60–100ms between cards. Hover can lift the artwork a few pixels or change an arrow color. No pinned scroll, continuous 3D scene or particle field here. Do not hide information behind hover.

## 04 Process

**Reference — Proposed / review:** Light five-step process with rising curved connector, blue glass icons and spacious headline. Actual mockup is light, not dark.

![04-process](images/home/04-process.png)

### Composition

- Historical mockup background note (superseded): the archived Process mockup used a warm off-white band. The active v1.8+ implementation uses the global theme background rather than a fixed light/dark page-band flip.
- Headline and intro at top, five gently staggered cards below. Use a thin curved blue connector with five nodes.
- Simple blue glass illustrations: research shape, design panels, code symbol, paper plane and growth bars.
- Keep step numbers and text aligned and readable. The upward curve is decorative, not a claim about growth.
- Mobile: vertical sequence with a simple connector and all text visible. No horizontal scrolling required to read the process.

### Motion

- Fade and draw the connector as the section enters view.
- Highlight each node as its step appears; all five steps remain readable after reveal.
- Small hover feedback on cards only when they have a real action.
- If the Our process button has no separate page, remove it or link to a real detailed process section.
- Reduced motion shows the complete line and all steps immediately.

## 05 About teaser

**Reference — Proposed / review:** Light founder teaser with values, statistics and blue ribbon. Portrait and signature are fictional placeholders.

![05-about-teaser](images/home/05-about-teaser.png)

### Composition

- Light background, two-column editorial layout, bold navy/blue heading.
- Left: copy, values and buttons. Right: a genuine founder portrait, framed by a restrained blue ribbon with a small bio panel.
- The portrait and signature in the generated image are fictional placeholders. Replace them with the owner's real photograph and approved signature, or omit the signature. Never publish the generated portrait as Mario.
- On mobile, the portrait sits below or above the intro, with the values stacked. Avoid covering the face with the bio panel.

### Motion

Gentle portrait reveal, short text stagger, subtle artwork movement if desired and optional counters that end on the correct values. Keep actual metric values present in the HTML for accessibility; reduced motion shows final values immediately. No heavy 3D scene.

## 06 FAQ and 07 Contact

**Reference — Proposed / review:** Dark FAQ accordion beside a light enquiry panel. Remove the unapproved fixed reply time and use approved copy.

![06-faq-07-contact](images/home/06-faq-07-contact.png)

### Composition and behavior

- Use the last mockup as direction: dark FAQ accordion on the left and a light contact panel on the right. Earlier written direction placed FAQ on light and Contact on dark; the mockup is the preferred visual reference for this handover.
- Desktop: keep FAQ wider than Contact, around 58/42. On narrow screens, stack FAQ before Contact.
- Open the price question by default. Show the price ranges as four compact labels or a simple table. On mobile, stack the ranges or use a readable table rather than very small labels.
- Clicking a question toggles it. Allow the open item to close; proposed behavior is one open item at a time.
- Use native `details`/`summary` or buttons with `aria-expanded`, `aria-controls` and proper focus states.
- Short 200–300ms height/opacity transition; no forced scroll or loss of keyboard focus. No animation when reduced motion is requested.
- Use the six main questions from the visual, plus Q7 and Q8 from the written discussion, if all eight fit the final layout. Content must not be cut off by a fixed-height panel.

### Contact panel motion

### Visual and motion

- Light contact panel on dark background, with a blue ribbon at the outer edge and a large, clear action.
- Keep the three steps visible rather than animating them in a way that delays reading.
- Small entrance fade and button hover state only. No heavy artwork or mandatory motion.

## 09 — Interaction map for the full homepage

| Element | Trigger | Result / destination | Fallback |
|---|---|---|---|
| Logo | Click | Home / top | Normal link |
| Header links | Click | Matching section | Anchor links |
| Header active state | Scroll | Highlight current section | No active state required for basic use |
| Language selector | Click / keyboard | Approved locale | Normal links |
| Start a project | Click | Contact / real form | Normal link |
| Hero artwork | Pointer / idle | Small responsive motion | Static poster |
| Hero project card | Hover / tap / click | Highlight / project detail | DOM link |
| Hero service label | Click | Matching service | Anchor link |
| See our work / scroll cue | Click | Work via shared transition | Anchor link |
| Reel | Click | Approved video dialog | Hide if no asset |
| Hero → Work | Scroll down/up | Cards move continuously between hero and grid | Static previews and grid |
| Work card | Hover / click | Small hover effect / project detail | Normal link |
| Service card | Hover / click | Small feedback / real service detail | Readable static card |
| Process connector | Scroll | Line and nodes reveal | Full static sequence |
| About portrait / metrics | Scroll | Gentle reveal / optional count | Static portrait and numbers |
| About introduction | Click | Approved video | Hide if unavailable |
| FAQ | Click / keyboard | Expand or collapse answer | Native details element |
| Contact form | Submit | Validate, send, confirm receipt | Error state with retry |
| Footer | Click | Real destination | Normal links |

### Motion hierarchy

1. Signature scene: Hero + Work transition. This is where the main creative and technical effort belongs.
2. Light motion: service cards, process line, portrait, optional counters and FAQ.
3. Standard interaction: header, buttons, links, forms and footer.

The website must never require a visitor to finish watching an animation to contact the agency. No scroll hijacking, forced opening animation, forced sound or motion-dependent content.

---

# Dedicated About page

### Purpose and shared design rules

Introduce Mario as the person clients will speak to. Explain the reason for founding the agency, the business problems he understands, his working relationship with clients, his design decisions and the next step. Use first-person language. State the founding year, 2024, without earlier career dates. Keep the discarded brand tagline out of the design.

Light off-white and pale blue backgrounds, navy text, signature blue `#0693E3`, bold Inter headings (`800`), Geist Mono metadata rails, `0px` rectangular frames, and `1px` hairline lines tie this page to the homepage. Use dark sections only where they serve the composition. No heavy 3D scene, scroll hijacking or forced horizontal scrolling. Use genuine photographs and original project screenshots; generated portraits, offices, website redraws, logos and quotes are references only. Do not imply a large team.

## 14.1 — Meet Mario, founder of Agence 25

**Reference — Historical / superseded artwork note:** Large personal introduction on left and portrait on right. The blue ribbon frame in the archived reference is superseded by the v1.9 artwork system; use a genuine founder photo, not this AI portrait.

![01-founder-hero](images/about/01-founder-hero.png)

Use the global header with About active. Work and Process lead to homepage anchors; Services leads to `/services/`. The homepage About teaser should link to `/about/`. Language information is not a language selector; the global header retains that role. Avoid a redundant second contact link unless approved.

**Layout:** approximately 52% text and 48% real founder portrait on desktop. Do not reinstate the retired ribbon frame; keep the portrait treatment rectangular, restrained and theme-aware. On mobile stack the text, info, CTA and portrait. Use a clearly labelled portrait placeholder until Mario supplies a photo; no fabricated signature. **Motion:** 450–650ms heading reveal, 650–850ms portrait reveal, optional subtle ribbon movement, accessible anchor link. Static fallback for reduced motion and no JavaScript.

**Reference:** `meet_mario_founder_of_agence_25.png` (approved layout, fictional portrait).

## 14.2 — Why I started Agence 25 (`#why-agence25`)

**Reference — Liked / working reference:** Light editorial story layout, workspace visual and motivation callout. Workspace is illustrative; confirm first-person story.

![02-founder-story](images/about/02-founder-story.png)

**Layout:** left editorial copy, right workspace visual (laptop, wireframes, notebook), pale-blue callout and restrained ribbon. Use an actual workspace photo if presenting it as Mario’s workspace. On mobile put the story before the image. **Motion:** short text reveal and image fade; no interactive controls on the callout.

**Reference:** `a_clean_modern_about_section_layout_for_a_web_p.png`.

## 14.3 — Who I work with (`#who-i-work-with`)

**Reference — Liked / working reference:** Three audience cards with project-inspired laptop images and an industry strip. Use actual project screenshots and verify category claims.

![03-who-i-work-with](images/about/03-who-i-work-with.png)

**Layout:** three equal image-led cards across desktop, followed by a four-item industry strip. Stack cards on phones; keep images at a consistent ratio. Show real project imagery where the category is supported; Lia Noble’s actual commerce features have not been verified, and Samaritains is a first-aid organisation rather than a typical local trade business. Use clearly labelled illustrative imagery if a real matching project is not available. **Motion:** staggered card reveal and subtle image lift on hover only if cards are links; otherwise use static cards. No fake links.

**Reference:** `a_polished_modern_clean_about_page_section_in.png`.

## 14.4 — What it’s like to work with me (`#working-together`)

**Reference — Selected:** Chosen five-card light collaboration sequence with blue connector, headline and working-principle callout. No fake client quote.

![04-working-together-selected](images/about/04-working-together-selected.webp)

**Layout:** large two-line title and ribbon with principle panel, then five pale cards joined by a thin blue line. Use a vertical timeline on narrow screens, no horizontal overflow. These are explanatory cards, not buttons. **Motion:** reveal steps in order (80–120ms stagger, 350–500ms each); optional line draw; all text visible with reduced motion or JavaScript off. Do not repeat the technical delivery timeline from the homepage in detail; focus on what the client experiences.

## 14.5 — A project that shows how I think (`#design-decisions`) — REMOVED IN v1.8

> **Removed in Phase 4 (v1.8):** This section was retired from `/about/` to streamline the founder page and focus visitors cleanly on Mario's story, client fit, collaboration process (linking subtly to `/process/`), and direct enquiry. Historical mockups (`05-featured-samaritains.png`, `05-featured-tcm.png`) remain archived in `IMAGE-INDEX.md` for reference only; dedicated project case studies live under `/work/<slug>/`.

## 14.6 — A client’s view (`#client-feedback`) — Section 05 when active

**Reference — Selected:** Selected browser preview left and quote panel right. No client portrait. Replace placeholder feedback with approved quote; remove unsupported stars.

![06-client-view-selected-v6](images/about/06-client-view-selected-v6.png)

**Layout:** Theme-aware two-column editorial section (`--theme-background` / `--theme-surface`, browser-style real project screenshot left, quote panel right). `BlueRibbonBackdrop` is retired; if this hidden section is activated, use no ribbon backdrop or replace it with an approved particle-field treatment. `ClientFeedbackSection.tsx` stays hidden in production while `APPROVED_TESTIMONIALS` is empty, and renders numbered `05` once an approved quote is supplied.

**Motion:** subtle screenshot reveal and quote fade. No autoplay or unsupported star ratings. On mobile stack screenshot and quote cleanly.

## 14.7 — Talk about your project (`#talk-about-your-project`) — Section 05 (or 06 when testimonials active)

**Reference — Selected:** Selected split CTA and inline four-field form (name, email, business, message). Renders numbered `05 / TALK ABOUT YOUR PROJECT` while `ClientFeedbackSection` is hidden, shifting dynamically to `06` when approved testimonials are enabled.

**Layout:** two columns, left heading and short intro, right rounded white enquiry panel. Pale-blue background and restrained wide ribbons at outer corners. The form is visible within the section, rather than opening a separate modal. On mobile stack text above form, name/email in separate rows, button full width. No second enquiry button in this section.

| Field | Proposed rule |
|---|---|
| Name | Required, visible label, autocomplete name |
| Email | Required, email validation and autocomplete email |
| Business | Optional, autocomplete organization |
| Message | Required, multiline text; ask what the visitor wants to change or build |

**Primary submit button (owner supplied):** Tell Mario about your project

**Line beneath button (owner supplied, exact):** Tell me what you’d like to change about your website. I’ll read your message and get back to you about the next step.

**Interaction:** real form submission to the shared enquiry service. Keep visible labels rather than relying on placeholders. Validate on client and server, prevent repeat submissions while sending, preserve text on errors, and provide an accessible error summary and inline field messages. Proposed success message: “Thank you for your message. I’ll review your project and get back to you about the next step.” Show success only after server confirmation. No fixed reply-time promise. Use the site privacy notice, agreed spam protection, and approved receiving address. Do not transmit data until the form is submitted. The site header and founder hero CTAs should reach this form or the agreed shared contact flow. All form controls and focus states must work by keyboard.

**Motion:** gentle text and panel reveal, slight button arrow movement on hover, no animated form fields or heavy 3D. Reduced-motion mode shows everything immediately. No simulated submit success in production.

# Services overview — layout and behavior

## 15.1 — Services introduction (`#services-intro`)

**Reference — Liked / working reference:** Light service introduction, split copy and website/booking/shop composition. Use actual wordmark and original screenshots; illustrative shop is not a client project.

![01-hero](images/services/01-hero.png)

**Layout:** Global header with Services active; theme-aware hero using the global background; left copy and actions, right website/booking/shop preview composition. The restrained glass ribbon in the archived reference is superseded by the v1.9 particle-field/service-artwork system. The mockup used an altered TCM design and a new logo. Use the real agence25 wordmark and original TCM screenshot. Booking and shop previews can be clearly illustrative; do not claim a fabricated shop is completed work. Keep any stock or generated illustration separate from real portfolio evidence.

Desktop target (`>= 1024px`): two-column layout (implemented as a tested `7/5` composition: copy/actions left; Online booking card, Online shop card, unaltered TCM screenshot + caption right), with `flex-wrap lg:flex-nowrap` on the five-service shortcut bar (`768px+`). `BlueRibbonBackdrop` is retired; the current accent is the diagonal particle field.

Mobile and tablet (`< 1024px`, added v1.8.1): completely removes the right-side visual composition (booking panel, shop panel, TCM screenshot/caption) from DOM layout and keyboard focus so hero copy spans the full `.container-standard` width with trimmed vertical padding (`pt-10 pb-12` mobile / `md:pt-12 md:pb-14` tablet) to reach `Choose a service` cleanly.

**Interaction:** short heading and artwork reveal; mild image movement only if useful. CTA scrolls cleanly to `#choose-a-service` (respecting `prefers-reduced-motion`); no pin, parallax requirement, carousel or hero-to-Work motion on this page. Artwork does not obscure content. Static fallback and real links work without JavaScript.

## 15.2 — Choose a service (`#choose-a-service`)

**Reference — Historical selected structure, v1.9.1 artwork superseded:** Three main cards and two separate full-width rows remain the structural reference. The simple icon-only artwork shown in the archived mockup is superseded by the integrated service-illustration family. No device mockups. Correct three-service intro to five services.

![02-choose-service-selected-v3](images/services/02-choose-service-selected-v3.png)

**Layout and anatomy:**

- Three equally sized primary cards: web design, booking, e-commerce, in that order. v1.9.1 anatomy is number, integrated unframed service illustration, hairline divider, title, short description and sharp rectangular blue button (`0px` radius). Equal button baseline on desktop; no device mockups, decorative orbs, duplicate large-card icons or nested artwork frames.
- Two full-width secondary rows, automation then care. Compact service illustration left, service title, sentence and outlined rectangular action right. These services are not less accessible; each has its own direct link and visible text.
- Section background light and calm; keep actual buttons distinguishable from static icons or decoration.
- Tablet: wrap main cards into two columns or a single column when text requires. Mobile: all five in one column, same order, direct actions visible; no tabs, horizontal carousel or service filter. Use normal anchors with descriptive labels.
- Proposed layout values: 24–32px gaps desktop, 16–20px mobile; 24–32px card padding; `0px` radius with `1px` hairline borders. Card heights derive from copy; no clipping for DE/FR.

**Interaction:** reveal top cards with a short stagger (60–100ms); two secondary rows fade in as they enter view. On hover or focus, accent border and slight arrow translation. No 3D spin, cursor tracking or glow-heavy hover. Do not wrap a button in a second link. The explicit CTA is the single accessible service link per card. Do not link to missing pages; during staged development mark the routes as pending, and resolve all five before launching the full Services page. Do not turn the five service choices into a compulsory enquiry step.

## 15.3 — See how services work together (`#services-together`) — APPROVED

**Proposed design:** editorial split composition, one real screenshot paired with a compact three-step flow; light canvas, restrained blue connecting line. Static images, simple reveals and direct links. On mobile stack in reading order. The owner has confirmed this module is approved and remains a public Services-overview section. Any future redesign must preserve the real TCM evidence boundary and must not invent booking-flow screenshots or outcomes.

## 15.4 — Budget and ongoing costs (`#service-budget`) — APPROVED

**Proposed layout:** simple readable table, separate monthly-care row, links to published service pages. No price calculator, slider or automatic quote is needed. On mobile use stacked rows if the table is too wide. No animation beyond an optional reveal. The owner has confirmed this approved guide remains on the Services overview. It must stay visibly non-binding and must not become a calculator, automatic quote or fixed package promise without a separate approval.

## 15.5 — Help choosing (`#help-choosing`)

**Reference — Liked / working reference:** Light two-column help area, left question CTA and right accordion. Use real open/closed states and conditional feasibility answers.

![05-help-choosing](images/services/05-help-choosing.png)

**Layout:** light `1px`-bordered rectangular section (`0px` radius); left 35–40% heading, intro and pale-blue help card; right 60–65% accordion with four items, blue line icons, thin hairline borders and chevrons. Keep the callout static except for the real CTA. On mobile put intro, questions, then callout; preserve logical DOM and keyboard reading order.

**Interaction:** native details/summary or accessible accordion buttons; proposed first item open, one item open at a time, optional closing all. Unlike the mockup (all answers visible with downward chevrons), the actual state and chevron must agree. Use 200–300ms height/opacity transition, no focus loss or auto-scroll. Allow keyboard activation and reduced-motion static behavior. No accordion content clipping. The Ask a question button brings the visitor to the enquiry form without selecting a service for them.

## 15.6 — Talk about your project (`#talk-about-your-project`)

**Reference — Proposed / review:** Light split contact section and quick enquiry form. Remove duplicate buttons, fixed reply promise and unapproved call booking; service choice optional.

![06-contact](images/services/06-contact.png)

**Layout:** theme-aware rectangular outer composition (`0px` radius, `1px` border); left editorial heading and intro; right surface enquiry panel; one rectangular blue submit button. Historical fixed pale-blue/white panel language is superseded by semantic theme tokens. Mobile stacks intro above form, fields in one column, CTA full width. Use same form styles and shared backend as Home and About, with page-specific copy. Include approved privacy notice link beside form.

**Behavior:** submit only on explicit action; validate both client and server, preserve values on errors, prevent repeated submissions while sending, show accessible inline errors and a summary when needed. Success only after server receipt: “Thank you for your message. I’ll review your project and get back to you about the next step.” Failure: “Your message could not be sent. Please try again.” No simulated success in production. Use the agreed contact channel and spam protection. If the user arrives from a service card or detail page, a service can be preselected but must remain editable and optional. No personal data passed in URL query strings. Light entrance, button hover only; no heavy scene.

### 15.7 — Services page interaction and responsive map

| Element | Trigger | Result | Fallback |
|---|---|---|---|
| Header Services | Click | `/services/`; active route styling | Normal link |
| Explore our services | Click | `#choose-a-service` | Normal anchor |
| Hero project action | Click | Real project module if included, otherwise `/#work` | Normal link |
| Five service choices | Click | Matching published detail page | Direct anchor for staged local preview only |
| Service cards | Hover/focus | Border/arrow feedback | Plain visible link |
| Help accordion | Click/keyboard | Toggle answer | Native details/summary |
| Ask a question | Click | `#talk-about-your-project` | Normal anchor |
| Quick enquiry | Submit | Shared backend validation and receipt | Error/retry with text preserved |
| Page reveal | Scroll | Short decorative entrance | All content visible |

Desktop uses a generous grid, three primary columns and two full-width rows, then a two-column FAQ and contact. At mobile widths, all five service choices precede any optional project example. No horizontal scrolling required. Avoid changing reading order with CSS; use grid areas that follow the source order. Respect reduced-motion and keep ordinary anchor behavior.

# Technical design

## 10 — Proposed technical approach

The earlier design discussion proposed Astro, Three.js, Blender, GSAP, ScrollTrigger, Flip and optional Lenis. These are implementation candidates, not proof that a working scene exists.

| Tool | Intended role |
|---|---|
| Astro | Page structure, routing, static content and selective client-side code |
| Blender | Original hero sculpture, textures, lighting tests and optimized export |
| Three.js / WebGL | Interactive hero mesh and particles if performance permits |
| GSAP | Short entrances, hover feedback and coordinated motion |
| ScrollTrigger | One scrubbed hero-to-Work transition and light section reveals |
| Flip | Optional shared-element geometry measurement and layout transitions |
| CSS / HTML | Responsive layout, typography, real links, accordion and fallback visuals |
| Lenis | Optional smooth scrolling only after native scroll is proven to work |
| Playwright | Browser tests for layout, links, scrolling and form behavior |

### Suggested components and data

```text
src/
  pages/
    index.astro
  components/
    Header.astro
    Hero.astro
    HeroArtwork.astro
    ProjectCard.astro
    Work.astro
    Services.astro
    Process.astro
    About.astro
    FAQ.astro
    Contact.astro
    Footer.astro
  data/
    projects.ts
    services.ts
    faq.ts
  scripts/
    hero-work-transition.ts
    section-reveals.ts
  styles/
    tokens.css
    global.css
public/
  images/projects/
  images/artwork/
  models/
  video/
```

This structure is a proposal, not a requirement to replace an existing starter or project layout. Inspect the actual project and available package versions before adding dependencies. Use the project's agreed animation and licensing rules.

### Build sequence

- Phase 1: static responsive page using real copy, real project screenshots, all anchors and accessible interactions. No 3D required for this approval gate.
- Phase 2: make a hero artwork prototype and test the visual composition on desktop and mobile. Approve it before producing the final asset.
- Phase 3: implement the shared hero-to-Work card transition with a static canvas background first. Test forwards, backwards, fast scroll, resize and direct links.
- Phase 4: connect the approved artwork and particle motion to the tested scroll timeline.
- Phase 5: add the calmer section animations, accordion and real enquiry delivery.
- Phase 6: test accessibility, responsive layout, performance, translations and content accuracy. Obtain owner approval before launch.

Do not generate a new unrelated creative direction, replace the project screenshots, remove the shared transition, publish or spend paid generation credits without the owner's approval.

### Performance and accessibility targets (proposed)

- Use one WebGL canvas for the signature scene. Lazy-load noncritical assets; pause rendering when off-screen or when the tab is hidden.
- Keep the page usable during slow network loading and without WebGL. Provide a poster fallback with reserved dimensions.
- Use responsive AVIF/WebP project images, compressed 3D models and textures. Keep the real H1 and primary CTA outside the canvas.
- Test low-powered phones and desktop devices. Tune particle count and device pixel ratio by capability. No assumption that 60fps can be reached on every device.
- Target Core Web Vitals at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. These are targets, not measured scores.
- Use semantic headings (one H1), proper landmarks, alt text, labeled fields, visible focus, adequate contrast and keyboard access. Decorative artwork has no screen-reader content.
- Honor `prefers-reduced-motion` throughout. No flashing effects or repeated movement that prevents reading.
- Test at widths around 360, 390, 768, 1024, 1440 and 1920px, plus landscape mobile and 200% zoom.

---

# Original client screenshots

**Reference — Real project screenshot:** Owner-supplied website screenshot: kitten on dark fabric, French headline and green action. Keep original project colors and content.

![ecrin-du-felin](images/projects/ecrin-du-felin.webp)

**Reference — Real project screenshot:** Owner-supplied website screenshot: first aid training photo, French copy and red registration CTA.

![samaritains-fribourg](images/projects/samaritains-fribourg.webp)

**Reference — Real project screenshot:** Owner-supplied website screenshot: pink personal-brand design, illustrated visual links for blog, books and other content.

![lia-noble](images/projects/lia-noble.webp)

**Reference — Real project screenshot:** Owner-supplied website screenshot: German treatment introduction, green buttons and real practice waiting-room photo. Use for project previews.

![tcm-praxis-weissenberger-lu](images/projects/tcm-praxis-weissenberger-lu.webp)

# Full image reference catalogue

[IMAGE-INDEX.md](IMAGE-INDEX.md) contains descriptions and original filenames for every available image. Do not use alternatives as competing instructions. The selected/working images shown above are the build reference.

# Image reference index

All 59 available top-level image files (58 unique by SHA-256) from the design conversation are included, with original bytes. The four project screenshots are owner-supplied evidence; all other images are layout references, not production artwork. Some images are copies or closely related versions. Selected images and current working references take precedence over alternatives. The generated mockups can contain invented text, logos, client photos, star ratings, UI and claims; use Copy.md and actual assets for the build.

## home

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [01-hero-selected.webp](images/home/01-hero-selected.webp) | Selected | Chosen hero: dark navy, large left headline, blue glass form, particles, orbiting service labels and four stacked project previews. Main reference for the shared-card scroll transition. | `image(20261208-113513).webp` | 1672 × 941 |
| [02-selected-work.png](images/home/02-selected-work.png) | Liked / working reference | Four real project previews settle into a two-column grid, with a blue ribbon trail behind the section. Keep the final grid readable and clickable. | `a_polished_dark_themed_website_work_selected_wo.png` | 1672 × 941 |
| [03-services.png](images/home/03-services.png) | Liked / working reference | Dark four-card services teaser with simple blue artwork, numbered cards and split heading. Maintenance row is a proposed addition. | `a_clean_modern_dark_themed_services_section.png` | 1671 × 941 |
| [04-process.png](images/home/04-process.png) | Proposed / review | Light five-step process with rising curved connector, blue glass icons and spacious headline. Actual mockup is light, not dark. | `wide_clean_modern_webpage_section_design_in_a.png` | 1672 × 941 |
| [05-about-teaser.png](images/home/05-about-teaser.png) | Proposed / review | Light founder teaser with values, statistics and blue ribbon. Portrait and signature are fictional placeholders. | `a_modern_clean_high_end_about_us_webpage_secti.png` | 1671 × 941 |
| [06-faq-07-contact.png](images/home/06-faq-07-contact.png) | Proposed / review | Dark FAQ accordion beside a light enquiry panel. Remove the unapproved fixed reply time and use approved copy. | `a_clean_modern_website_section_single_composed_p.png` | 1671 × 941 |

## about

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [01-founder-hero.png](images/about/01-founder-hero.png) | Liked / working reference | Large personal introduction on left, portrait on right framed by a blue ribbon. Use a genuine founder photo, not this AI portrait. | `meet_mario_founder_of_agence_25.png` | 1672 × 941 |
| [02-founder-story.png](images/about/02-founder-story.png) | Liked / working reference | Light editorial story layout, workspace visual and motivation callout. Workspace is illustrative; confirm first-person story. | `a_clean_modern_about_section_layout_for_a_web_p.png` | 1671 × 941 |
| [03-who-i-work-with.png](images/about/03-who-i-work-with.png) | Liked / working reference | Three audience cards with project-inspired laptop images and an industry strip. Use actual project screenshots and verify category claims. | `a_polished_modern_clean_about_page_section_in.png` | 1671 × 941 |
| [04-working-together-selected.webp](images/about/04-working-together-selected.webp) | Selected | Chosen five-card light collaboration sequence with blue connector, headline and working-principle callout. No fake client quote. | `image(20261208-131037).webp` | 1672 × 941 |
| [05-featured-samaritains.png](images/about/05-featured-samaritains.png) | Proposed / review | Light project decision feature with first-aid registration screenshot composition. Confirm rationale and choose featured project. | `project_showcase_the_thinking_behind_design.png` | 1672 × 941 |
| [05-featured-tcm.png](images/about/05-featured-tcm.png) | Proposed / review | Light TCM design-decision feature, large laptop and one rationale. Replace redrawn site with original screenshot; benefits are intended, not measured. | `a_clean_modern_high_fidelity_web_marketing_secti.png` | 1671 × 941 |
| [06-client-view-selected-v6.png](images/about/06-client-view-selected-v6.png) | Selected | Selected browser preview left and quote panel right. No client portrait. Replace placeholder feedback with approved quote; remove unsupported stars. | `a_polished_modern_editorial_portfolio_case_study.png` | 1672 × 941 |
| [07-contact-selected-v1.png](images/about/07-contact-selected-v1.png) | Selected | Selected split light CTA and inline four-field form (name, email, business, message). Use exact owner button and supporting line. | `talk_about_your_project.png` | 1672 × 941 |

## services

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [01-hero.png](images/services/01-hero.png) | Liked / working reference | Light service introduction, split copy and website/booking/shop composition. Use actual wordmark and original screenshots; illustrative shop is not a client project. | `a_polished_modern_website_hero_header_section_for.png` | 1672 × 941 |
| [02-choose-service-selected-v3.png](images/services/02-choose-service-selected-v3.png) | Selected | Selected simple icon-only three main cards and two separate full-width rows. No device mockups. Correct three-service intro to five services. | `choose_a_service_for_your_business.png` | 1672 × 941 |
| [05-help-choosing.png](images/services/05-help-choosing.png) | Liked / working reference | Light two-column help area, left question CTA and right accordion. Use real open/closed states and conditional feasibility answers. | `a_clean_modern_website_help_choosing_section_in.png` | 1671 × 941 |
| [06-contact.png](images/services/06-contact.png) | Proposed / review | Light split contact section and quick enquiry form. Remove duplicate buttons, fixed reply promise and unapproved call booking; service choice optional. | `a_clean_modern_minimal_portfolio_agency_website.png` | 1754 × 897 |

## projects

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [ecrin-du-felin.webp](images/projects/ecrin-du-felin.webp) | Real project screenshot | Owner-supplied website screenshot: kitten on dark fabric, French headline and green action. Keep original project colors and content. | `image(20261208-111413).webp` | 800 × 500 |
| [samaritains-fribourg.webp](images/projects/samaritains-fribourg.webp) | Real project screenshot | Owner-supplied website screenshot: first aid training photo, French copy and red registration CTA. | `image(20261208-111435).webp` | 800 × 500 |
| [lia-noble.webp](images/projects/lia-noble.webp) | Real project screenshot | Owner-supplied website screenshot: pink personal-brand design, illustrated visual links for blog, books and other content. | `image(20261208-111444).webp` | 800 × 500 |
| [tcm-praxis-weissenberger-lu.webp](images/projects/tcm-praxis-weissenberger-lu.webp) | Real project screenshot | Owner-supplied website screenshot: German treatment introduction, green buttons and real practice waiting-room photo. Use for project previews. | `image(20261208-111649).webp` | 1912 × 914 |

## alternatives/home

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [particle-interface-carousel.png](images/alternatives/home/particle-interface-carousel.png) | Alternative / not selected | Dark particle-wave website interface and lower project carousel. | `a_cinematic_high_contrast_dark_navy_ultra_moder.png` | 1672 × 941 |
| [art-of-digital-glass.png](images/alternatives/home/art-of-digital-glass.png) | Alternative / not selected | Dark blue glass ribbon sculpture with oversized purpose/precision headline and service index. | `a_cinematic_high_contrast_modern_agency_website.png` | 1672 × 941 |
| [art-of-digital-grid.png](images/alternatives/home/art-of-digital-grid.png) | Alternative / not selected | Technical grid, blue glass ribbon and textured stone; earlier creative study. | `a_cinematic_high_contrast_ultra_detailed_creativ.png` | 1672 × 941 |
| [signal-noise.png](images/alternatives/home/signal-noise.png) | Alternative / not selected | Large white impact headline breaking into particles around a glass orb. | `a_cinematic_high_contrast_ultra_detailed_website.png` | 1672 × 941 |
| [particle-projects.png](images/alternatives/home/particle-projects.png) | Alternative / not selected | Blue voxel wave with illustrative wellness, hair and shop cards. | `a_cinematic_high_end_digital_agency_website_hero.png` | 1672 × 941 |
| [initial-three-heroes-stacked.png](images/alternatives/home/initial-three-heroes-stacked.png) | Alternative / not selected | Early comparison of light, dark and blue agency heroes; not current direction. | `a_clean_high_resolution_composite_layout_three_d.png` | 1536 × 1024 |
| [initial-three-heroes-composite.png](images/alternatives/home/initial-three-heroes-composite.png) | Alternative / not selected | Early three-layout comparison using device mockups. | `a_clean_modern_graphic_design_showcase_image_comp.png` | 1536 × 1024 |
| [cobalt-work-in-motion.png](images/alternatives/home/cobalt-work-in-motion.png) | Alternative / not selected | Cobalt canvas and tilted illustrative project cards. | `a_high_end_creative_agency_website_hero_mockup_ag.png` | 1672 × 941 |
| [glass-project-carousel.png](images/alternatives/home/glass-project-carousel.png) | Alternative / not selected | Dark glass ribbon and floating website previews with lower carousel. | `a_highly_detailed_cinematic_website_homepage_hero.png` | 1672 × 941 |
| [glass-real-projects.png](images/alternatives/home/glass-real-projects.png) | Alternative / not selected | Blue glass loops with four project-inspired website previews. | `agence25_digital_playground.png` | 1672 × 941 |
| [hero-original-full-resolution.png](images/alternatives/home/hero-original-full-resolution.png) | Duplicate reference / not a separate design | Original generated version of the selected hero; owner-uploaded reference takes priority. | `agence25_neon_digital_horizons.png` | 1672 × 941 |
| [selected-work-carousel.png](images/alternatives/home/selected-work-carousel.png) | Alternative / not selected | Dark hero with bottom project carousel and large blue sculpture. | `agence25_neon_digital_showcase.png` | 1672 × 941 |
| [digital-experiences-perform.png](images/alternatives/home/digital-experiences-perform.png) | Alternative / not selected | Portfolio-led dark composition using four project-inspired previews. | `digital_experiences_that_perform.png` | 1672 × 941 |
| [digital-playground.png](images/alternatives/home/digital-playground.png) | Alternative / not selected | Interactive abstract blue form, particles and floating interface elements. | `digital_playground_agency_hero.png` | 1672 × 941 |
| [four-project-hero.png](images/alternatives/home/four-project-hero.png) | Alternative / not selected | Four project previews with glass ribbon and headline on left. | `futuristic_digital_agency_portfolio_hero.png` | 1672 × 941 |
| [owner-concept-a.webp](images/alternatives/home/owner-concept-a.webp) | Alternative / not selected | Owner-provided earlier preferred particle-wave hero reference. | `image(20261208-110235).webp` | 1672 × 941 |
| [owner-concept-b.webp](images/alternatives/home/owner-concept-b.webp) | Alternative / not selected | Owner-provided earlier preferred glass sculpture hero reference. | `image(20261208-110347).webp` | 1672 × 941 |

## alternatives/about

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [working-dark-five-cards.png](images/alternatives/about/working-dark-five-cards.png) | Alternative / not selected | Dark desk photo and five-step timeline; superseded by selected light design. | `a_clean_modern_high_end_website_section_in_the_a.png` | 1670 × 941 |
| [working-light-original.png](images/alternatives/about/working-light-original.png) | Duplicate reference / not a separate design | Original generated five-card collaboration design matching selected owner reference. | `a_collaborative_journey_from_idea_to_launch.png` | 1672 × 941 |
| [working-light-rows.png](images/alternatives/about/working-light-rows.png) | Alternative / not selected | Light split copy and five stacked process rows. | `direct_collaboration_thoughtfully_designed.png` | 1672 × 941 |
| [working-light-direct.png](images/alternatives/about/working-light-direct.png) | Alternative / not selected | Light workspace photo with four collaboration principles. | `modern_agency_about_section_with_blue_ribbon.png` | 1672 × 941 |
| [featured-tcm-interior.png](images/alternatives/about/featured-tcm-interior.png) | Alternative / not selected | Dark project feature using invented clinic interior. Never present as real. | `a_polished_editorial_portfolio_website_section_in.png` | 1672 × 941 |
| [featured-tcm-dark-laptop.png](images/alternatives/about/featured-tcm-dark-laptop.png) | Alternative / not selected | Dark TCM feature with redrawn wellness website. Layout only. | `a_polished_modern_editorial_portfolio_section_ui.png` | 1670 × 941 |
| [featured-fictional-wellness.png](images/alternatives/about/featured-fictional-wellness.png) | Alternative / not selected | Fictional wellness studio example with unsupported results. Not portfolio evidence. | `a_polished_high_end_editorial_portfolio_section_f.png` | 1670 × 941 |
| [featured-sns-shop.png](images/alternatives/about/featured-sns-shop.png) | Alternative / not selected | SNS e-commerce mockup; not proof of a shop or completed work. | `a_polished_modern_dark_themed_agency_portfolio_s.png` | 1671 × 941 |
| [client-view-annotations.png](images/alternatives/about/client-view-annotations.png) | Alternative / not selected | Warm testimonial with annotation callouts and generated quotes. Do not publish quotes. | `a_polished_high_end_editorial_portfolio_testim.png` | 1672 × 941 |
| [client-view-handwritten.png](images/alternatives/about/client-view-handwritten.png) | Alternative / not selected | Warm desktop/mobile with handwritten-style invented testimonial. | `a_polished_editorial_minimal_portfolio_style_sec.png` | 1672 × 941 |
| [client-view-sticky-notes.png](images/alternatives/about/client-view-sticky-notes.png) | Alternative / not selected | Annotated laptop with sticky notes and unsupported testimonial/result claims. | `a_polished_editorial_web_portfolio_style_mockup.png` | 1672 × 941 |
| [client-view-project-board.png](images/alternatives/about/client-view-project-board.png) | Alternative / not selected | Illustrative before/after project board; not actual historical screenshots. | `a_polished_photo_realistic_editorial_portfolio_c.png` | 1672 × 941 |
| [client-view-device-pair.png](images/alternatives/about/client-view-device-pair.png) | Alternative / not selected | Light desktop and tablet with placeholder review text. | `a_polished_high_end_editorial_portfolio_artwork_i.png` | 1672 × 941 |
| [contact-centered.png](images/alternatives/about/contact-centered.png) | Alternative / not selected | Centered CTA with service icons and no form. | `agence_25_project_cta_section.png` | 1672 × 941 |
| [contact-project-brief.png](images/alternatives/about/contact-project-brief.png) | Alternative / not selected | Project brief visual and service list with CTA. | `project_brief_about_agence_25.png` | 1672 × 941 |
| [contact-detailed-form.png](images/alternatives/about/contact-detailed-form.png) | Alternative / not selected | Larger five-field contact layout, not selected. | `project_talk_premium_agency_contact_form.png` | 1672 × 941 |

## alternatives/services

| Image | Status | Description | Original filename | Dimensions |
|---|---|---|---|---|
| [selector-original.png](images/alternatives/services/selector-original.png) | Alternative / not selected | Earlier detailed cards with device previews and two side-by-side rows. | `a_clean_modern_high_resolution_website_services.png` | 1672 × 941 |
| [selector-option-2.png](images/alternatives/services/selector-option-2.png) | Alternative / not selected | Icon-only cards and side-by-side smaller panels; not selected. | `choose_the_right_service.png` | 1672 × 941 |
| [selector-option-1.png](images/alternatives/services/selector-option-1.png) | Alternative / not selected | Three device preview cards and two full-width rows; not selected. | `premium_blue_website_services_section.png` | 1672 × 941 |
| [selector-unnamed-export.png](images/alternatives/services/selector-unnamed-export.png) | Duplicate reference / not a separate design | Byte-for-byte duplicate of selector-option-1.png; retained for traceability. Generic export name was reused in the conversation. | `imagegen.png` | 1672 × 941 |

## Missing or unresolved assets

- Real Mario portrait, official wordmark exports, approved testimonial and any rating evidence, original 3D sculpture and optimized poster, real booking-flow screenshot, actual reel and video, and case-study destinations.
- The available contact exports reuse filenames in the earlier conversation. The selected version 1 file was checked visually against the selected four-field composition. Not all historical variants have a distinct recoverable file.
- The two pending Services modules have no approved visual mockup.
- The alternate project screenshots inside AI-generated images are not substitutes for the four original screenshots.

## Shared site grid and hero refinement — 9 December 2026

This update supersedes earlier 1760px wide / 1600px standard layout rules. All page sections, header and footer share the border-box 1760px site container; existing wide/standard/agence classes are aliases. Legal text remains a centered 720px reading column inside the common grid. Gutters: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, 80px at 2560px. The universal 64/80/96/112/128px section rhythm in the original update is superseded by v1.9.1 spacing categories; see DESIGN-SYSTEM.md for exact responsive values. Existing compact mobile hero exceptions remain.

Desktop uses a single full-bleed Three.js canvas behind the content grid, with a larger initial sculpture and a measured right-side rotation target. The existing shared project anchors are 22–24% of the right frame (previously 30–33%). Final Work grid sizes remain unchanged. Mobile artwork and static Selected Work behavior are preserved. The fixed right-side section index is removed. Header and footer Process links open /process/; active header states reflect page routes, not homepage scrolling. Intentional in-page CTAs and FAQ links remain.

Verification status: source changes committed for GitHub Pages preview; CI build and visual browser review are separate checks. No new responsive or animation test results are asserted here.


## v1.9 - Artwork System and Responsive Process Refinement

The repeated decorative blue ribbon background is retired. Secondary artwork now uses the documented particle-field and service illustration system in `docs/ARTWORK-SYSTEM.md`. Homepage process artwork is measured from real card positions; detailed process content uses a responsive numbered timeline. All approved typography, colour, spacing, rectangular geometry, dark/light themes, real project imagery, Three.js hero and Hero-to-Work animation remain locked.

## v1.9.1 — Service artwork, spacing and responsive refinement

v1.9.1 preserves the locked Agence 25 design language while refining composition and density. Service detail heroes now use a tested 7/5 desktop grid: back link, service label, H1, description and both CTAs remain together in the left column; the unframed service illustration occupies the right column. Tablet uses a single-column composition when two columns would become cramped. Mobile keeps the information order and uses compact artwork after the CTAs.

Services overview and homepage cards use an artwork-first structure: number, integrated illustration, hairline divider, title, description and bottom-aligned CTA. Duplicate large-card icons and nested artwork frames are removed. Primary/secondary hierarchy remains unchanged.

Vertical rhythm is no longer one universal section size. Reusable utilities are `section-showcase`, `section-standard`, `section-compact`, `section-cta` and `section-strip`. The shared 1760px container, horizontal gutters, typography, rectangular geometry, hairlines and themes are unchanged.

The responsive process system keeps measured desktop alignment, omits misleading tablet connectors, spans the fifth tablet card across the row, and places the mobile timeline in a dedicated gutter outside cards. Full research, accepted/rejected MCP recommendations, test evidence and performance comparison are documented in `docs/V1.9.1-VISUAL-REVIEW.md`.
