# Agence 25 — PRD.md

Version 1.8 · 9 December 2026
Status: Phase 4 Global Theme System and About Page Optimisation implemented across 18 public routes + 404 fallback (`data-theme="dark"` default with FOUC-free `agence25-theme` toggle, `#006DAA` WCAG AA CTA contrast, streamlined `/about/` sections `01–05`, simplified `/legal-notice/` `1–5`, updated `/privacy-policy/` storage disclosure, GitHub Pages subpath build) as a static website preview (`"This is a website preview. Enquiries are not sent."`).

## 1. Product goal

Agence 25 must feel like a creative digital agency, not an architecture studio. The homepage should demonstrate digital design and development skills through the experience itself, show real client work, explain services, build trust and lead visitors toward an enquiry.

The primary outcome is qualified project enquiries. The site should let visitors understand the offer, see real work, choose a service, understand the working relationship, and contact Mario without a compulsory service choice. The homepage demonstrates creative development through one signature interaction. Internal pages prioritise readable content and direct actions.

## 2. Scope and audiences

| Page | Route | Design & implementation state |
|---|---|---|
| Home | `/` | Phase 4 theme-unified hero & all 8 sections (`--theme-*`, reactive Three.js + SVG, Hero-to-Work ScrollTrigger) |
| About | `/about/` | Phase 4 optimised: sections `01–04` + `/process/` link, retired old Section `05`, dynamic Contact (`05` / `06`), hidden testimonial until quote approval |
| Work overview | `/work/` | Theme-unified project grid using unmodified real project screenshots |
| Project detail (×4) | `/work/tcm-praxis-weissenberger-lu/`, `/work/samaritains-fribourg/`, `/work/lia-noble/`, `/work/ecrin-du-felin/` | Theme-unified editorial case study template |
| Services overview | `/services/` | Theme-unified five-service selector, Help Choosing accordion, guide-prices section, and Start-a-project CTA panel |
| Website design & redesign | `/services/web-design/` | Theme-unified `01` service detail page |
| Online booking | `/services/online-booking/` | Theme-unified `02` service detail page |
| E-commerce | `/services/e-commerce/` | Theme-unified `03` service detail page |
| AI & automation | `/services/ai-automation/` | Theme-unified `04` service detail page |
| Website care & maintenance | `/services/website-care/` | Theme-unified `05` service detail page |
| Process | `/process/` | Theme-unified five-stage `.numbered-row` overview |
| Contact | `/contact/` | General contact page with the compact `ContactForm` (name, email, optional company, reason, subject, message — no budget/service/website/project fields; preview validation only) |
| Start a project | `/start-a-project/` | Detailed project enquiry page using the shared `EnquiryForm` with URL-based service preselection (`?service=<slug>`), three-step explanation, Zürich location and DE/FR/EN languages |
| Privacy policy | `/privacy-policy/` | `720px` legal page updated with non-personal `agence25-theme` `localStorage` disclosure (`noindex, nofollow`) |
| Legal notice | `/legal-notice/` | `720px` imprint simplified to sections `1–5` (unconfirmed business/address/tax fields kept clean, `noindex, nofollow`) |
| Not Found | Unknown URLs | Accessible 404 fallback (`NotFoundPage` + `dist/404.html` on GitHub Pages) |

All 18 public routes plus the 404 fallback are wired via base-aware History API routing (`src/utils/sitePath.ts`, `src/utils/navigation.ts`, `src/App.tsx`) with direct URL access, refresh, back/forward navigation, and static HTML route entry points (`scripts/prepare-pages-preview.mjs`). Verified business/legal entity fields, real portrait/testimonials, dedicated case studies, backend enquiry submission, and DE/FR translations remain pending owner confirmation before live launch (see `docs/LEGAL-REVIEW.md`).

## 3. Source of truth and design states

PRD.md owns scope, requirements and acceptance; DESIGN.md owns layout and behavior; Copy.md owns the words. IMAGE-INDEX.md maps all images to their role. Selected = explicit choice; liked = working reference; proposed = review before approval; pending = not approved. The v1.3 source was split without treating the mockups as proof of implementation. If a mockup disagrees with the approved text or requirements, follow the documents, record the conflict and ask before changing the design.

## 4. Page requirements

### Homepage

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

The FAQ and Contact share one desktop composition (`6 / 6`), with separate stacked sections on mobile. Under v1.8, all homepage sections obey the global active theme (`dark` default or `light`) rather than decorative alternating dark/light section backgrounds.

The selected hero and Work section share the same project identities and visually continuous movement; the later sections are calm. Work cards link to real case studies (`/work/<slug>/`). Homepage Services presents the five offers, with the smaller maintenance row beneath the 4 primary cards. FAQ addresses guide pricing, time and ongoing support. Contact explains what happens after the click.

### About (v1.8 Optimised Sequence)

| Order | Section | Selection status |
|---|---|---|
| 01 | Meet Mario, founder of Agence 25 | Active (`#about-hero-heading`) |
| 02 | Why I started Agence 25 | Active (`#why-agence25`) |
| 03 | Who I work with | Active (`#who-i-work-with`) |
| 04 | What it’s like to work with me | Active five-card layout with subtle link to `/process/` |
| — | ~~A project that shows how I think~~ | **Removed in v1.8** (case studies remain on `/work/<slug>/`) |
| 05 (when active) | A client’s view | Hidden in production (`APPROVED_TESTIMONIALS = []`) until owner supplies verified quote |
| 05 (or 06) | Talk about your project | Active project-CTA panel leading to `/start-a-project/` (`05` while testimonial hidden; `06` when active); the embedded form was consolidated into the dedicated enquiry page in v1.10.1 |

Introduce Mario directly; use first-person copy, Zürich, German/French/English and 2024 only. No client portrait; hide feedback in production until quote approval. The selected contact form requires only name, email and message; business optional.

### Services overview

### 15.0 — Purpose and scope

**Visitor question:** Which service fits what I’m trying to do?

Someone who knows they need a shop or booking system should reach the relevant service page in one click. Someone who needs several services should understand that they can be combined. A visitor who has not decided should be able to enquire without choosing a service.

The owner supplied a six-section content plan, then completed the visual design pass after four mockups were explored. The project example and budget guide were originally recorded as pending because no separate mockup had been selected. The owner has since confirmed that both sections were previously approved and should remain in the Services overview. The current visual handover is therefore the implemented six-part sequence below: introduction, choose a service, connected services, budget guide, help choosing and contact. Pricing remains guide pricing, not a binding quote.

| Original order | Section | State | Reference |
|---|---|---|---|
| 01 | Services introduction | LIKED | `a_polished_modern_website_hero_header_section_for.png` |
| 02 | Choose a service | SELECTED — option 3 | `choose_a_service_for_your_business.png` |
| 03 | See how services work together | APPROVED — retained in current Services overview | Real TCM homepage and booking assets |
| 04 | Budget and ongoing costs | APPROVED — retained in current Services overview | Home FAQ guide prices |
| 05 | Help choosing | LIKED | `a_clean_modern_website_help_choosing_section_in.png` |
| 06 | Talk about your project | PROPOSED — last visual; owner closed page design pass | `a_clean_modern_minimal_portfolio_agency_website.png` |

**Current visual sequence:** introduction → choose a service → connected services → budget and ongoing costs → help choosing → contact → shared footer. Section labels in the interface need not show the original numbers. No separate mockup was originally made for the connected-services or budget sections. All five service detail designs will follow later.

Five direct choices in priority order: web design, booking, e-commerce, automation, maintenance. The first three use primary cards; the other two have full-width rows. All five must be visible before any optional project module on mobile. The connected-services and budget sections are approved parts of the public layout.

## 5. Functional requirements

| ID | Requirement | Acceptance |
|---|---|---|
| FR-01 | Shared header, logo, locale menu and footer | All visible links have real destinations; keyboard and mobile menu work. |
| FR-02 | Interactive homepage artwork | Main copy and actions work without WebGL; poster fallback; idle motion pauses when off-screen. |
| FR-03 | Continuous Hero → Work scroll transition | Same four project cards travel into reserved grid slots and reverse on upward scroll. No replacement fade, jump or duplicate accessible links. |
| FR-04 | Portfolio access | Each settled card has a descriptive accessible link and correct original screenshot. |
| FR-05 | Five service links | One click to each published service detail; no forced service choice. Unbuilt routes are not published as broken links. |
| FR-06 | FAQ and Help choosing | Accessible toggles; visible state agrees with icon; all answers usable by keyboard. |
| FR-07 | Contact actions | Header and page CTAs lead to shared enquiry delivery; local forms use agreed page wording. |
| FR-08 | Form handling | Required name/email/message, optional service and budget, validation, spam protection, error retry and verified receipt before success. |
| FR-09 | Optional videos and carousel | Only when approved real assets exist; manual controls, no autoplay or forced audio. |
| FR-10 | Accessible responsive fallback | All core content usable on mobile, reduced motion, no WebGL and no JS where practical. |
| FR-11 | Claims and assets | Real screenshots, actual photo, consented quotes and approved claims only. |
| FR-12 | Locales | Publish actual translations only, with correct links and stable shared IDs. |

## 6. Contact and data handling

### Contact action

The primary action opens the project enquiry on the dedicated `/start-a-project/` route (decided in v1.10.1: the dedicated route with real anchor hrefs replaced the earlier dialog experiment, which was non-functional without JavaScript and duplicated the page). Use the same action from all Start a project buttons across the site. No false “sent” state in a demo.

### Form functionality

- Use real server-side delivery or an approved form provider. The exact service and receiving email are not confirmed.
- Validate on client and server, protect against spam, rate-limit where needed and avoid exposing secrets.
- Preserve inputs when submission fails. Show a loading state while sending. Prevent duplicate submissions.
- Show success only after the backend confirms receipt. Send a confirmation email only if it is configured and tested.
- If a dialog is used, handle focus, Escape, close and return focus. Do not close the dialog and lose entered details without a way to recover them.
- Link to a real privacy policy. Review applicable Swiss data-protection rules and the handling of form data before launch.
- Optional booking link can be added later after the owner chooses and configures a booking system.

Page-specific forms: Home shared form (company/service/budget optional); About selected inline form (business optional); Services quick enquiry (service optional). Keep service choice editable if preselected. Do not pass personal data through URLs. No fixed response-time promise until approved. No live submission, data transfer or publication before owner approval and backend configuration.

## 7. Non-functional requirements

### Performance and accessibility targets (proposed)

- Use one WebGL canvas for the signature scene. Lazy-load noncritical assets; pause rendering when off-screen or when the tab is hidden.
- Keep the page usable during slow network loading and without WebGL. Provide a poster fallback with reserved dimensions.
- Use responsive AVIF/WebP project images, compressed 3D models and textures. Keep the real H1 and primary CTA outside the canvas.
- Test low-powered phones and desktop devices. Tune particle count and device pixel ratio by capability. No assumption that 60fps can be reached on every device.
- Target Core Web Vitals at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. These are targets, not measured scores.
- Use semantic headings (one H1), proper landmarks, alt text, labeled fields, visible focus, adequate contrast and keyboard access. Decorative artwork has no screen-reader content.
- Honor `prefers-reduced-motion` throughout. No flashing effects or repeated movement that prevents reading.
- Test at widths around 360, 390, 768, 1024, 1440 and 1920px, plus landscape mobile and 200% zoom.

## 8. Build and review gates

1. Read this file and the actual starter project; confirm the available assets, real routes, languages and design tokens. Show a missing-asset list. No new creative direction or unapproved paid asset generation.
2. Build shared components, the static homepage, About and current four-section Services overview. Preserve the selected visual layout and use HTML copy. Present desktop/mobile previews for review. Do not publish.
3. Prototype Home hero artwork and the shared card transition; verify the four real project identities and landing slots. Keep the ordinary static fallback working. Obtain approval before final artwork.
4. Add light motion, accessible accordions, links and shared enquiry backend. Validate actual delivery and error states. Add individual service pages only after their design passes.
5. Review claims, portfolio permissions, real portrait, testimonial consent, translations, price/support terms, legal content and final contact configuration. Test accessibility, performance and browser behavior. Report actual results and request launch approval.

**Open decisions carried forward:** final featured About project; genuine portrait; approved client quote; final pricing, VAT and support scope; service detail URLs and copy; booking-flow evidence; optional Services sections 15.3 and 15.4; reel and introduction assets; footer and legal details; real form delivery and reply policy. The four-section visual sequence is the current assumption, not a new owner decision about dropping the two pending sections.

## 12 — Owner review and launch checklist

### Before development approval

- [ ] Confirm the exact hero headline and line breaks in EN, FR and DE.
- [ ] Confirm service names, Maintenance placement and service detail routes.
- [ ] Confirm project names, service categories, case-study URLs and screenshot permissions.
- [ ] Confirm career statistics and the maintained-site count; decide where each figure appears.
- [ ] Supply actual founder photograph and approve About copy.
- [ ] Confirm the five public process labels.
- [ ] Approve guide prices, VAT/third-party cost notes, timeline estimates and monthly support terms.
- [ ] Choose the form provider, receiving address, contact route, privacy wording and reply policy.
- [ ] Decide if the optional videos will be produced; otherwise hide their buttons.
- [ ] Approve footer, actual legal details, social links and translations.

### Acceptance checks

- [ ] Hero matches the approved design direction and uses real client previews.
- [ ] The phrase removed by the owner is absent from the site and metadata.
- [ ] The same four cards visibly move from Hero into their correct Work slots, without duplication or jumps.
- [ ] The transition reverses cleanly, and direct `#work` access reaches usable portfolio content.
- [ ] Fast scrolling, resizing and refresh in mid-transition do not leave cards misplaced.
- [ ] All four Work entries open real destinations and have keyboard access.
- [ ] Services, Process, About and FAQ use calm motion and remain readable.
- [ ] The FAQ includes pricing, timing and after-launch support, with clear expandable answers.
- [ ] The final contact button has one short line explaining what happens next.
- [ ] All contact buttons reach the same real enquiry flow; successful and failed submissions are tested.
- [ ] Mobile and reduced-motion versions provide all content without the heavy transition.
- [ ] No fake photo, invented project, unsupported client result or unapproved response promise is published.
- [ ] Header and footer links work; accessibility and performance checks pass agreed thresholds.

### 14.8 — About page implementation and acceptance checks

- Build responsive static layouts from the selected mockups, then add small CSS or GSAP animations. No WebGL required for this page. All text is real HTML, not baked into generated artwork.
- Use semantic headings (one H1, then H2), visible focus, accessible controls, optimized images with fixed dimensions, decorative artwork hidden from assistive technology, and genuine image descriptions.
- Test desktop, tablet, mobile, keyboard, direct section links, no-JavaScript layout, reduced motion, validation, server errors and real enquiry delivery.
- Supply real founder photo, confirm the founding story and the featured design decision, approve public copy and case-study URLs, obtain the client quote and screenshot permissions, and configure contact delivery before launch. Confirm the public title, translations and support promises. Never publish generated quotes, ratings, invented project details or unsupported results.
- Shared assets: original project screenshots in section 11, official logo, approved founder photo, optimized ribbon artwork. The reference images are separate files; they are not embedded here.
- Keep the homepage’s selected Hero-to-Work animation unchanged. For future pages, add page-specific sections to this master file, record owner choices, mark unresolved decisions and increment the version. Do not treat approval of a visual layout as approval of every word shown in it.

### 15.9 — Services implementation and checks

- Reuse shared `Header`, `Footer`, `ServiceCard`, `ServiceRow`, `Accordion`, `EnquiryForm` and visual token styles. Extend the existing project structure rather than creating duplicate component systems. Suggested route entry files: `src/pages/about/index.astro`, `src/pages/services/index.astro`; create individual service routes only once their designs are approved.
- Define the five services once by stable ID, titles, routes, descriptions, icon and priority. Page-specific copy can be separate fields in that record. Store Home and Services guide prices in one data source after approval. Translations should share the same IDs and routes.
- Build the static responsive Services overview from sections 15.1, 15.2, 15.5 and 15.6. Leave 15.3 and 15.4 out of the public composition unless approved. Show the static page before adding motion. Then add short entrances and the functional accordion, connect enquiry handling and test direct links.
- Check at 360, 390, 768, 1024, 1440 and 1920px, keyboard, zoom, touch and reduced-motion. Check all five links, no mandatory service selection, actual successful and failed submission states, actual locale routes and contrast. Check the existing Home shared-element transition has not regressed.
- Do not claim the site is built, tested or launched based on a mockup. Record the real results of tests during development.

## 9. Agent starting instruction

Read PRD.md, DESIGN.md, Copy.md and IMAGE-INDEX.md. Review the selected images and real project screenshots before creating any code. Inspect the actual starter project and report missing assets and route decisions. Build the three static responsive pages first. Present previews for approval before implementing the signature Hero-to-Work motion. Do not reinterpret the site as an architecture studio, replace the logo, use generated portraits or testimonials, copy images as full-page backgrounds, or publish any unfinished page. Use the existing stack if present; Astro, Three.js, Blender, GSAP and Playwright are proposed, not a mandate to replace a working project. Do not spend paid credits or publish without approval. Record actual test results and stop at the review gates.

## 10. Version history

### Change log

| Version | Date | Changes |
|---|---|---|
| 1.0 | 2026-12-08 | Original homepage copy, design and interaction specification. |
| 1.1 | 2026-12-08 | Expanded scope to website master; added seven-section About plan and founder hero draft. |
| 1.2 | 2026-12-08 | Added complete About page copy and build notes; recorded selected five-card collaboration layout, testimonial variant 6 and contact variant 1. Updated founder hero to selected visual, removed earlier career-date references from public homepage/About copy for consistency, retained homepage signature animation. |
| 1.3 | 2026-12-08 | Renamed working handover to design.md; added shared tokens and route proposal, four explored Services overview sections, selected option 3, form rules, two pending modules from the original brief, asset register and full-site build gates. Preserved prior Home and About specifications. |
| 1.4 | 2026-12-08 | Split v1.3 into PRD, design and copy files; attached described image catalogue and original image files. No new page design or approval. |
| 1.5 | 2026-12-08 | Phase 2 structure update: added Work, 4 Project detail pages, 5 Service detail pages, Process, Contact, and 404 routes as draft templates; preserved Phase 1 Home, About, and Services overview layouts. |
| 1.6 | 2026-12-08 | Global Design System update: switched typography to `Inter Variable` (display `800` / body `400`) and `Geist Mono Variable` (`750` labels), enforced `0px` rectangular UI geometry and `1px` hairline dividers while preserving the 3D Hero sculpture, SVG illustrations, and Hero-to-Work transition. |
| 1.7 | 2026-12-09 | Phase 3 Full-Width Layout, Visual Cleanup & Legal Pages: introduced `1760px/1600px/720px` container hierarchy, enlarged hero 3D visual framing and stabilised ScrollTrigger measurement, simplified About page, aligned `01–05` service numbering, removed internal wording from public UI, added `/privacy-policy/` & `/legal-notice/`, and added GitHub Pages subpath routing + static build (`docs/GITHUB-PREVIEW.md`, `docs/LEGAL-REVIEW.md`). |
| 1.8 | 2026-12-09 | Phase 4 Global Theme System & About Page Optimisation: added global `data-theme` dark/light system (`dark` default, FOUC-free `agence25-theme` script, `ThemeContext`, Sun/Moon header switcher, reactive WebGL & SVG colors, `#006DAA` WCAG AA CTA contrast across all buttons), removed route-based header/section colour switching, optimised `/about/` by retiring old Section `05` (*A project that shows how I think*) and adjusting sequential numbering (`01–05`/`06`), simplified `/legal-notice/` to sections `1–5`, and updated `/privacy-policy/` Section `6` to disclose non-personal `agence25-theme` local storage. |
| 1.9 | 2026-12-09 | Artwork System and Responsive Process Refinement: retired repeated decorative BlueRibbonBackdrop artwork, added deterministic SVG particle-field variants, five-service illustration family, measured responsive homepage process connector, dedicated Process page timeline, and expanded visual/automated acceptance testing while preserving the approved design system, copy, themes, routes, Three.js hero and Hero-to-Work animation. |

## Shared site grid and hero refinement — 9 December 2026

This update supersedes earlier 1760px wide / 1600px standard layout rules. All page sections, header and footer share the border-box 1760px site container; existing wide/standard/agence classes are aliases. Legal text remains a centered 720px reading column inside the common grid. Gutters: 20px below 480px, 24px at 480px, 32px at 768px, 40px at 1024px, 48px at 1280px, 64px at 1440px, 80px at 2560px. The universal 64/80/96/112/128px section rhythm in the original update is superseded by v1.9.1 spacing categories; exact responsive values are recorded in `docs/DESIGN-SYSTEM.md`. Existing compact mobile hero exceptions remain.

Desktop uses a single full-bleed Three.js canvas behind the content grid, with a larger initial sculpture and a measured right-side rotation target. The existing shared project anchors are 22–24% of the right frame (previously 30–33%). Final Work grid sizes remain unchanged. Mobile artwork and static Selected Work behavior are preserved. The fixed right-side section index is removed. Header and footer Process links open /process/; active header states reflect page routes, not homepage scrolling. Intentional in-page CTAs and FAQ links remain.

Verification status: source changes committed for GitHub Pages preview; CI build and visual browser review are separate checks. No new responsive or animation test results are asserted here.

## v1.9.1 visual refinement — 9 December 2026

v1.9.1 refines the approved v1.9 artwork system without changing the business scope, copy, routes, themes, enquiry behaviour or homepage sculpture. Approved changes: grouped two-column service heroes, integrated unframed service-card artwork, reusable vertical spacing categories, three distinct service-illustration detail levels, directional/faded particle fields, a dedicated mobile process timeline gutter, stronger hit targets, and expanded rendered browser measurements. Detailed evidence and MCP design decisions are recorded in `docs/V1.9.1-VISUAL-REVIEW.md`.
