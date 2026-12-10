# Agence 25 v1.9.1 — Combined Impeccable Improvement Plan

Date: 2026-12-10  
Status: proposed backlog for owner approval — **no implementation has been started**

Inputs combined here:

- `docs/IMPECCABLE-CRITIQUE.md`
- `docs/IMPECCABLE-AUDIT.md`
- `docs/IMPECCABLE-DETECT.md`
- v1.9/v1.9.1 acceptance and regression reports
- rendered browser evidence under `test-results/impeccable/`

Duplicate findings are merged. Detector findings that are intentional brand patterns are not converted into work. The approved Technical Editorial identity, Three.js sculpture, continuous Hero-to-Work transition, service illustrations, rectangular geometry, hairlines, themes, and real-evidence constraint must remain intact.

## 1. Owner decisions incorporated

- P0 launch blockers come first, followed by P1 usability defects.
- Unconfirmed career figures will be **hidden** during the future implementation phase.
- The career figures remain in internal documentation only as pending/unconfirmed owner-reported context.
- Live enquiry delivery remains a separate pre-launch integration task.
- The Services overview connected-services and budget sections were previously approved and remain in scope.
- `docs/PRD.md`, `docs/Copy.md`, and `docs/DESIGN.md` were corrected for that approval status during the audit phase.
- No literal incorrect `v1.1` reference was found in the repository during the audit search.

## 2. Priority summary

Counting note (corrected in v1.9.2): the original summary arithmetic said 21 items, but the approved detailed backlog contains 24 discrete `IMP-*` entries. The implementation report therefore tracks all 24 IDs rather than silently dropping the three uncounted entries.

| Priority | Count | Meaning in this plan |
|---|---:|---|
| P0 | 4 | Must be resolved or consciously accepted before public production launch. |
| P1 | 6 | Major usability, accessibility, reliability, performance, or credibility improvements. |
| P2 | 5 | Useful refinement and cleanup after major defects. |
| P3 | 9 | Optional polish or hygiene; do not let these displace P0/P1. |

## 3. Recommended implementation order

This order respects the owner’s decision but keeps dependencies explicit:

1. **Backlog approval and content decisions first** — confirm exact copy/fallback contact/legal/proof assets.
2. **P0 truth blockers** — IMP-E01, IMP-E02; schedule IMP-E03 and IMP-E04 as launch dependencies.
3. **P1 usability/reliability** — IMP-B01, IMP-B02, IMP-C01, IMP-C04.
4. **P1 performance** — IMP-D01 after the protected hero acceptance baseline is understood.
5. **P1 credibility** — IMP-E05 when real approved evidence exists.
6. **P2 refinement/performance cleanup** — design/layout/typography/dependency cleanup.
7. **P3 polish** — only after release-critical work is stable.
8. **Final pass** — rerun acceptance, audit, detector, and `impeccable polish` before launch.

---

# A. Design cleanup and refinement

## IMP-A01 — Correct high-visibility compound-word breaks

- **Priority:** P2
- **Affected pages:** Services overview; TCM project detail; occasionally other clamped headings near breakpoints.
- **Source files:** `src/pages/ServicesPage.tsx:97-105`; `src/pages/ProjectDetailPage.tsx:51-57`; `src/components/home/HeroAndWorkSection.tsx:280-288`
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/dark/1440/services.jpg`; `test-results/impeccable/baseline/local/fullpage/dark/1440/work__tcm-praxis-weissenberger-lu.jpg`
- **Proposed correction:** use non-breaking hyphens or explicit break-safe spans, with small width/size adjustments where needed.
- **Recommended command:** `/impeccable typeset`
- **Implementation risk:** Low.
- **Required dependencies:** None.
- **Acceptance criteria:** `e-commerce` and `Weissenberger-Lu` do not split after the hyphen at 390/768/1024/1280/1440/1920 in either theme; no horizontal overflow or clipped heading is introduced.
- **Owner approval requirements:** None beyond normal visual review.

## IMP-A02 — Reduce excessive whitespace in text-only internal heroes

- **Priority:** P2
- **Affected pages:** `/work/`, `/process/`; review service/project heroes after the first change.
- **Source files:** `src/index.css:138-148`, `src/index.css:237-243`; `src/pages/WorkPage.tsx:17-20`; `src/pages/ProcessPage.tsx:17-20`
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/light/1440/work.jpg`; `test-results/impeccable/baseline/hosted/viewport/dark/1440/process.jpg`
- **Proposed correction:** reduce desktop padding/min-height for text-only internal heroes by roughly 20–30% or add a meaningful visual anchor. Do not apply the same compression to the protected homepage hero.
- **Recommended command:** `/impeccable layout`
- **Implementation risk:** Low.
- **Required dependencies:** None.
- **Acceptance criteria:** at 1440×950, first meaningful project/process content is visible earlier; editorial breathing room remains; no regression to mobile spacing or protected homepage proportions.
- **Owner approval requirements:** Visual review of Work and Process before generalizing the pattern.

## IMP-A03 — Reduce repetitive equal-weight boxed compositions selectively

- **Priority:** P2
- **Affected pages:** homepage lower sections, Services overview, service detail pages, Process.
- **Source files:** `src/pages/ServicesPage.tsx`; `src/pages/ServiceDetailPage.tsx`; `src/pages/ProcessPage.tsx`; homepage section components.
- **Evidence:** `test-results/impeccable/baseline/local/fullpage/dark/1440/services.jpg`; `test-results/impeccable/baseline/local/fullpage/dark/1440/services__web-design.jpg`; detector `kicker-above-heading` volume in `docs/IMPECCABLE-DETECT.md`
- **Proposed correction:** consolidate duplicate modules, reduce nested bordered containers, and create clearer scan/compare/act levels. Use hairlines more selectively without abandoning rectangular geometry.
- **Recommended command:** `/impeccable distill`
- **Implementation risk:** Medium because useful pricing/process transparency must not be removed.
- **Required dependencies:** Owner-approved content hierarchy decision.
- **Acceptance criteria:** no approved content is silently removed; primary decision points become easier to scan in side-by-side captures; detector brand-pattern findings remain classified as intentional; zero horizontal overflow.
- **Owner approval requirements:** Required before removing or consolidating copy-heavy sections.

## IMP-A04 — Add approved favicon and social-share artwork

- **Priority:** P3
- **Affected pages:** all routes.
- **Source files:** `index.html:4-17`; future public assets.
- **Evidence:** audit metadata crawl; critique F-12.
- **Proposed correction:** create/add a favicon and `og:image` consistent with the Technical Editorial system; validate sharing output.
- **Recommended command:** `/impeccable polish`
- **Implementation risk:** Low technically; asset approval is the dependency.
- **Required dependencies:** Approved brand artwork/export assets.
- **Acceptance criteria:** browser tab/bookmark icon visible; social-debugger or equivalent metadata inspection shows the image; no private or misleading artwork.
- **Owner approval requirements:** Required for final artwork.

## IMP-A05 — Resolve the 17px accordion type-token decision

- **Priority:** P3
- **Affected pages:** pages using shared accordion/FAQ components.
- **Source files:** `src/components/Accordion.tsx:85`; `DESIGN.md`; `docs/DESIGN-SYSTEM.md`
- **Evidence:** `test-results/impeccable/detect/src.json`
- **Proposed correction:** either document `1.0625rem` as an approved component microstep or change the accordion question size to an existing ramp value.
- **Recommended command:** `/impeccable document`
- **Implementation risk:** Very low.
- **Required dependencies:** None.
- **Acceptance criteria:** detector output either no longer flags the accordion or the value is explicitly documented as an approved exception; visual rhythm remains unchanged or improves.
- **Owner approval requirements:** Design-system decision only.

## IMP-A06 — Review detector straggler advisories selectively

- **Priority:** P3
- **Affected pages:** home, services, service details, contact; viewport-dependent.
- **Source files:** page-specific heading/copy containers.
- **Evidence:** raw `straggler` records in `test-results/impeccable/detect/*.json`
- **Proposed correction:** inspect representative widths; adjust only high-visibility text measures where a single-word final line clearly weakens polish. Do not batch-reflow copy.
- **Recommended command:** `/impeccable typeset`
- **Implementation risk:** Low, but copy width changes can create new breakpoint regressions.
- **Required dependencies:** None.
- **Acceptance criteria:** visual inspection at 390/768/1024/1440 confirms improved line breaks without overflow, clipping, or altered approved meaning.
- **Owner approval requirements:** Only if approved copy is reworded; not required for purely visual measure adjustments.

---

# B. Usability and responsive fixes

## IMP-B01 — Bring the contact form into the first mobile task flow

- **Priority:** P1
- **Affected pages:** `/contact/`, primarily 390px and narrow tablet widths.
- **Source files:** `src/pages/ContactPage.tsx:34-107`
- **Evidence:** `test-results/impeccable/baseline/hosted/viewport/dark/390/contact.jpg`
- **Proposed correction:** keep the desktop split layout, but place the form before the explanatory card on mobile or collapse the explanation into a shorter summary/accordion.
- **Recommended command:** `/impeccable adapt`
- **Implementation risk:** Low.
- **Required dependencies:** None.
- **Acceptance criteria:** at 390×844 at least the first form field or a clearly visible form-start control appears in the initial viewport; desktop ordering and reassurance content remain intact; no overflow.
- **Owner approval requirements:** Visual review only.

## IMP-B02 — Fix the 768px tablet header crowding/gutter violation

- **Priority:** P1
- **Affected pages:** global header on all routes around 768px.
- **Source files:** `src/components/SiteHeader.tsx:95-197`; `src/index.css:210-218`
- **Evidence:** `test-results/impeccable/audit/technical-audit-report.json`; measured CTA right gap **3.47px** at 768px; `test-results/impeccable/audit/screenshots/home-768-dark.jpg`
- **Proposed correction:** move full desktop navigation to `lg`, reduce gaps, or demote/hide the CTA/language control in the `md` range.
- **Recommended command:** `/impeccable adapt`
- **Implementation risk:** Low-medium; must not break active nav state or mobile menu behavior.
- **Required dependencies:** None.
- **Acceptance criteria:** at 768px the CTA/control row respects the intended gutter (approximately 32px or an explicitly approved adjusted value); no overflow at 767/768/769/1023/1024; mobile menu and desktop nav still work.
- **Owner approval requirements:** Visual review of the tablet header breakpoint behavior.

## IMP-B03 — Review mobile footer density after higher-priority fixes

- **Priority:** P3
- **Affected pages:** global footer on mobile.
- **Source files:** `src/components/SiteFooter.tsx`
- **Evidence:** audit measured mobile footer height about **1167px**; no overflow or broken links.
- **Proposed correction:** optional grouping/density refinement only if it does not hide required navigation/legal links.
- **Recommended command:** `/impeccable layout`
- **Implementation risk:** Low.
- **Required dependencies:** None.
- **Acceptance criteria:** all footer destinations remain visible/keyboard accessible; mobile height is reduced or scanning improves; no legal/navigation links are removed without approval.
- **Owner approval requirements:** Required if link grouping or labels change.

---

# C. Accessibility and reliability

## IMP-C01 — Make the enquiry modal a complete safe dialog

- **Priority:** P1
- **Affected pages:** homepage enquiry modal and any future modal entry point.
- **Source files:** `src/components/EnquiryModal.tsx:21-38`, `43-52`, `77-88`; `src/components/EnquiryForm.tsx`
- **Evidence:** `test-results/impeccable/audit/technical-audit-report.json`; `test-results/impeccable/audit/screenshots/modal-after-reopen-1440-dark.jpg`
- **Measured current behavior:** initial focus is the close button inside the dialog, but subsequent Tab presses reach `BODY`, skip link, header links, theme control, and page CTAs while the modal remains open. Entered name/message are empty after Escape-close and reopen.
- **Proposed correction:** trap focus inside the dialog, preserve form state while closed or confirm before dirty dismissal, disable accidental backdrop dismissal for dirty forms, and restore focus robustly.
- **Recommended command:** `/impeccable harden`
- **Implementation risk:** Medium because dialog accessibility and shared form state lifetime must be designed carefully.
- **Required dependencies:** None required; a small audited dialog primitive may be considered but is not necessary.
- **Acceptance criteria:** keyboard focus cannot leave the open modal; Escape/backdrop behavior is predictable; dirty text is not silently lost; focus returns to the opener; screen-reader naming remains correct; reduced-motion behavior unchanged.
- **Owner approval requirements:** Decide whether accidental-close protection uses a confirmation or silent state preservation.

## IMP-C02 — Use correct link semantics for homepage project navigation

- **Priority:** P3
- **Affected pages:** homepage Hero-to-Work project cards.
- **Source files:** `src/components/home/HeroAndWorkSection.tsx:495-508`, `557-565`
- **Evidence:** critique F-11 and source inspection.
- **Proposed correction:** use one semantic anchor per project card/link region or make the image a real link and simplify the caption action without breaking the shared-element transition.
- **Recommended command:** `/impeccable harden`
- **Implementation risk:** Low-medium because GSAP measurement depends on these elements.
- **Required dependencies:** None.
- **Acceptance criteria:** project previews expose normal link behavior, keyboard access remains correct, duplicate accessible controls are reduced, and Hero-to-Work forward/reverse deltas remain 0–2px in acceptance tests.
- **Owner approval requirements:** None beyond interaction regression review.

## IMP-C03 — Replace report-only acceptance scripts with a real pass/fail deployment gate

- **Priority:** P1
- **Affected pages:** test/CI reliability for the whole site.
- **Source files:** `tests/v1.9.1/v191-acceptance.cjs`; `tests/v1.9/final-acceptance.cjs`; `tests/v1.9/form-regression-check.cjs`; `tests/v1.9/link-regression-check.cjs`; `tests/v1.9/zoom-layout-check.cjs`; `.github/workflows/preview-pages.yml`
- **Evidence:** `docs/IMPECCABLE-AUDIT.md` section 7; current rerun logs under `test-results/impeccable/audit/`
- **Proposed correction:** add explicit assertion/exit-code logic and wire the required gate into the GitHub Pages workflow before artifact upload.
- **Recommended command:** `/impeccable harden`
- **Implementation risk:** Medium because CI must start a reliable local server and distinguish required gates from informational probes.
- **Required dependencies:** No new runtime dependency; CI may need Playwright browser installation/cache.
- **Acceptance criteria:** a deliberately failing criterion produces process exit 1 locally and in CI; a passing build exits 0; deployment cannot upload the artifact when required checks fail; reports remain written for diagnosis.
- **Owner approval requirements:** Decide which checks are required launch gates versus advisory checks.

## IMP-C04 — Review language/mobile menu semantics

- **Priority:** P3
- **Affected pages:** global header.
- **Source files:** `src/components/SiteHeader.tsx:136-179`, `217-279`
- **Evidence:** source inspection; keyboard probes confirm mobile menu Enter/Escape behavior works.
- **Proposed correction:** consider whether the language control should be a disclosure/status control rather than `role="menu"` while no alternate language actions exist; review whether mobile drawer needs `role="dialog"` or a simpler navigation disclosure.
- **Recommended command:** `/impeccable harden`
- **Implementation risk:** Low.
- **Required dependencies:** None.
- **Acceptance criteria:** control semantics match actual behavior; keyboard operation remains unchanged or improves; no false impression that French/German can already be selected.
- **Owner approval requirements:** None, unless visible language copy changes.

---

# D. Performance and code cleanup

## IMP-D01 — Introduce safe route-based code splitting for the monolithic bundle

- **Priority:** P1
- **Affected pages:** all routes, especially internal pages that do not need the homepage scene.
- **Source files:** `src/App.tsx:7-18`; `src/pages/HomePage.tsx`; `src/components/home/HeroAndWorkSection.tsx`; `src/components/HeroSculptureCanvas.tsx`; `vite.config.ts`
- **Evidence:** `test-results/impeccable/audit/build-sourcemap.log`; `test-results/impeccable/audit/build/assets/index-BL_B8-Nj.js.map`; hosted measurements in `technical-audit-report.json`
- **Measured current state:** one production JS chunk, **1,152,758 bytes raw / about 302,159 bytes gzip**; internal pages transfer **307,373 bytes** of script; source-content composition is approximately 59.8% Three.js, 18.6% React/runtime, 10.6% GSAP.
- **Proposed correction:** lazy-load routes and homepage-only Three.js/GSAP code; load WebGL only after the static poster/fallback is available; load GSAP only when desktop interaction is active.
- **Recommended command:** `/impeccable optimize`
- **Implementation risk:** Medium-high because the approved sculpture and continuous Hero-to-Work transition must remain visually and behaviorally intact.
- **Required dependencies:** No new dependency required; careful React lazy/Suspense or equivalent loading design.
- **Acceptance criteria:** internal routes no longer download Three.js/GSAP chunks on first load; homepage still shows the approved sculpture/transition; reduced-motion/mobile/no-WebGL fallbacks remain correct; existing v1.9.1 acceptance measurements pass; before/after hosted transfer and timing evidence is recorded.
- **Owner approval requirements:** Visual approval of the loading sequence and protected hero behavior.

## IMP-D02 — Fully suspend hidden/offscreen animation scheduling where possible

- **Priority:** P3
- **Affected pages:** homepage.
- **Source files:** `src/components/HeroSculptureCanvas.tsx:370-500`; `src/components/artwork/ParticleFieldBackdrop.tsx`
- **Evidence:** source inspection; existing acceptance already confirms particle offscreen pause class behavior.
- **Proposed correction:** when offscreen/hidden, stop scheduling unnecessary animation callbacks rather than only skipping render work; resume on visibility/intersection.
- **Recommended command:** `/impeccable optimize`
- **Implementation risk:** Medium because resume timing affects the sculpture and transition continuity.
- **Required dependencies:** None.
- **Acceptance criteria:** no visual stutter when returning to the hero; reduced-motion behavior unchanged; no increase in CPU/frame activity while offscreen in a performance probe.
- **Owner approval requirements:** Protected hero interaction review.

## IMP-D03 — Add selective image loading/decoding hints

- **Priority:** P3
- **Affected pages:** homepage work cards, Work overview, project detail related-project cards.
- **Source files:** project card/image rendering in `src/components/home/HeroAndWorkSection.tsx`, `src/pages/WorkPage.tsx`, `src/pages/ProjectDetailPage.tsx`
- **Evidence:** audit image inventory measured `loading=auto`; images themselves are already efficient 29–75 kB WebP files.
- **Proposed correction:** add appropriate lazy loading/async decoding to below-fold related images only; keep critical visible project imagery eager where needed.
- **Recommended command:** `/impeccable optimize`
- **Implementation risk:** Low.
- **Required dependencies:** None.
- **Acceptance criteria:** no regression in Hero-to-Work image availability or layout stability; below-fold images defer appropriately; CLS remains below 0.1.
- **Owner approval requirements:** None.

## IMP-D04 — Verify and remove unused dependencies

- **Priority:** P2
- **Affected pages:** build/dependency hygiene, not rendered UI directly.
- **Source files:** `package.json`; `bun.lock`
- **Evidence:** repository scan in `docs/IMPECCABLE-AUDIT.md` found no source/script/test imports for `@google/genai`, `dotenv`, `express`, or `motion`; `motion` matches are `prefers-reduced-motion` strings.
- **Proposed correction:** verify no external/unpublished tooling uses these packages, then remove unused runtime dependencies and associated types/lock entries through the package manager.
- **Recommended command:** `/impeccable optimize`
- **Implementation risk:** Low inside this repository, but external tooling dependency must be ruled out first.
- **Required dependencies:** Owner confirmation that no external AI Studio/server workflow relies on them.
- **Acceptance criteria:** install, typecheck, build, acceptance tests, and preview all pass; package/lock files contain no unused confirmed dependencies.
- **Owner approval requirements:** Required because external workflow usage cannot be verified from the repository alone.

## IMP-D05 — Resolve legacy/reserved CSS class cleanup

- **Priority:** P3
- **Affected pages:** design-system maintainability.
- **Source files:** `src/index.css`; `docs/DESIGN-SYSTEM.md`
- **Evidence:** audit scan found no direct TS/TSX use of `.container-agence`, `.editorial-grid`, or `.section-header`; `section-strip` is documented as reserved; `service-illustration-hero` is dynamically generated and not unused.
- **Proposed correction:** either document classes as reserved utilities or remove verified dead CSS in a controlled cleanup.
- **Recommended command:** `/impeccable document`
- **Implementation risk:** Low-medium because documentation currently presents some classes as reusable system utilities.
- **Required dependencies:** Design-system decision.
- **Acceptance criteria:** no actively used selector is removed; documentation and implementation agree; detector/design-system documentation stays consistent.
- **Owner approval requirements:** Required for removal because these may be intentional reserved utilities.

---

# E. Business evidence and production launch dependencies

## IMP-E01 — Hide unconfirmed career figures until confirmed

- **Priority:** P0
- **Affected pages:** homepage hero strip and homepage About teaser.
- **Source files:** `src/components/home/HeroAndWorkSection.tsx:388-414`; `src/components/home/AboutTeaserSection.tsx:27-32`
- **Evidence:** critique F-01; `PRODUCT.md` records the figures as unconfirmed owner-reported context.
- **Proposed correction:** hide the figures from public UI until the owner confirms exact scope/source. Keep them only in internal documentation as pending context.
- **Recommended command:** `/impeccable clarify`
- **Implementation risk:** Low technically; layout may need minor rebalance after removal.
- **Required dependencies:** None for hiding; confirmation evidence required only if they are ever restored.
- **Acceptance criteria:** `100+`, `60+`, `20+`, and `5 countries` are not visible in any public route/theme/width; internal documentation still marks them unconfirmed; no empty visual artifact remains.
- **Owner approval requirements:** Already decided in principle: hide until confirmed. Visual review of resulting layout still required.

## IMP-E02 — Make preview enquiry behavior unambiguous and provide an approved fallback

- **Priority:** P0 for any public launch before backend delivery; otherwise P1.
- **Affected pages:** Contact, About embedded form, Services embedded form, homepage enquiry modal.
- **Source files:** `src/components/EnquiryForm.tsx:97-153`, `509-532`; `src/pages/ContactPage.tsx`
- **Evidence:** `test-results/impeccable/audit/screenshots/contact-validation-preview-1440-dark.jpg`; critique F-02.
- **Proposed correction:** until real delivery exists, rename/position the action as preview checking rather than sending and show an approved direct contact fallback. Do not simulate success.
- **Recommended command:** `/impeccable clarify`
- **Implementation risk:** Low technically; copy/contact approval is the dependency.
- **Required dependencies:** Owner-approved direct email/phone/contact fallback and exact public copy.
- **Acceptance criteria:** no visitor can reasonably believe a preview submission was transmitted; the fallback contact route is visible before/after submission; validation and editing remain clear.
- **Owner approval requirements:** Required for contact details and copy.

## IMP-E03 — Implement real enquiry delivery as the separate pre-launch integration

- **Priority:** P0 before production launch if the form remains the primary enquiry path.
- **Affected pages:** shared enquiry form, Contact, privacy policy, deployment/hosting configuration.
- **Source files:** `src/components/EnquiryForm.tsx`; future backend/service integration; `src/pages/PrivacyPolicyPage.tsx`
- **Evidence:** critique F-02; audit form review.
- **Proposed correction:** implement verified delivery, server receipt, validation, retry/error state, spam protection, retention behavior, and owner notification.
- **Recommended command:** `/impeccable harden`
- **Implementation risk:** High because backend/provider, privacy, retention, spam, security, and legal details are involved.
- **Required dependencies:** approved backend/provider, owner destination email, spam-protection approach, hosting/DPA details, retention schedule, production environment variables/secrets.
- **Acceptance criteria:** successful test enquiry reaches the approved destination; visitor sees success only after verified receipt; failure preserves data and offers retry/fallback; no secrets in client code; privacy copy matches actual processing; automated form regression has a real gate.
- **Owner approval requirements:** Provider, destination address, privacy/retention/DPA, spam protection, and launch approval.

## IMP-E04 — Complete legal/privacy production details

- **Priority:** P0 before production launch.
- **Affected pages:** Privacy policy, Legal notice, footer/contact trust surfaces.
- **Source files:** `src/pages/PrivacyPolicyPage.tsx`; `src/pages/LegalNoticePage.tsx`; `PRODUCT.md`
- **Evidence:** critique F-06; existing placeholder disclosures.
- **Proposed correction:** replace draft/pending controller, entity, address, contact, UID/VAT, hosting/processor, retention, international-transfer, and GDPR-applicability fields with confirmed details.
- **Recommended command:** `/impeccable clarify`
- **Implementation risk:** Low technically; high dependency on legal/owner confirmation.
- **Required dependencies:** legal entity form, street address, verified email/contact, commercial register/UID/VAT status, hosting/DPA, retention schedule, GDPR applicability decision.
- **Acceptance criteria:** no placeholder or “to be confirmed” production text remains; privacy copy matches the implemented enquiry/backend reality; legal page is complete enough for the chosen launch jurisdiction.
- **Owner approval requirements:** Legal/owner confirmation required.

## IMP-E05 — Add only approved real proof for high-consideration services and founder trust

- **Priority:** P1
- **Affected pages:** e-commerce, AI automation, website care service pages; About; case studies.
- **Source files:** `src/data/services.ts`; `src/pages/AboutPage.tsx`; project/case-study data files.
- **Evidence:** critique F-06; audit confirms service breadth and missing confirmed proof.
- **Proposed correction:** add approved founder portrait, testimonial, real booking-flow imagery, verified service examples, or scope/outcome evidence only when actually approved. Until then temper broad claims.
- **Recommended command:** `/impeccable clarify`
- **Implementation risk:** Medium because assets/permissions/evidence are external dependencies.
- **Required dependencies:** owner-approved portrait, testimonial permission, real screenshots, verified project scope/outcomes.
- **Acceptance criteria:** every displayed proof asset is traceable to approved evidence; no fabricated testimonial/result/flow; unsupported claims are softened or removed.
- **Owner approval requirements:** Required for every new proof asset or claim.

## IMP-E06 — Decide the language/translation launch strategy

- **Priority:** P2
- **Affected pages:** global content and header language control.
- **Source files:** content/copy architecture; `src/components/SiteHeader.tsx`
- **Evidence:** UI currently says French and German versions are coming soon.
- **Proposed correction:** either approve English-only initial launch or schedule real German/French translation with review. Do not machine-publish unreviewed translations.
- **Recommended command:** `/impeccable clarify`
- **Implementation risk:** High if translations are added; low if launch remains English-only.
- **Required dependencies:** translation workflow, reviewer, localized metadata/legal copy, hreflang/route strategy.
- **Acceptance criteria:** public language controls reflect actual availability; no placeholder promise remains unresolved; any published translation is complete and approved.
- **Owner approval requirements:** Required.

---

# 4. Items explicitly not carried forward as defects

- `hero-eyebrow-chip`, `kicker-above-heading`, `numbered-section-labels`, and `shape-assembled-illustration` detector patterns are intentional Technical Editorial system patterns.
- Most footer/header compact targets below 44px on desktop meet the documented 36px compact-target rule and remain above the WCAG 24px minimum; they are not automatically defects.
- `service-illustration-hero` is not unused; it is generated dynamically as `service-illustration-${size}`.
- `section-strip` is documented as reserved and should not be deleted without a design-system decision.
- WebGL-disabled `workImages: 0` is not treated as a fallback failure because desktop project images can live in the shared moving layer outside the static `#work` grid; reduced-motion fallback explicitly shows four images.
- The connected-services and budget sections are approved scope, not accidental scope drift.

# 5. Required re-verification after implementation

After any approved implementation slice, rerun as applicable:

1. `npm run lint`
2. production GitHub Pages build
3. v1.9.1 acceptance script with a real assertion gate
4. form regression
5. link regression
6. responsive/theme screenshot subset
7. modal keyboard/focus probe
8. hosted bundle/resource probe
9. Impeccable detector in the same raw-output locations
10. `impeccable audit` before final launch approval

The final release gate must fail the process when required acceptance criteria fail; passing logs alone are not sufficient.
