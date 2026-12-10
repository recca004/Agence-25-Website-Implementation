# Agence 25 v1.9.1 — Impeccable Critique

Date: 2026-12-09  
Target: all 17 public routes plus the 404 fallback  
Environments reviewed: `http://localhost:3000/` and `https://recca004.github.io/Agence-25-Website-Implementation/`  
Evidence root: `test-results/impeccable/baseline/`

This review is analysis-only. No website source, component, style, commit, push, or deployment change was made during the critique.

## 1. Overall design assessment

### Verdict

Agence 25 v1.9.1 is a visually accomplished, highly disciplined pre-launch agency website. The homepage makes a strong and recognisable first impression: the Inter/Geist type system, engineered editorial grid, dark/light semantic themes, blue signal palette, real project screenshots, Three.js sculpture, and continuous Hero-to-Work transformation combine into a credible creative-technical identity.

The main problems are not that the site looks generic or needs more decoration. They are:

1. **Launch truth and conversion blockers** — unconfirmed career figures are displayed as facts, and the primary enquiry form cannot actually transmit an enquiry.
2. **Several concentrated interaction/responsive defects** — mobile contact ordering, enquiry-modal data loss/focus control, and tablet header crowding.
3. **Credibility gaps** — some high-value services lack confirmed proof, founder/legal/contact evidence remains pending, and broad claims sometimes outrun the available evidence.
4. **Refinement issues** — text-only internal heroes carry excessive vertical whitespace, the production bundle is monolithic, compound words break awkwardly, and repeated boxed compositions reduce editorial contrast.

The rectangular geometry, hairline construction, metadata labels, technical SVG illustrations, restrained particle fields, and Three.js signature moment are intentional brand system decisions. They are not treated as defects.

### Heuristic scores

Scale: 0 poor, 4 strong.

| Nielsen heuristic | Score | Concise rationale |
|---|---:|---|
| Visibility of system status | 3 | Active nav/theme/accordion/validation states are mostly clear; modal and submission states are weaker. |
| Match with the real world | 3 | Service and process language is generally understandable; some “impact”/automation claims remain agency-centric. |
| User control and freedom | 2 | Good routes/back links/reduced-motion fallbacks, but the modal can discard entered text and lacks full dialog control. |
| Consistency and standards | 3 | Very consistent tokens and CTAs; consistency sometimes becomes monotony, with tablet header and link-semantics exceptions. |
| Error prevention | 2 | Required validation exists, but “Send enquiry” implies transmission and accidental modal close can lose work. |
| Recognition rather than recall | 4 | Services, pricing guidance, process steps, projects, and next actions are visible rather than hidden. |
| Flexibility and efficiency | 3 | Direct service/project routes and preselection help; no direct email/phone alternative reduces expert-user efficiency. |
| Aesthetic and minimalist design | 3 | Distinctive and disciplined, but internal pages often overuse equal-weight bordered sections and vertical space. |
| Help users recognise/recover from errors | 2 | Inline form errors are clear; real submit failure/recovery is not yet applicable because there is no backend. |
| Help and documentation | 3 | Process, FAQ, pricing guidance, and preview status are transparent; verified contact/legal/support details remain incomplete. |
| **Total** | **28/40** | Strong design system; launch readiness and several interaction defects lower the score. |

### Design specificity verdict

**Homepage/system specificity: medium-high. Interior-page compositional specificity: medium.**

The sculpture, shared-element work transition, real client imagery, Geist metadata voice, strict blue palette, zero-radius UI, and technical illustrations are recognisably Agence 25. The generic-pattern risk is lower in the ingredients than in the repeated compositional rhythm: split heading with blue second line, bordered grid, checklist rows, guide pricing, FAQ, related links, CTA band. This is a design-system repetition issue, not a reason to abandon the intentional rectangular technical language.

Detector overlay rules such as `hero-eyebrow-chip`, `kicker-above-heading`, `numbered-section-labels`, and `shape-assembled-illustration` mostly conflict with documented Agence 25 patterns and are treated as false positives. The legitimate subjective concern is narrower: too many interior modules receive equal visual weight.

### Measured baseline positives

Across the final 432-record capture matrix:

- 18 routes × 2 environments × 2 themes × 6 widths = **432 baseline records**.
- Horizontal overflow: **0 records**.
- Broken images: **0 records**.
- Images missing `alt`: **0 records**.
- Duplicate IDs: **0 records**.
- Exactly one H1 in every captured record.
- Header, footer, and main landmarks present in every record.
- Requested theme, rendered `data-theme`, and `color-scheme` agree in every record.
- Local/hosted structural parity is exact for the compared hosted route set.
- Hosted normal routes return HTTP 200; hosted missing route returns a real HTTP 404.
- Console errors occur only for the intentionally requested hosted missing route.
- Core solid-colour contrast pairs measure at or above common AA thresholds: muted text/background is 7.75:1 dark and 4.55:1 light; white on the button blue is 5.57:1.

These are strong implementation qualities and should be preserved.

## 2. Page-by-page findings

| Route | Assessment | Linked findings |
|---|---|---|
| `/` | Strongest brand surface. Clear offer, strong mobile ordering, real project screenshots, effective sculpture/transition concept. Main issues are unconfirmed metrics, modal behaviour, bundle weight, awkward hyphenation in some widths, and long/repetitive lower sections. | F-01, F-04, F-08, F-09, F-10, F-11 |
| `/services/` | Clear five-service architecture, useful guide pricing, strong desktop hero. The page is long and compositionally repetitive; “e-commerce” breaks awkwardly; embedded enquiry cannot transmit. The implemented connected-services/budget sections conflict with the older PRD approval state. | F-02, F-06, F-09, F-10, D-01 |
| `/services/web-design/` | Best-evidenced service because all four projects apply. Good audience/problem structure and real examples. Long, card-heavy, and subject to the same repetition/scanning issue. | F-07, F-10 |
| `/services/online-booking/` | Clear audience fit and practical booking explanation. Abstract calendar artwork is coherent, but real approved booking-flow evidence would materially improve trust. | F-06, F-10 |
| `/services/e-commerce/` | Strong technical illustration and clear copy. No confirmed e-commerce project evidence; the abstract diagram carries too much persuasive burden for a high-cost service. | F-06, F-10 |
| `/services/ai-automation/` | Best service-specific diagram and concrete CTA (“task you repeat”). Human-review framing is reassuring. No verified automation example or tool-level evidence yet. | F-06, F-10 |
| `/services/website-care/` | Maintenance positioning and monthly pricing are understandable. Support scope, response boundaries, and proof remain thin. | F-06, F-10 |
| `/work/` | Real project grid is the strongest credibility surface. The text-only intro leaves a large empty desktop band before evidence appears; “impact” is asserted rather than demonstrated. | F-07 |
| `/work/tcm-praxis-weissenberger-lu/` | Most complete case study: scope, deliverables, visitor capabilities, and sidebar CTA are clear. H1 hyphenation is visibly awkward; booking-flow evidence is still absent. | F-06, F-09 |
| `/work/samaritains-fribourg/` | Powerful real screenshot and clear course/registration story. Depth is mostly visible-homepage inference rather than confirmed project narrative. | F-06 |
| `/work/lia-noble/` | Useful range signal beyond conservative business websites. Public detail is sparse because scope/rationale are not confirmed. | F-06 |
| `/work/ecrin-du-felin/` | Dramatic imagery and clean editorial layout. Verified narrative detail is sparse. | F-06 |
| `/process/` | Substantively one of the best pages: expectations, review points, client input, and support continuity are clear. Mobile timeline is functional. Desktop text-only hero has excessive vertical whitespace; rows are functional but monotonous. | F-07, F-10 |
| `/about/` | Direct first-person copy is credible and concise. “Meet Mario” without an approved portrait is a trust gap; testimonial proof is intentionally hidden; embedded form cannot transmit. | F-02, F-06, F-10 |
| `/contact/` | Desktop composition is strong and the three-step explanation is reassuring. Mobile ordering hides the form; the form cannot transmit; no direct email/phone fallback is visible. | F-02, F-03 |
| `/privacy-policy/` | Excellent narrow reading measure and unusually transparent preview/local-storage disclosure. Production controller/contact details remain pending. No route-specific visual defect found. | F-06 |
| `/legal-notice/` | Honest draft status and no invented business details. Production credibility depends on completing legal identity/contact fields. No route-specific visual defect found. | F-06 |
| `/impeccable-missing-route/` (404) | Clear message, useful recovery links, correct hosted 404 status. Desktop right-side emptiness is acceptable for a minimal error page. No priority defect found. | — |

## 3. Global component findings

### Header

Desktop and mobile headers are generally clear, stable at 72px, and consistent across themes. The mobile menu is simple and honest about language availability. The defect is the `md` range: at 768px the full nav, language control, theme button, and CTA are all forced into the header, causing the CTA to encroach into the intended right gutter. See F-05.

### Footer

The footer is comprehensive, consistent, and structurally parity-clean across themes. Standalone footer links meet the project’s compact target rules: mobile links use 44px heights and desktop compact links use 36px heights. The inline Privacy policy sentence link inside forms is not a defect because the design system explicitly allows inline sentence links. Mobile footer height is measured at about 1167px; this is a minor density observation, not a priority defect.

### Enquiry form and modal

The shared form has good labels, validation, optional fields, editable local summaries, and clear preview disclosure. The blocking issue is functional: no enquiry is transmitted. The modal adds a second major issue: closing it unmounts the form and discards entered text; focus is moved to the close button initially but not trapped. See F-02 and F-04.

### Service illustrations and particle fields

The service illustration families are cohesive, technical, theme-aware, and meaningfully distinct. The particle fields are restrained rather than noisy. Rounded/circular geometry inside functional artwork is allowed by the approved artwork exception. These should remain unchanged.

### Project cards and case-study media

Real screenshots are the strongest trust asset. Their original colours add necessary variety against the blue system. The main issue is semantic rather than visual: large homepage project previews are implemented as buttons even though they navigate to project routes, with duplicate adjacent caption links. See F-11.

### Buttons and links

Primary/secondary hierarchy is consistent: blue filled actions for primary project-enquiry or exploration actions, bordered surface actions for secondary routes. No systemic button hierarchy defect was found. Text links in legal reading pages are appropriate.

### Language control

The control honestly says French and German versions are coming soon. This is not a visual defect. It remains a market-fit limitation for a Swiss SME audience until translations exist.

## 4. Responsive and theme findings

### Confirmed strengths

- No horizontal overflow at 390, 768, 1024, 1280, 1440, or 1920 in either theme or environment.
- Responsive gutter values match the documented scale: 20/24/32/40/48/64/80px by breakpoint.
- The v1.9.1 section-spacing tokens match the documented responsive scale.
- Dark/light structural parity is exact in the measured DOM/count dimensions.
- The homepage has exactly one WebGL canvas; all other routes have zero.
- The mobile homepage ordering is effective: offer, explanation, actions, then artwork.
- The desktop Hero-to-Work transition has mobile/reduced-motion fallbacks rather than depending on WebGL or GSAP for meaning.

### Responsive defects and refinement issues

1. **768px header crowding (F-05).** The desktop nav starts at `md` while the CTA/language controls start at `sm`; their combined min-content width exceeds the available padded content box at 768px.
2. **390px contact task delay (F-03).** The explanatory left column fully precedes the form, so no form field is visible in the first mobile viewport.
3. **Desktop text-only hero whitespace (F-07).** Work and Process show a large empty band between intro copy and evidence/content at 1440×950.
4. **1024px homepage density watchpoint.** The desktop collage and orbit labels are visually dense at exactly 1024px, but no overflow or unusable control was measured. Because this is part of the protected signature composition, it is recorded as a watchpoint rather than a defect.
5. **Footer height on mobile.** Measured around 1167px. It is long but navigable; treat as optional density polish rather than a defect.

## 5. Screenshot and browser evidence

### Capture matrix

The final evidence matrix contains **432 records**:

- 216 local records and 216 hosted records.
- 18 routes in each environment.
- Dark and light themes.
- Widths: 390, 768, 1024, 1280, 1440, 1920.
- Local key-route records at 390/768/1440 are fullpage captures; other matrix records are viewport captures.
- `test-results/impeccable/baseline/metrics.json`
- `test-results/impeccable/baseline/summary.json`

The initial capture contained 324 records with hosted coverage limited to key routes. A supplemental hosted capture added the missing 108 deep-route records, so the final matrix is complete. Assessment B’s coverage note refers to the initial 324-record batch.

### Key evidence files

- Homepage desktop transition sequence:
  - `test-results/impeccable/baseline/local/interaction/home-transition-1440-dark-scroll-0.jpg`
  - `test-results/impeccable/baseline/local/interaction/home-transition-1440-dark-scroll-350.jpg`
  - `test-results/impeccable/baseline/local/interaction/home-transition-1440-dark-scroll-700.jpg`
  - `test-results/impeccable/baseline/local/interaction/home-transition-1440-dark-scroll-1050.jpg`
  - `test-results/impeccable/baseline/local/interaction/home-transition-1440-dark-scroll-1400.jpg`
- Enquiry non-transmission evidence: `test-results/impeccable/baseline/local/interaction/contact-preview-submit-1440-dark.jpg`
- Dirty enquiry modal evidence: `test-results/impeccable/baseline/local/interaction/enquiry-modal-dirty-state-1440-dark.jpg`
- Tablet header evidence: `test-results/impeccable/baseline/hosted/viewport/dark/768/home.jpg`
- Mobile contact evidence: `test-results/impeccable/baseline/hosted/viewport/dark/390/contact.jpg`
- Work whitespace evidence: `test-results/impeccable/baseline/hosted/viewport/light/1440/work.jpg`
- Process whitespace evidence: `test-results/impeccable/baseline/hosted/viewport/dark/1440/process.jpg`
- Services hyphenation evidence: `test-results/impeccable/baseline/hosted/viewport/dark/1440/services.jpg`
- TCM hyphenation evidence: `test-results/impeccable/baseline/local/fullpage/dark/1440/work__tcm-praxis-weissenberger-lu.jpg`

### Evidence caveats

- Fullpage screenshots can show fixed-header stitching artefacts; viewport captures show the header correctly. This is not counted as a site defect.
- WebGL `GPU stall due to ReadPixels` messages are partly or wholly screenshot-capture artefacts. The recurring `THREE.Clock` deprecation warning is real but low-risk.
- Baseline duration values are not meaningful load metrics because the capture script intentionally waits and scrolls. Hosted repeat probes were fast in this lab environment, but they are not Core Web Vitals.
- Contrast was calculated for core solid token pairs, not every text-over-image or transparent overlap.

## 6. Prioritised improvement backlog

### F-01 — Unconfirmed career figures are presented as facts

- **Priority:** P0
- **Affected page/section:** Homepage hero bottom strip; homepage About teaser.
- **Current problem:** `100+ Websites delivered`, `60+ Clients`, `20+ Websites maintained`, and `5 Countries` are visible as factual trust signals even though they are unconfirmed in `PRODUCT.md`.
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/dark/1280/home.jpg`; `test-results/impeccable/baseline/local/fullpage/dark/1440/home.jpg`
- **Source:** `src/components/home/HeroAndWorkSection.tsx:388-414`; `src/components/home/AboutTeaserSection.tsx:27-32`
- **Visitor impact:** Visitors may read these as verified agency outcomes. Because the agency was founded in 2024, the numbers can appear inflated or misleading if their career-scope basis is not explicit.
- **Proposed correction:** Remove/hide them until confirmed, or label them precisely with the approved scope and source. Do not present them as agency outcomes without confirmation.
- **Recommended command:** `impeccable clarify`
- **Implementation risk:** Low technically; approval/copy risk is the real dependency.
- **Evidence type:** Measured content-truth defect.
- **Preserve:** Real-evidence-only constraint, strong typographic metric presentation if approved facts become available.

### F-02 — The enquiry journey cannot produce a real enquiry

- **Priority:** P0
- **Affected page/section:** Contact page, About embedded form, Services embedded form, homepage enquiry modal.
- **Current problem:** The form validates locally and shows a summary, but no enquiry is transmitted. The primary button says “Send enquiry” while small copy says “This is a website preview. Enquiries are not sent.” No direct email/phone fallback is visible.
- **Evidence:** `test-results/impeccable/baseline/local/interaction/contact-preview-submit-1440-dark.jpg`
- **Source:** `src/components/EnquiryForm.tsx:97-111`, `src/components/EnquiryForm.tsx:149-153`, `src/components/EnquiryForm.tsx:509-532`; contact layout in `src/pages/ContactPage.tsx:98-107`
- **Visitor impact:** A qualified prospect can invest effort in the primary conversion path and still not contact the business. This directly blocks the site’s business purpose.
- **Proposed correction:** Implement verified delivery, receipt, error retry, and spam protection before launch. Until then, rename the action as a preview/checking action and provide an approved direct contact fallback.
- **Recommended command:** `impeccable harden`
- **Implementation risk:** Medium-high because backend, privacy, retention, spam, and owner contact decisions are involved.
- **Evidence type:** Measured functional/conversion blocker.
- **Preserve:** Clear field labels, concise validation, transparent preview language, privacy-link placement, and the three-step “what happens next” explanation.

### F-03 — Mobile contact page delays the actual form

- **Priority:** P1
- **Affected page/section:** `/contact/`, mobile first viewport.
- **Current problem:** At 390×844, intro copy, location/language chips, and the full “What happens after submission” card consume the first viewport; no form field is visible.
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/dark/390/contact.jpg`
- **Source:** `src/pages/ContactPage.tsx:34-107`
- **Visitor impact:** Mobile visitors who already intend to enquire must scroll before reaching the task.
- **Proposed correction:** Keep the desktop split layout, but place the form before the explanatory card on mobile or collapse the explanation into a shorter summary/accordion.
- **Recommended command:** `impeccable adapt`
- **Implementation risk:** Low.
- **Evidence type:** Measured responsive usability defect.
- **Preserve:** Desktop two-column composition and the reassurance content.

### F-04 — Enquiry modal can discard entered text and lacks complete dialog control

- **Priority:** P1
- **Affected page/section:** Homepage enquiry modal and any other modal entry point.
- **Current problem:** Escape/backdrop close the modal; because the form is unmounted, dirty field state is lost. A read-only browser probe confirmed that entered name/message values were empty after close and reopen. Focus is initially moved to close but is not trapped inside the dialog.
- **Evidence:** `test-results/impeccable/baseline/local/interaction/enquiry-modal-dirty-state-1440-dark.jpg`
- **Source:** `src/components/EnquiryModal.tsx:21-38`, `src/components/EnquiryModal.tsx:43-52`, `src/components/EnquiryModal.tsx:77-88`
- **Visitor impact:** A long project description can be lost through one accidental click or keypress; keyboard users can tab outside the modal context.
- **Proposed correction:** Trap focus, preserve form state while the modal is closed, disable backdrop dismissal for dirty forms or confirm before closing, and restore focus robustly.
- **Recommended command:** `impeccable harden`
- **Implementation risk:** Medium because dialog accessibility and state lifetime must be handled carefully.
- **Evidence type:** Measured interaction defect.
- **Preserve:** Visual simplicity of the modal and shared enquiry form.

### F-05 — Tablet header is crowded and violates the intended gutter

- **Priority:** P1
- **Affected page/section:** Global header at approximately 768px.
- **Current problem:** At 768px the full nav, language control, theme button, and CTA are all visible. The CTA extends into the intended right gutter because the combined non-shrinking header content exceeds the available padded width.
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/dark/768/home.jpg`
- **Source:** `src/components/SiteHeader.tsx:95-197`; container padding in `src/index.css:210-218`
- **Visitor impact:** A common tablet width presents a cramped and horizontally misaligned first impression on every page.
- **Proposed correction:** Move full desktop navigation to `lg`, reduce gaps, or demote/hide the CTA or language control at `md`.
- **Recommended command:** `impeccable adapt`
- **Implementation risk:** Low-medium; must preserve mobile menu behaviour and active nav visibility.
- **Evidence type:** Measured responsive alignment defect.
- **Preserve:** 72px header height, wordmark, theme control, simple nav, and rectangular CTA geometry.

### F-06 — Proof does not yet match the breadth of the offer

- **Priority:** P1
- **Affected page/section:** E-commerce, AI automation, Website care service pages; About; case studies; legal pages.
- **Current problem:** E-commerce, AI automation, and website care have no confirmed project evidence. There is no approved founder portrait, testimonial, real booking-flow imagery, verified outcome evidence, or final legal/contact details. This is not a licence to fabricate proof; it is a credibility gap.
- **Evidence:** `test-results/impeccable/baseline/local/viewport/dark/1440/services__e-commerce.jpg`; `test-results/impeccable/baseline/hosted/viewport/dark/1440/about.jpg`
- **Source:** `src/data/services.ts:512`, `src/data/services.ts:666`, `src/data/services.ts:814`; `src/pages/AboutPage.tsx:15-16`; `src/pages/LegalNoticePage.tsx:69-74`
- **Visitor impact:** High-consideration visitors must rely on capability statements and abstract diagrams for exactly the services most in need of proof. Missing legal/contact evidence reduces trust in the business entity.
- **Proposed correction:** Add only approved real evidence when available. Until then, temper broad claims, make deliverables/process more concrete, and frame missing proof honestly rather than filling space with unsupported persuasion.
- **Recommended command:** `impeccable clarify`
- **Implementation risk:** Medium because it depends on owner-approved assets, permissions, testimonials, and legal details.
- **Evidence type:** Measured content/credibility gap.
- **Preserve:** Real-evidence-only rule; no invented testimonials, outcomes, portraits, screenshots, or metrics.

### F-07 — Text-only internal heroes carry excessive desktop whitespace

- **Priority:** P2
- **Affected page/section:** `/work/` and `/process/` intro heroes; similar but less severe patterns appear in some service/project heroes.
- **Current problem:** At 1440×950, a large empty band separates intro copy from project evidence or process content. On Work, project cards begin only near the bottom of the first viewport; on Process, stage content begins late despite the page’s practical purpose.
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/light/1440/work.jpg`; `test-results/impeccable/baseline/hosted/viewport/dark/1440/process.jpg`
- **Source:** `.section-showcase` spacing in `src/index.css:138-148`, `src/index.css:237-243`; usage in `src/pages/WorkPage.tsx:17-20` and `src/pages/ProcessPage.tsx:17-20`
- **Visitor impact:** Evidence and decision content feel slower to reach; pages appear sparser than they are.
- **Proposed correction:** Reduce desktop padding/min-height for text-only internal heroes by roughly 20–30% or introduce a meaningful visual anchor. Do not compress the protected homepage hero in the same way.
- **Recommended command:** `impeccable layout`
- **Implementation risk:** Low.
- **Evidence type:** Visually measured layout issue; degree of correction is a design judgement.
- **Preserve:** Editorial breathing room, split-head structure, and homepage spectacle.

### F-08 — Monolithic production bundle increases avoidable parse/startup cost

- **Priority:** P2
- **Affected page/section:** Global production frontend, especially internal pages that do not need the homepage scene.
- **Current problem:** `dist/assets/index-CG7mWFeI.js` measures **1,152,811 bytes raw** and about **304,613 bytes gzip** as a single bundle. All routes are statically imported in `src/App.tsx`. Hosted repeat transfer is still moderate and lab load timing is good, but internal pages download the same application bundle.
- **Evidence:** build artifact measurement; source inspection.
- **Source:** `src/App.tsx:7-18`; `src/components/HeroSculptureCanvas.tsx`; `dist/assets/index-CG7mWFeI.js`
- **Visitor impact:** Mobile parse/compile cost can delay interactivity, particularly for visitors entering internal pages that do not need Three.js/GSAP hero code.
- **Proposed correction:** Lazy-load Three.js/GSAP/homepage-only code and split internal routes. Consider fully suspending the render loop when hidden/offscreen. Preserve the sculpture and transition.
- **Recommended command:** `impeccable optimize`
- **Implementation risk:** Medium because the protected hero transition and asset-loading order must remain intact.
- **Evidence type:** Measured performance concern; end-user impact not yet proven by field data.
- **Preserve:** One-canvas Three.js sculpture, continuous Hero-to-Work transition, reduced-motion and no-WebGL fallbacks.

### F-09 — Important compound words break awkwardly

- **Priority:** P2
- **Affected page/section:** Services overview hero; TCM project detail hero; occasionally homepage/services headings at responsive widths.
- **Current problem:** “e-commerce” breaks as “e- / commerce” in the Services hero at desktop width; “TCM Praxis Weissenberger-Lu” breaks as “Weissenberger- / Lu”.
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/dark/1440/services.jpg`; `test-results/impeccable/baseline/local/fullpage/dark/1440/work__tcm-praxis-weissenberger-lu.jpg`
- **Source:** `src/pages/ServicesPage.tsx:97-105`; `src/pages/ProjectDetailPage.tsx:51-57`; `src/components/home/HeroAndWorkSection.tsx:280-288`
- **Visitor impact:** The otherwise precise typography loses polish in the most visible headings.
- **Proposed correction:** Use non-breaking hyphens or explicit break-safe spans, with small width/size adjustments where necessary.
- **Recommended command:** `impeccable typeset`
- **Implementation risk:** Low.
- **Evidence type:** Measured typography defect.
- **Preserve:** Inter Variable display voice, tight tracking, clamp scale, and blue accent line structure.

### F-10 — Repeated boxed compositions dilute scanning and decision-making

- **Priority:** P2
- **Affected page/section:** Homepage lower sections, Services overview, service detail pages, Process.
- **Current problem:** Many consecutive modules use the same split heading plus bordered tiles/rows. Content is useful, but equal visual weight makes it harder to distinguish scanning, comparison, and action levels. This is a subjective design assessment supported by long fullpage captures, not a measured defect.
- **Evidence:** `test-results/impeccable/baseline/local/fullpage/dark/1440/services.jpg`; `test-results/impeccable/baseline/local/fullpage/dark/1440/services__web-design.jpg`; `test-results/impeccable/baseline/local/fullpage/dark/1440/home.jpg`
- **Source:** repeated section composition across `src/pages/ServicesPage.tsx`, `src/pages/ServiceDetailPage.tsx`, `src/pages/ProcessPage.tsx`, and homepage sections.
- **Visitor impact:** Visitors must work harder to decide what matters first; secondary explanation competes with primary decisions.
- **Proposed correction:** Consolidate duplicate modules, reduce nested bordered containers, and create clearer scan/compare/act levels. Do not remove the rectangular hairline system; use it more selectively.
- **Recommended command:** `impeccable distill`
- **Implementation risk:** Medium because content consolidation can accidentally remove useful transparency.
- **Evidence type:** Subjective design preference supported by screenshots.
- **Preserve:** Zero-radius interface geometry, hairline construction, technical artwork, process transparency, and guide pricing.

### D-01 — PRD approval state conflicts with implemented Services sections

- **Priority:** P2
- **Affected page/section:** `/services/` connected-services and budget sections; documentation authority.
- **Current problem:** `docs/PRD.md` says “See how services work together” and “Budget and ongoing costs” are pending/not approved parts of the initial layout, while the current implementation renders them.
- **Evidence:** documentation comparison; visible sections in `test-results/impeccable/baseline/local/fullpage/dark/1440/services.jpg`
- **Source:** `docs/PRD.md:79-92`; `src/pages/ServicesPage.tsx:345-603`
- **Visitor impact:** Not directly visible as a UX defect, but future agents cannot tell whether these sections are approved design or accidental scope drift.
- **Proposed correction:** Owner decision required: either approve the sections and update the PRD status, or mark the implementation as provisional pending review.
- **Recommended command:** `impeccable document`
- **Implementation risk:** Low documentation risk; product-scope decision required.
- **Evidence type:** Measured documentation/implementation conflict.
- **Preserve:** Useful project history and the approved documentation authority order.

### F-11 — Homepage project previews use buttons for navigation

- **Priority:** P3
- **Affected page/section:** Homepage Hero-to-Work project cards.
- **Current problem:** Large project previews are `<button>` elements even though they navigate to project routes; separate caption arrow links duplicate the destination.
- **Evidence:** source inspection; visible cards in transition captures.
- **Source:** `src/components/home/HeroAndWorkSection.tsx:495-508`, `src/components/home/HeroAndWorkSection.tsx:557-565`
- **Visitor impact:** Link semantics are weaker; users lose normal link behaviours such as open-in-new-tab, and adjacent duplicate controls add noise for assistive technology.
- **Proposed correction:** Use one semantic anchor per project card/link region or make the image a real link and simplify the caption action without breaking the shared-element transition.
- **Recommended command:** `impeccable harden`
- **Implementation risk:** Low-medium because the GSAP shared-element layer depends on these elements.
- **Evidence type:** Measured implementation/standards issue.
- **Preserve:** Shared-element visual continuity and accessible project names.

### F-12 — No favicon or social share image is defined

- **Priority:** P3
- **Affected page/section:** Global document head.
- **Current problem:** `index.html` defines title, description, and basic Open Graph text but no favicon or `og:image`.
- **Evidence:** browser tab/source inspection.
- **Source:** `index.html:4-17`
- **Visitor impact:** Small credibility/polish loss in browser tabs, bookmarks, messaging apps, and social shares.
- **Proposed correction:** Add approved favicon and social-share artwork consistent with the brand system.
- **Recommended command:** `impeccable polish`
- **Implementation risk:** Low; asset approval required.
- **Evidence type:** Measured metadata/polish gap.
- **Preserve:** Existing concise metadata and route-specific title/description updates.

### F-13 — Accordion uses an undocumented 17px microstep

- **Priority:** P3
- **Affected page/section:** FAQ/accordion questions site-wide where the shared Accordion component is used.
- **Current problem:** The detector flags `1.0625rem` (17px) as outside the machine-readable type ramp. Navigation/wordmark detector hits are likely false positives because prose documentation allows their ranges or treats logotype as a component exception, but the accordion microstep is not explicitly documented.
- **Evidence:** deterministic detector output.
- **Source:** `src/components/Accordion.tsx:85`
- **Visitor impact:** No visible user harm measured; this is a system-consistency issue.
- **Proposed correction:** Either document 17px as an approved component microstep or align the accordion question size to an approved ramp value.
- **Recommended command:** `impeccable document`
- **Implementation risk:** Very low.
- **Evidence type:** Advisory consistency finding, low severity.
- **Preserve:** Accordion readability and the documented metadata/display hierarchy.

## 7. Recommended Impeccable commands

Recommended order, if approved later:

1. **`impeccable harden`** — enquiry delivery/receipt/error recovery plus modal dirty-state and focus management (F-02, F-04; also F-11 semantics if included).
2. **`impeccable clarify`** — unconfirmed career figures, proof/claim alignment, direct contact fallback wording, and evidence-pending language (F-01, F-06).
3. **`impeccable adapt`** — mobile contact ordering and tablet header structure (F-03, F-05).
4. **`impeccable layout`** — text-only Work/Process hero whitespace and selective footer density review (F-07).
5. **`impeccable typeset`** — non-breaking compound typography in high-visibility headings (F-09).
6. **`impeccable optimize`** — route/component code-splitting, lazy Three.js/GSAP loading, render-loop suspension review (F-08).
7. **`impeccable distill`** — reduce repeated equal-weight boxed modules while preserving transparent process/pricing content (F-10).
8. **`impeccable document`** — resolve D-01 and the 17px accordion token decision after owner direction (D-01, F-13).
9. **`impeccable polish`** — favicon/social artwork and final pre-launch pass after higher-priority corrections (F-12).

Do not run implementation commands until the backlog is approved.

## 8. Elements that should remain unchanged

- The Three.js homepage sculpture.
- The continuous Hero-to-Work shared-element transition.
- Real client screenshots in their original colours.
- The one-WebGL-canvas constraint.
- Reduced-motion, mobile, and no-WebGL fallbacks.
- Global semantic dark/light theme architecture.
- Inter Variable typography and Geist Mono metadata labels.
- Zero-radius rectangular interface geometry.
- 1px hairline construction and disciplined blue signal colour use.
- Unified 1760px site container and responsive gutters.
- The v1.9.1 responsive spacing categories as the normative spacing system.
- Five distinct service illustration families.
- Restrained particle-field artwork.
- Responsive Process connectors and the dedicated mobile timeline gutter.
- Guide-price disclaimers and transparent legal/privacy preview language.
- The decision not to fabricate founder portraits, testimonials, outcomes, booking screenshots, service evidence, or business details.
- Inline sentence links remaining text links.

## 9. Documentation corrections completed in Phase 1

Completed without touching website source:

- `docs/DEVELOPMENT-WORKFLOW.md` now records the approved reading order:
  1. `PRODUCT.md`
  2. root `DESIGN.md`
  3. `docs/PRD.md`
  4. `docs/Copy.md`
  5. `docs/DESIGN.md`
  6. `docs/DESIGN-SYSTEM.md`
  7. `docs/ARTWORK-SYSTEM.md`
  8. `docs/V1.9.1-VISUAL-REVIEW.md`
  9. `src/index.css` and current source as implementation evidence
- Historical docs now mark superseded instructions without deleting project history, covering:
  - retired `BlueRibbonBackdrop` artwork
  - previous fixed dark/light section bands
  - previous 1600px standard container
  - previous typography clamps
  - previous universal section spacing
  - old homepage anchor-based menu links
  - outdated service hero and service card layouts
- `docs/DESIGN-SYSTEM.md` now records the actual v1.9.1 responsive spacing values:
  - showcase `64/88/104/112/128px`
  - standard `56/72/88/96/96px`
  - compact `40/48/56/64/64px`
  - CTA `48/56/64/72/80px`
  - strip `24/28/32/36/40px`
- `--section-space` is documented as deprecated. Repository search found no active `var(--section-space)` usage in `src/` outside its own declarations; deletion remains future source cleanup and was not performed.
- `.impeccable/design.json` is recorded as derived metadata only; its tonal ramps and demonstration snippets do not authorise new production colours or components.

Not completed because owner decision is required:

- D-01: whether the implemented Services connected-services and budget sections are approved, which requires a PRD status update or explicit provisional marking.

## 10. Remaining questions and limitations

### Questions requiring owner direction

1. Should the career figures be removed, rewritten with exact career scope, or retained after confirmation?
2. What approved direct contact fallback should be visible before the enquiry backend exists?
3. Should the Services “connected services” and budget sections be retroactively approved in the PRD?
4. Is a founder portrait approved for future use? If yes, which asset?
5. Are any testimonials, booking-flow screenshots, outcome statements, e-commerce/AI/care examples, or service-level details approved?
6. What legal entity form, street address, email, UID/VAT details, hosting/DPA, retention period, and GDPR posture are confirmed?
7. Are French and German translations still planned for the next public release, or is English-only acceptable for launch?

### Review limitations

- Static screenshots cannot prove animation frame rate or perceived smoothness. The Hero-to-Work sequence was inspected at discrete scroll positions, not profiled with performance tooling.
- No Core Web Vitals/field-data measurement was performed. Bundle size is exact; hosted timing observations are single-machine lab evidence only.
- Contrast was calculated for core solid token pairs, not every transparent overlap or text-over-image case.
- Pixel-level dark/light diffing was not performed; parity evidence is structural.
- Focus order was source-inspected and partly probed, but a full keyboard accessibility audit was outside this critique’s scope.
- French/German usability could not be assessed because translations do not yet exist.
- The modal test used local preview data only; no real enquiry was transmitted because the current form implementation does not transmit data.
