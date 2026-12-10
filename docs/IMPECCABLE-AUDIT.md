# Agence 25 v1.9.1 — Impeccable Technical Audit

Date: 2026-12-10  
Scope: all 17 public routes plus the 404 fallback  
Local target: `http://localhost:3000/`  
Hosted target: `https://recca004.github.io/Agence-25-Website-Implementation/`  
Primary evidence: `test-results/impeccable/audit/technical-audit-report.json`

This audit is analysis-only. No website source, component, style, workflow, commit, push, or deployment change was made. Documentation-only corrections approved by the owner are recorded in section 10.

## 1. Audit health score

| # | Dimension | Score | Key finding |
|---|---|---:|---|
| 1 | Accessibility | 3/4 | Strong labels, landmarks, contrast, keyboard basics, reduced motion and focus visibility; enquiry modal focus can leave the dialog and dirty form state is lost. |
| 2 | Performance | 2/4 | Hosted repeat rendering is fast and CLS is good, but every route downloads the same 1.15 MB raw JS bundle containing Three.js/GSAP/homepage code. |
| 3 | Theming | 4/4 | Semantic dark/light tokens, correct `color-scheme`, theme persistence, and structural parity are strong. Hard-coded artwork hues are theme-branched functional artwork. |
| 4 | Responsive design | 3/4 | No overflow and strong mobile/reduced-motion fallbacks; 768px header gutter violation and mobile contact ordering remain. |
| 5 | Implementation integrity | 3/4 | Coherent product-specific implementation; detector output is mostly intentional-pattern noise, but test gates, modal semantics, bundle structure, and dependency hygiene need work. |
| **Total** |  | **15/20** | **Good — address weak dimensions before production launch** |

## 2. Executive summary

The implementation is technically disciplined. The audit found no missing alt text, no unlabeled form fields, no duplicate IDs, no heading-level skips, no horizontal overflow, no broken rendered images, no local page errors, and no local console errors across the 18-route rendered crawl.

The highest-value technical findings are:

1. **Test scripts do not enforce their own acceptance criteria.** They write failure data but exit 0 unless an exception occurs. The deployment workflow currently runs TypeScript and build only, not the Playwright acceptance gate.
2. **The production JavaScript bundle is monolithic.** Measured production output is one JS chunk of **1,152,758 bytes raw / about 302,159 bytes gzip**. Hosted internal pages with no canvas still transfer **307,373 bytes** of script.
3. **The enquiry modal is not a complete modal dialog.** Focus leaves `[role="dialog"]` after several Tab presses, and closing/reopening discards dirty input.
4. **The 768px header violates the intended gutter.** The CTA right edge is 764.53px in a 768px viewport, leaving only **3.47px** instead of the intended roughly 32px gutter.
5. **The enquiry form is honest about preview behavior but cannot create a real enquiry.** This remains a launch dependency rather than a visual defect.

## 3. Evidence inventory

### Runtime/audit evidence

- `test-results/impeccable/audit/technical-audit-report.json` — rendered crawl, forms, landmarks, headings, targets, modal, keyboard, theme, reduced-motion, WebGL, hosted resources.
- `test-results/impeccable/audit/link-audit-report.json` — corrected internal-link scan.
- `test-results/impeccable/audit/cls-font-report.json` — measured layout-shift and font-loading probe.
- `test-results/impeccable/audit/v191/v191-acceptance-report.json` — current v1.9.1 acceptance rerun.
- `test-results/impeccable/audit/v19/` — current boundary/form/link/zoom regression outputs.
- `test-results/impeccable/audit/build-sourcemap.log` — production build output and bundle-size warning.
- `test-results/impeccable/audit/build/assets/index-BL_B8-Nj.js.map` — sourcemap used for module composition analysis.
- `test-results/impeccable/audit/screenshots/` — audit screenshots, including modal reopen, reduced motion, WebGL-disabled, contact preview, and responsive header evidence.

### Important evidence caveat

The first version of the audit link scanner produced false hash failures because hash-only links were normalized to `/` and cached target pages were not handled correctly. The scanner was corrected and rerun. The corrected scan performs 329 rendered-link checks. The single reported failure is a scanner artifact on the intentional 404 fallback: the skip link points to `#main-content` on a non-canonical missing route, and the target exists in the rendered page. Therefore there is **no verified internal-link failure**.

## 4. Measured technical results

### Accessibility and semantics

Measured positives:

- Exactly one H1 on every crawled route.
- No heading-level skips detected.
- Header, nav, main, and footer landmarks present across routes.
- No duplicate IDs.
- No images missing `alt`.
- No unlabeled form inputs/selects/textareas.
- No buttons or links without accessible names in the rendered crawl.
- Approximate rendered contrast sampling found **0 violations** against 4.5:1 normal-text and 3:1 large-text thresholds.
- First Tab focuses the visible skip link with a measured `2px solid rgb(86, 196, 255)` outline.
- Mobile menu opens with keyboard Enter, closes with Escape, and returns focus to the trigger.
- Accordion keyboard activation toggles `aria-expanded` correctly.
- Required/optional form fields use labels, `aria-invalid`, and field-specific error text.
- Values are preserved after validation failure; a probe retained `Audit User`, `not-an-email`, and the draft message while showing `Please enter a valid email address.`

Measured defects:

- **Modal focus escape:** after opening the homepage enquiry modal, the initial focus is inside the dialog, but the measured Tab sequence moves from dialog controls to `BODY`, skip link, header navigation, and page CTAs while the modal remains open.
- **Modal dirty-state loss:** after filling name/message, pressing Escape, and reopening, both measured values are empty.
- Homepage project preview cards remain buttons used for navigation, with duplicate adjacent caption links.

### Reduced motion and WebGL fallback

Reduced-motion probe at 1440px measured:

- `canvasCount: 0`
- particle animation: `none`
- desktop moving layer: hidden
- work images: 4
- H1 visible

WebGL-disabled probe measured:

- no page errors
- no DOM canvas
- one H1
- core homepage copy remains readable

The WebGL-disabled `workImages` count is not evidence of missing work content: on desktop the project cards can live in the moving shared-card layer outside the static `#work` grid. The static content/copy fallback remains readable and the reduced-motion fallback explicitly shows four images.

### Responsive behavior

Measured home header/footer results:

| Width/theme | Overflow | Header height | Footer height | CTA right gap |
|---|---:|---:|---:|---:|
| 390 dark/light | none | 72px | 1167.47px | CTA hidden; mobile menu used |
| 768 dark/light | none | 72px | 759.19px | **3.47px** |
| 1024 dark/light | none | 72px | 492.59px | 40px |
| 1440 dark/light | none | 72px | 492.59px | 64px |

The 768px value confirms the tablet header defect. The footer is long on mobile but does not create overflow or a verified usability blocker.

### Forms and error handling

The shared enquiry form has strong local validation structure:

- labels present for all fields;
- appropriate `autocomplete` values on name/email/company/website fields;
- invalid submit produces field-specific errors and preserves input;
- submit state is disabled during local validation;
- the preview result uses `role="status"`/`aria-live="polite"`;
- the UI explicitly says enquiries are not sent.

Technical limitations:

- no network submission exists;
- no server-side validation, receipt, retry, spam protection, or production error recovery exists;
- the button label still uses send/enquiry language even though no enquiry is transmitted;
- modal closure discards form state.

### Metadata and document head

Measured positives:

- Every route updates title and meta description.
- Basic Open Graph title/description/type are present.
- Privacy and legal routes receive `noindex, nofollow` in the rendered app.
- GitHub Pages preview HTML also intentionally adds noindex metadata.

Gaps:

- no favicon;
- no `og:image`;
- no canonical/social image validation exists;
- route metadata is client-rendered, so static HTML route entry points do not contain route-specific titles/descriptions before React runs. This is acceptable for a preview but limiting for production SEO/social sharing.

## 5. Performance investigation

### Bundle measurement

A production sourcemap build wrote:

- JS: **1,152,758 bytes raw**
- JS gzip measured locally: **about 302,159 bytes**
- CSS: **47.87 kB raw / 9.75 kB gzip**
- JS chunks: **1**

Vite emitted the expected warning that the chunk exceeds 500 kB after minification.

Sourcemap source-content composition is approximate but unambiguous:

| Group | Source bytes | Share of source content |
|---|---:|---:|
| Three.js | 2,138,622 | 59.8% |
| React/runtime | 665,013 | 18.6% |
| GSAP | 377,999 | 10.6% |
| All page source | 152,543 | 4.3% |
| Other app source | 122,803 | 3.4% |
| Homepage/sculpture source | 76,812 | 2.1% |
| lucide-react | 23,187 | 0.6% |
| artwork source | 21,220 | 0.6% |

`src/App.tsx:7-18` statically imports every page. `HomePage` statically reaches the GSAP Hero-to-Work implementation, and the homepage sculpture reaches Three.js. Therefore internal pages cannot avoid parsing the same bundle.

### Hosted network evidence

Hosted repeat probes measured the same script cost on every tested route:

| Route | Script transfer | Script decoded | Total transfer | FCP in probe |
|---|---:|---:|---:|---:|
| `/` | 307,373 B | 1,152,811 B | 575,118 B | 4,288ms in one noisy cold probe |
| `/services/` | 307,373 B | 1,152,811 B | 465,466 B | 396ms |
| `/services/e-commerce/` | 307,373 B | 1,152,811 B | 389,320 B | 348ms |
| `/work/` | 307,373 B | 1,152,811 B | 575,118 B | 364ms |
| `/contact/` | 307,373 B | 1,152,811 B | 389,320 B | 328ms |

This is measured evidence that internal pages download the same compressed script even when they do not use the homepage WebGL/GSAP experience. It is not proof of poor field performance: repeat lab timings are fast, hosting compression works, images are small, and the browser cache helps repeat navigation. The risk is avoidable mobile parse/compile/startup cost and poor scalability as the site grows.

### Images, fonts, and layout shift

- Four project images are already small WebP files, about 29–75 kB each.
- Rendered images have descriptive alt text and valid intrinsic resources.
- Images report `loading=auto`; lazy loading is not used. Because total image weight is low, this is a minor optimization rather than a major defect.
- Only the Latin Inter and Geist Mono variable font subsets transferred in the hosted probe: about 48.6 kB + 23.4 kB. Other unicode subsets are present but not loaded.
- Measured CLS is good:
  - home **0.0370**
  - `/services/e-commerce/` **0.00096**
  - `/contact/` **0.00221**
  - `/work/` **0.00248**
- The homepage shift happens late in the loading sequence around the hero visual area. It remains below the common 0.1 good threshold but is worth reducing when the hero is optimized.

### Animation lifecycle

Positive implementation facts:

- GSAP timeline context is reverted on cleanup.
- ResizeObserver and orientation listener are disconnected/removed.
- Three.js geometries, materials, textures, render target, renderer, observers, and listeners are disposed.
- The render loop skips drawing when the canvas is offscreen or the tab is hidden.
- Reduced motion prevents the WebGL scene and desktop moving-card layer from activating.

Remaining efficiency concern:

- The Three.js loop continues scheduling frames even when offscreen; it merely skips the render work. Fully suspending callback scheduling when hidden/offscreen would reduce unnecessary main-thread work, but this is secondary to bundle splitting.

## 6. Safe route-based loading strategy

Recommended future strategy, preserving the approved sculpture and Hero-to-Work transition:

1. Convert route pages to lazy imports with `React.lazy`/`Suspense` or an equivalent small route-level split.
2. Keep the home shell and critical above-the-fold copy in the initial route chunk.
3. Dynamically import `HeroAndWorkSection` and/or `HeroSculptureCanvas` only on the homepage.
4. Dynamically import Three.js inside the sculpture module or a dedicated `loadHeroSculpture()` function.
5. Dynamically import GSAP/ScrollTrigger only when desktop interactive conditions are true: `min-width:1024px` and no reduced-motion preference.
6. Serve a static poster/aura immediately; upgrade to WebGL when the heavy chunk arrives.
7. Preserve the existing reduced-motion/mobile/no-WebGL fallbacks exactly.
8. Verify the shared-element transition with the existing v1.9.1 acceptance measurements after implementation.

Expected outcome to verify, not assume: internal routes should no longer download the Three.js/GSAP chunks; the homepage should load them only when needed. The improvement must be measured with the same hosted resource probe before/after.

## 7. Automated test-quality review

### Current result

- `npm run lint` / TypeScript check: exit **0**.
- Current v1.9.1 acceptance rerun: exit **0**, all summary criteria pass.
- Boundary check: exit **0**.
- Form regression: exit **0**, confirmation visible.
- Link regression: exit **0**, 20 unique internal hrefs, zero failures.
- Zoom layout check: exit **0**, pass true.

### Gate defect

The scripts calculate failures but do not assert them. Examples:

- `tests/v1.9.1/v191-acceptance.cjs` builds `R.summary` with fields such as `homepageOverflowFailures`, `routeOverflowFailures`, `desktopAlignmentPass`, and `errors`, writes the report, prints it, and then exits normally.
- `tests/v1.9/final-acceptance.cjs` similarly writes `overflowFailures`, `routeFailures`, and error counts without a process-level assertion.
- `form-regression-check.cjs` writes `confirmationVisible` without exiting nonzero when false.
- `link-regression-check.cjs` calculates `failures` without exiting nonzero when non-empty.
- `zoom-layout-check.cjs` writes `pass` without using it as an exit condition.

The only nonzero path is an unexpected exception. This means a script can visibly report failed acceptance criteria while CI/deploy continues.

### Deployment-gate recommendation

Create a single required gate, conceptually:

```text
lint/typecheck
production GitHub Pages build
v1.9.1 acceptance assertions
link regression assertions
form regression assertions
```

Each script should export or print a machine-readable summary and end with explicit logic equivalent to:

```js
const failures = collectFailures(summary);
if (failures.length > 0) {
  console.error('Acceptance gate failed:', failures);
  process.exit(1);
}
```

The GitHub Pages workflow should run the gate before `upload-pages-artifact`. Browser-dependent checks may need a local static preview server in CI. Keep smoke/probe scripts that are informational separate from required release gates.

## 8. GitHub Pages compatibility

Measured/verified:

- `scripts/prepare-pages-preview.mjs` prepares all 17 route entry files, `404.html`, `.nojekyll`, and validates the four project images.
- Current `dist/` contains route entry files for all public routes plus `404.html`.
- Hosted spot checks returned 200 for home, service detail, and project detail routes.
- Hosted missing route returned a real **404**.
- No private `docs`, `.env`, or AI Studio asset paths are allowed in the preview build by the preparation script.

Caveat:

- The workflow currently runs lint and build but does not run the browser acceptance/regression gate.

## 9. Dependency, token, and code hygiene

### Unused or suspicious dependencies

No source/script/test import was found for:

- `@google/genai`
- `dotenv`
- `express`
- `motion`

The `motion` text matches are `prefers-reduced-motion` strings, not imports of the `motion` package. These should be verified against any external tooling not visible in this repository before removal. `@types/express` becomes irrelevant if `express` is removed.

### CSS/source cleanup candidates

Direct source search did not find current TS/TSX usage for:

- `.container-agence`
- `.editorial-grid`
- `.section-header`

`section-strip` is documented as reserved for future compact strips, so it should not be deleted without a design-system decision. `service-illustration-hero` is generated dynamically through `service-illustration-${size}` and is a false positive in naïve unused-class scans.

### Tokens and theming

The core interface consistently uses semantic CSS variables. Hard-coded hex values inside artwork components are theme-branched functional artwork palette constants, not evidence of broken theming. Structural dark/light parity and `color-scheme` are correct in the measured probes.

## 10. Documentation corrections completed

Approved documentation-only corrections were applied before the audit analysis:

- `docs/PRD.md` now records that “See how services work together” and “Budget and ongoing costs” are approved and retained in the current Services overview.
- `docs/Copy.md` section status labels for those two sections were corrected from pending to approved while preserving the original context.
- `docs/DESIGN.md` section status labels and future-design boundary notes were corrected likewise.
- A repository search found no remaining literal incorrect `v1.1` / `V1.1` reference requiring correction.

No career figures were added to documentation. Existing unconfirmed figures remain documented in `PRODUCT.md` as pending/unconfirmed owner-reported context.

## 11. Positive findings to preserve

- Strong semantic structure and exactly one H1 per route.
- Visible keyboard focus and functional skip link.
- Good form labeling, validation copy, autocomplete, and invalid-state preservation.
- Excellent reduced-motion behavior.
- Real WebGL fallback without page errors.
- Strong theme architecture and persistence.
- Responsive no-overflow record across current and prior test matrices.
- Small optimized project images and unicode-range font loading.
- Good measured CLS.
- Robust GitHub Pages route preparation.
- Real internal-link integrity.
- Detailed technical artwork and intentional product-specific visual system.

## 12. Audit limitations

- Accessibility was audited through DOM, source, keyboard probes, computed styles, and approximate contrast sampling; it was not a full screen-reader or axe-core audit.
- Contrast sampling cannot perfectly account for text over transparent images/canvas.
- Hosted timings are single-machine lab evidence, not Core Web Vitals field data.
- Sourcemap group sizes are source-content composition estimates, not exact minified byte attribution.
- Touch gestures were not tested on a physical device; no custom drag controls requiring touch-gesture validation were found.
- No backend exists to test real enquiry delivery, server errors, retries, or spam protection.
- Dependency usage was checked inside this repository; external AI Studio or unpublished tooling references cannot be ruled out here.
