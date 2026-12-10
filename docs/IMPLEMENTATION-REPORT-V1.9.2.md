# Agence 25 — v1.9.2 Implementation Report

Date: 10 December 2026  
Branch: `feature/v1.9-artwork-system`  
Target version: v1.9.2  
Scope: approved Impeccable cleanup, reliability, responsive, accessibility, performance and documentation backlog. This was a refinement phase, not a redesign.

## 1. Backlog accounting correction

The approved improvement-plan summary originally reported 21 items, but the detailed approved backlog contains **24 discrete `IMP-*` entries**. That arithmetic inconsistency is corrected in `docs/IMPECCABLE-IMPROVEMENT-PLAN.md`. All 24 entries are tracked below; none were silently dropped.

## 2. Backlog status

| ID | Status | Evidence / reason |
|---|---|---|
| IMP-A01 — compound-word breaks | Implemented and verified | `e‑commerce` uses a non-breaking hyphen in the Services hero; project detail titles replace ASCII hyphens with non-breaking hyphens. Acceptance route scans found no overflow. |
| IMP-A02 — text-only internal hero whitespace | Implemented and verified | Work/Process heroes use reduced showcase spacing and split-head compositions; 1440px screenshots inspected. |
| IMP-A03 — repetitive boxed compositions | Implemented but partially verified | Services/detail compositions were selectively opened and refined while preserving useful comparison cards and approved content. Final broad visual review remains owner review. |
| IMP-A04 — favicon/social artwork | Implemented and verified | `public/favicon.svg`, `public/og-image.png`, theme color and Open Graph metadata are included in production `dist` output with GitHub Pages base paths. |
| IMP-A05 — 17px accordion size | Implemented and verified | The 17px accordion question size is retained as an approved component-level exception and documented in `DESIGN.md` and `docs/DESIGN-SYSTEM.md`. |
| IMP-A06 — detector stragglers | Implemented and verified | Final rendered detector straggler advisories were manually reviewed. They are intentional editorial wrapping at sampled widths, not verified defects. |
| IMP-B01 — mobile Contact ordering | Implemented and verified | Contact heading/introduction/form precede explanatory content in DOM and visual order; the first input is inside the first mobile viewport at tested widths. |
| IMP-B02 — 768px tablet header | Implemented and verified | Compact navigation is active below 1024px; acceptance probes at 767/768/820/1023/1024/1100 verify gutter, menu mode and no header overflow. |
| IMP-B03 — mobile footer density | Implemented and verified | Reviewed at 390/768/1440. No horizontal overflow and no target below the 24px minimum; mobile footer links retain 44px minimum height. No structural reduction was made because the footer is a complete sitemap rather than primary task content. Evidence: `test-results/v1.9.2/footer-review.json`. |
| IMP-C01 — enquiry modal safety | Implemented and verified | Dialog role/name, initial focus, trap, restoration, Escape/backdrop behavior, background interaction prevention, in-memory state preservation, validation preservation and keyboard sequence are covered by the acceptance gate/audit. No personal enquiry data is written to browser storage. |
| IMP-C02 — project link semantics | Implemented and verified | Homepage moving/static project previews are anchors with real `href` values and single focus targets. |
| IMP-C03 — real acceptance gate | Implemented and verified | `tests/v1.9.2/acceptance-gate.cjs` asserts route inventory, statuses, themes, overflow, images, career-figure removal, modal behavior, mobile contact order, tablet header, links/hash targets, history, animation, reduced motion and process inventory; it exits nonzero on failure. Controlled self-test failure was verified during development. GitHub Pages workflow runs it before artifact upload. |
| IMP-C04 — language/mobile menu semantics | Implemented and verified | The language popover no longer uses misleading menu/menuitemradio semantics; the mobile disclosure is not mislabeled as a modal dialog; mobile nav active state uses `aria-current`. |
| IMP-D01 — route-based code splitting | Implemented and verified | All pages are React lazy routes. Internal direct visits do not load the `HomePage` chunk. Before: one 1,152,758-byte JS chunk (~302,159 bytes gzip). After: shared index chunk 294.48 kB raw (~89.33 kB gzip) plus small route chunks; the 724.69 kB raw `HomePage` chunk (~195.68 kB gzip) loads only for the homepage. |
| IMP-D02 — hidden/offscreen animation scheduling | Implemented and verified | The WebGL render loop now suspends scheduling while hidden or offscreen and resumes through visibility/intersection events. Existing cleanup/disposal remains intact. |
| IMP-D03 — image loading/decoding hints | Implemented and verified | Selective below-fold project imagery uses `loading="lazy"` and `decoding="async"`; primary/hero imagery remains eager. |
| IMP-D04 — unused dependencies | Implemented and verified | Removed after source verification: `@google/genai`, `dotenv`, `express`, `motion`, `@types/express`. `lint` and production build pass with the reduced lockfile. |
| IMP-D05 — legacy/reserved CSS cleanup | Implemented and verified | Removed `--section-space`, `.container-agence`, `.section-header`, `.editorial-grid` after confirming no active implementation usage. Documentation corrected. |
| IMP-E01 — unconfirmed career figures | Implemented and verified | `100+`, `60+`, `20+ websites maintained`, and `5 countries` are absent from rendered public pages; acceptance scans assert their absence. They remain internal pending confirmation. |
| IMP-E02 — preview enquiry clarity | Implemented and verified | Submit copy is `Check enquiry details`; modal/page copy states that validation is local and no enquiry is sent. The local summary says `Preview details checked` and `No enquiry has been transmitted`. No invented email/phone fallback was added. |
| IMP-E03 — real enquiry delivery | Deferred with reason | Requires owner-approved production backend, credentials, spam protection, receipt/retry behavior, hosting/DPA and privacy decisions. Explicitly outside this implementation phase. |
| IMP-E04 — legal/privacy production details | Blocked by owner dependency | Requires verified legal entity, address, direct contact details, register/UID/VAT, hosting/DPA, retention and GDPR scope. |
| IMP-E05 — approved real proof | Blocked by owner dependency | Requires approved testimonials, founder portrait, service-specific evidence, booking/e-commerce/AI/maintenance proof. Nothing was fabricated. |
| IMP-E06 — language/translation launch strategy | Deferred with reason | Current preview remains English-only with French/German marked as coming soon. Publishing translations requires approved real translations and an owner launch decision. |

## 3. Main implementation decisions

- Preserved the approved Technical Editorial identity and all locked visual/artwork requirements.
- Treated refinement as targeted correction rather than redesign: no palette, typeface, radius, container, theme or route architecture replacement.
- Kept proof absence visible as absence. No invented proof, testimonials, metrics, client outcomes, founder photography, live-form success or contact fallback was introduced.
- Chose route-level lazy loading rather than removing or weakening the Three.js/GSAP homepage experience.
- Used one authoritative acceptance gate instead of relying on older diagnostic scripts that could print failures while exiting zero.
- Documented narrow intentional typography exceptions instead of suppressing detector findings.

## 4. Performance evidence

Measured with `tests/v1.9.2/performance-probe.cjs` against the production static build. The local static server does not gzip responses, so transfer values below are close to uncompressed bytes; gzip values are measured directly from built assets.

| Route | Script transfer | Decoded JS | Chunks | Canvas | CLS |
|---|---:|---:|---:|---:|---:|
| `/` | 1,047,954 bytes | 1,044,954 bytes | 10 | 1 | 0 |
| `/contact/` | 301,090 bytes | 299,590 bytes | 5 | 0 | 0 |
| `/services/e-commerce/` | 331,578 bytes | 329,478 bytes | 7 | 0 | 0 |
| `/work/` | 300,093 bytes | 299,493 bytes | 2 | 0 | 0 |

Before splitting, every route loaded the same 1,152,758-byte raw JavaScript bundle (about 302,159 bytes gzip). After splitting, internal first visits load roughly 300–331 KB decoded JS rather than 1.15 MB decoded JS, and do not load the `HomePage` chunk. The homepage intentionally still loads the artwork/animation chunk.

Evidence: `test-results/v1.9.2/performance-probe.json`.

## 5. Reliability and browser evidence

Evidence directory: `test-results/v1.9.2/`.

Committed reproducible scripts:

- `tests/v1.9.2/acceptance-gate.cjs`
- `tests/v1.9.2/performance-probe.cjs`
- `tests/v1.9.2/static-server.cjs`

Key local evidence artifacts:

- `acceptance-gate-report.json`
- `performance-probe.json`
- `footer-review.json`
- final detector JSON files
- final audit report and screenshots under `final-audit/`
- screenshot matrix excerpts under `screenshots/`

The acceptance matrix covers all 17 routes plus the 404 fallback in dark/light themes; homepage widths from 320 through 3440px; modal keyboard behavior; contact ordering at mobile widths; tablet header boundaries; internal links and hash targets; browser reload/back/forward; forward/reverse Hero-to-Work movement; reduced-motion fallback; and process-node inventory.

## 6. Final detector classification

Source detector final result: **0 findings** after documenting the approved component-level type sizes.

Representative rendered detector output still reports intentional/advisory patterns:

- `hero-eyebrow-chip` — intentional Technical Editorial kicker system.
- `kicker-above-heading` — intentional editorial metadata system.
- `numbered-section-labels` — intentional process/editorial architecture.
- `shape-assembled-illustration` — intentional approved artwork system.
- `straggler` — reviewed typographic wrapping advisory; not an automatic defect.

A final Contact-page `skipped-heading` detector finding was a real defect caused by mobile reordering and was corrected by making the Contact form heading an H2. No detector rule was suppressed.

## 7. Final review scores

Baseline scores from the approved audit were: design critique **28/40**, technical audit **15/20**, detector **116 raw records** across duplicated local/hosted target scans.

Final consolidated review scores, using the same dimensions and measured evidence:

- Design critique: **31/40 — Good**. Improvements: clearer enquiry truth, better mobile task order, less cramped tablet header, reduced boxed repetition, improved type control, metadata/favicon completion. Remaining limitations: no approved proof assets/testimonials/founder portrait; several service-composition decisions remain owner visual-review items; language strategy unresolved.
- Technical audit: **17/20 — Good**. Accessibility **3/4**, performance **3/4**, theming **4/4**, responsive **3/4**, implementation integrity **4/4**. Performance improved materially on internal routes but the homepage remains intentionally heavy due to the approved Three.js/GSAP artwork. This is not a claim of full WCAG compliance or production readiness.
- Detector: source scan **0 findings**; representative rendered scans still contain the intentional/advisory brand-pattern records described above. Counts are not directly comparable to the original 116 because the final scan used a smaller representative target set rather than duplicated local+hosted full matrix.

## 8. Documentation authority updates

Updated or corrected:

- `PRODUCT.md` and root `DESIGN.md` remain the product/design authority.
- `.impeccable/design.json` remains derived metadata, not independent authority.
- `docs/PRD.md` and `docs/Copy.md` now correctly record the connected-services and budget sections as approved.
- `docs/DESIGN-SYSTEM.md` now reflects removed legacy CSS tokens/classes and approved component-level type exceptions.
- `docs/DEVELOPMENT-WORKFLOW.md` now makes the v1.9.2 acceptance gate the authoritative browser gate and documents the CI behavior.
- `docs/IMPLEMENTATION-STATUS.md` and `docs/CHANGELOG.md` now carry v1.9.2 status/history.

## 9. Remaining owner dependencies and production blockers

1. Real enquiry delivery/backend/spam protection/receipt/retry behavior.
2. Verified legal entity, registered address, direct email/phone, commercial register/UID/VAT status.
3. Hosting/DPA, retention, processor and GDPR decisions.
4. Approved direct contact fallback if it should be public.
5. Approved testimonials, founder portrait, service-specific proof imagery/results.
6. Confirmed career figures if they are to be restored.
7. Approved French/German translations and language launch strategy.
8. Final owner visual approval of the deployed v1.9.2 preview.

## 10. Validation commands

Commands used locally (npm equivalents because `bun` is not on PATH in the local Git Bash shell):

```bash
npm run lint
npm run build:gh-pages
GATE_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ npm run test:acceptance
PERF_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ npm run test:performance
node tests/impeccable/technical-audit.cjs
<impeccable-install>/scripts/impeccable.cmd detect --json src
```

CI uses Bun as required:

```bash
bun install --frozen-lockfile
bun run lint
bunx playwright install --with-deps chromium
bun run build --base <pages-base>
bun scripts/prepare-pages-preview.mjs
GATE_BASE_URL=http://localhost:3000/Agence-25-Website-Implementation/ bun run test:acceptance
```


## 11. GitHub deployment and hosted verification

Final deployment branch: `feature/v1.9-artwork-system` (not merged to `main`; not published to `agence25.com`).

Relevant commits:

- Implementation commit: `2b8a7d0047dd731d5c74cc932c114246d43cb950` — `feat: implement v1.9.2 impeccable design refinements and performance improvements`
- Deployed test-stability commit: `720e71fed12203b945a4a4e0ab75658718bda2b1` — `test: stabilize lazy hash assertions in CI`

The first automatically triggered Pages run correctly failed because the new acceptance gate detected a lazy hash-target timing failure in CI (`/Agence-25-Website-Implementation/#faq`). The assertion was not bypassed; the test was corrected to wait long enough for the lazy homepage route to render, the local gate was rerun successfully, and the workflow was manually dispatched for the fixed branch head.

Successful GitHub Actions run:

- <https://github.com/recca004/Agence-25-Website-Implementation/actions/runs/48464458722>
- Build: success
- Mandatory acceptance gate: success
- Pages artifact upload: success
- GitHub Pages deployment: success

Verified hosted preview:

- <https://recca004.github.io/Agence-25-Website-Implementation/>
- Commit verified by deployment run: `720e71fed12203b945a4a4e0ab75658718bda2b1`
- Commit URL: <https://github.com/recca004/Agence-25-Website-Implementation/commit/720e71fed12203b945a4a4e0ab75658718bda2b1>

Hosted HTTP checks:

| Target | Result |
|---|---:|
| `/` | 200 |
| `/work/` | 200 |
| `/services/e-commerce/` | 200 |
| `/contact/` | 200 |
| `/missing-verification-route/` | 404 |
| `/favicon.svg` | 200 |
| `/og-image.png` | 200 |

Hosted acceptance result:

- `GATE_BASE_URL=https://recca004.github.io/Agence-25-Website-Implementation/ npm run test:acceptance` exited **0**.
- Final result: `pass: true`, `failureCount: 0`, `failures: []`.
- Coverage included all 17 routes plus the 404 fallback, dark/light route probes, the 17-width homepage overflow matrix, internal links/hash targets, browser history behavior, four moving project previews, forward/reverse Hero-to-Work restoration, reduced-motion fallback, five process nodes, console errors and page errors.

Hosted performance probe:

| Route | Script transfer | Encoded script | Decoded script | Chunks | Canvas | CLS |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 297,583 bytes | 294,583 bytes | 1,044,954 bytes | 10 | 1 | 0 |
| `/contact/` | 93,011 bytes | 91,511 bytes | 299,590 bytes | 5 | 0 | 0 |
| `/services/e-commerce/` | 100,880 bytes | 98,780 bytes | 329,478 bytes | 7 | 0 | 0 |
| `/work/` | 91,481 bytes | 90,881 bytes | 299,493 bytes | 2 | 0 | 0 |

Devin Playwright MCP hosted observations:

- Dark homepage exposes `data-theme="dark"`, one WebGL canvas, four project previews, no `100+`/`60+` career figures, no Impeccable/live-mode tooling and zero horizontal overflow.
- Theme toggle exposes `data-theme="light"` with the expected light surface color.
- Contact exposes the form in the first viewport, explicit preview wording and the submit label `Check enquiry details`.
- Hosted browser console showed **0 errors**; there is one non-blocking upstream Three.js `Clock` deprecation warning from the approved artwork bundle.

Final local technical audit evidence:

- 18 route entries audited (17 routes plus missing-route fallback).
- Page errors: 0.
- Unlabeled fields: 0.
- Missing alt text: 0.
- Approximate contrast violations: 0.
- Modal focus did not leave the dialog; dirty values survived close/reopen.
- Internal link failures: none.
- Reduced-motion fallback: no canvas and four static project previews.
- WebGL-disabled fallback: no canvas, one visible H1 and no page errors.
- The single console-error record is the expected HTTP 404 resource response while intentionally auditing the missing route.

Final generated evidence is stored locally under `test-results/v1.9.2/`, including `hosted-verification.json`, `acceptance-gate-report.json`, `performance-probe.json`, detector JSON, final-audit reports and hosted screenshot matrices. Evidence artifacts are intentionally excluded from git.
