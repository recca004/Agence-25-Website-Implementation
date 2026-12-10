# Agence 25 — v1.9.5 Implementation Report

Date: 10 December 2026
Target: owner-reviewed homepage hero composition, Three.js sculpture framing and Services overview artwork refinement.
Scope: targeted correction only; no redesign, no second artwork/WebGL system, no production integrations, no merge to `main`, no publication to `agence25.com`.

## 1. Corrected visual defects

### Homepage hero viewport fit

Baseline browser measurements showed the desktop hero did not satisfy the first-viewport contract. Across the targeted 10 desktop viewport sizes in both themes, all 20 baseline measurements failed the initial-fit check. Examples:

- `1024×768`: information-strip bottom `937.05px` in a `768px` viewport.
- `1280×720`: strip bottom `854.13px` in a `720px` viewport.
- `1440×900`: strip bottom `904.06px` in a `900px` viewport.
- The artwork layer stopped `40–56px` above the information strip because of the obsolete `--hero-grid-bottom` padding boundary.

The corrected desktop hero now measures exactly the available viewport height at default zoom: the section starts at document position zero, reserves the fixed 72px header internally, ends at the viewport boundary, places the information strip completely inside the first viewport and starts Selected Work immediately after it. The layout uses `min-height` rather than a fixed maximum height, so shorter viewports, zoom and text enlargement can still expand naturally instead of clipping content.

### Heading composition

The previous five-column copy area plus `max-w-[14ch]` forced the approved H1 into an unnecessarily narrow column and as many as six desktop lines. The desktop hero now uses a balanced 6/6 copy/visual grid and removes the restrictive character width while preserving the exact wording, Inter Variable, weight `800`, tracking, blue emphasis and responsive size clamp. Supported desktop measurements now produce four balanced H1 lines.

### Hero spacing and artwork boundary

The redundant desktop `112px` top padding, bottom grid padding and enlarged desktop information-strip padding were corrected at their source. The full-bleed artwork layer now reaches the intended information-strip boundary instead of leaving a visible empty band. No additional decorative filler was introduced.

### Three.js sculpture framing

The fixed desktop sculpture scale `1.28` did not account for the complete rotation/pointer/scroll range or changing canvas aspect ratio, so the sculpture could project outside the renderer during rotation. The renderer now measures the solid sculpture geometry — primary mesh, inner filament, orbit rings and orbit nodes, excluding ambient particles — samples the complete permitted rotation range and calculates one stable fitted scale from the current canvas dimensions. The scale is not recalculated every animation frame; resize recalculates the framing inputs.

Soft edge-opacity falloff on the existing canvas frame/mount removes the visible rectangular edge without masking the sculpture itself or adding another renderer/raster background.

### Services overview artwork

The Services introduction no longer uses the obsolete composition of an online-booking panel, online-shop panel, TCM screenshot and screenshot caption. The replacement is a `connected-services` branch of the existing `ServiceIllustration` architecture: a central website-design composition connected by thin technical lines and nodes to booking, e-commerce, AI automation and monitoring/protection elements. It uses the existing palettes, hairlines, nodes, particles and compact/standard/hero sizing system rather than a parallel illustration system.

The real TCM connected-services example lower in `#services-together` remains present and unchanged.

### Homepage service-card artwork

The compact SVG viewBox now crops unused coordinate-space margins. The same illustration components therefore use more of the existing card artwork area without increasing card height or redesigning the section.

## 2. Root causes and files modified

Root causes:

1. Legacy desktop hero padding was layered on top of the fixed-header structure instead of using one header measurement.
2. The H1 column and character-width restriction were narrower than the approved desktop composition required.
3. The hero grid bottom padding was treated as an artwork boundary, creating an artificial gap.
4. Sculpture scale was a fixed constant rather than a function of measured geometry and renderer dimensions.
5. The Services introduction still contained an earlier project-preview collage after the service-artwork system had superseded it.
6. The compact illustration viewBox included unnecessary empty coordinate space.
7. Existing browser checks used a fixed 950px viewport height and could not detect the owner-reported height composition defects.

Production files modified:

- `src/components/home/HeroAndWorkSection.tsx` — 6/6 desktop hero composition, recalibrated project anchors, centralized header offset, H1 width correction, information-strip spacing.
- `src/components/HeroSculptureCanvas.tsx` — measured rotation-range fitting, stable resize-aware framing, rendered-bounds diagnostic probe, softened canvas mount.
- `src/index.css` — `--header-height`, desktop hero `100vh`/`100dvh` contract, full-bleed artwork boundary, zero bottom grid padding and canvas edge masks.
- `src/components/artwork/ServiceIllustration.tsx` — `connected-services` subject, hero-size support and compact viewBox crop.
- `src/pages/ServicesPage.tsx` — obsolete introduction collage removed; connected-services artwork inserted in the existing right column.
- `src/components/home/ServicesSection.tsx` — compact artwork sizing wrapper correction.
- `src/App.tsx`, `src/components/SiteHeader.tsx`, `src/components/home/ProcessSection.tsx` and page components — repeated hard-coded `72px` header offsets replaced with the shared CSS variable.
- `package.json` — version `1.9.5`.

Guardrail/test files modified:

- `scripts/code-guardian/viewport-probes.cjs` — new targeted measurement/validation helper.
- `scripts/code-guardian/visual-audit.cjs` — targeted homepage and Services regression checks integrated into the existing audit.
- `tests/v1.9.2/acceptance-gate.cjs` — targeted viewport-height matrix, rotation/scroll evidence, live resize, Services artwork, responsive, reduced-motion and WebGL-fallback validation.
- `scripts/devin-hooks/test-hooks.cjs` — detector coverage for the new probe rules.

Documentation updated: `DESIGN.md`, `docs/DESIGN-SYSTEM.md`, `docs/ARTWORK-SYSTEM.md`, `docs/CHANGELOG.md`, `docs/IMPLEMENTATION-STATUS.md` and `docs/DEVELOPMENT-WORKFLOW.md`.

## 3. Before-and-after evidence

Baseline evidence:

- `test-results/v1.9.5/baseline/home-1440x900-mcp-before.png`
- `test-results/v1.9.5/baseline/services-1440x900-mcp-before.png`
- `test-results/v1.9.5/baseline/baseline-probe-output.json`
- `test-results/v1.9.5/baseline/shots/`

Final local evidence is intentionally ignored by Git and remains under `test-results/`:

- `test-results/v1.9.2/screenshots/targeted-home-1440x900-dark.jpg`
- `test-results/v1.9.2/screenshots/targeted-home-1280x720-dark.jpg`
- `test-results/v1.9.2/screenshots/sculpture-rotation-01-neutral-start.jpg` through `sculpture-rotation-05-left-mid.jpg`
- `test-results/v1.9.2/screenshots/hero-work-scroll-start.jpg`, `hero-work-scroll-mid.jpg`, `hero-work-scroll-end.jpg` and `hero-work-scroll-final-grid.jpg`
- `test-results/v1.9.5-rotation-contact.jpg` and `test-results/v1.9.5-scroll-contact.jpg` local inspection contact sheets
- final visual-audit screenshots under `test-results/v1.9.3/visual/screenshots/`

## 4. Sculpture rotation and scroll evidence

At `1440×900`, the fitted initial scale measured `0.878379828`. Five controlled rotation samples all remained inside the renderer. Representative normalized device-coordinate bounds:

| Sample | X bounds | Y bounds | Result |
|---|---:|---:|---|
| neutral start | `-0.085…0.783` | `-0.664…0.678` | inside |
| left/top pointer | `-0.105…0.781` | `-0.685…0.646` | inside |
| right/bottom pointer | `-0.116…0.725` | `-0.667…0.677` | inside |
| right/mid pointer | `-0.096…0.711` | `-0.664…0.633` | inside |
| left/mid pointer | `-0.102…0.717` | `-0.668…0.632` | inside |

Hero-to-Work scroll measurements remained inside the renderer at start, middle and the last reliably visible end state. The end sample uses 95% of the scroll transition because at 100% the canvas is intentionally outside the viewport and its IntersectionObserver pauses the renderer loop; the final grid itself is separately verified through card positions and caption visibility.

Representative scroll scale progression at `1440×900`:

- start: `0.878`;
- middle: approximately `0.712`;
- visible end state: approximately `0.561` at 95% progress.

The reverse-scroll test restores all four moving cards to their initial positions within the accepted tolerance.

## 5. Viewport-fit measurements

Final targeted desktop matrix: 10 viewport widths/heights × 2 themes = 20 measurements, zero failures.

Representative dark-theme measurements:

| Viewport | Hero height | Strip bottom | Work start | H1 lines | Sculpture scale |
|---|---:|---:|---:|---:|---:|
| `1024×768` | `768` | `767` | `768` | 4 | `0.878` |
| `1280×720` | `720` | `719` | `720` | 4 | `0.878` |
| `1440×900` | `900` | `899` | `900` | 4 | `0.878` |
| `1920×1080` | `1080` | `1079` | `1080` | 4 | `0.878` |
| `2560×1440` | `1440` | `1439` | `1440` | 4 | `0.878` |
| `3440×1440` | `1440` | `1439` | `1440` | 4 | `0.878` |

At `1440×900` the detailed composition measured:

- header: `72px`;
- hero: exactly `900px`;
- hero grid: `y=72`, height `719.406px`, bottom `791.406px`;
- information strip: `y=791.406px`, height `107.594px`, bottom `899px`;
- H1: `640×266px`, four lines;
- right visual stage: `640×400px`.

The one-pixel difference between strip bottom and viewport height is the section hairline/border box and is intentional; the strip content is fully visible.

## 6. Services measurements

Final Services overview probes at desktop widths in both themes report:

- `1024×900`: connected artwork approximately `360.7×225.4px`, visible in the right column.
- `1440×900`: connected artwork `514×321.25px`, visible in the right column.
- obsolete booking/shop intro panels: absent;
- obsolete intro images: `0`;
- connected-services SVG count: `1`;
- shortcut bar: present;
- real TCM connected-services example lower on the page: present with exactly one TCM image.

Below `1024px` the compact Services hero remains free of the large right-side artwork.

## 7. Responsive, theme and fallback results

Dark and light themes both passed the full targeted matrix. No horizontal overflow was measured at:

- all ten targeted desktop viewport sizes in both themes;
- `390×844` mobile portrait;
- `768×1024` tablet portrait;
- `844×390` mobile landscape;
- the documented 200%-zoom equivalent (`720×450` CSS pixels at device-scale-factor `2`);
- live resize transitions `1440×900 → 1280×720 → 1920×1080 → 1440×900`.

Mobile/tablet/zoom-equivalent layouts intentionally use natural document height rather than forcing one viewport. Representative final heights are approximately `1092px` at `390×844`, `1106px` at `768×1024` and `1061px` at `844×390`; content is not clipped and the static mobile Work grid is preserved.

Reduced motion: zero WebGL canvases, one static poster fallback and four static project images. WebGL-disabled fallback: zero canvases with the static poster/project content preserved.

## 8. Code Guardian findings

Final static audit:

- exact duplicate source files: `0`;
- duplicate component filenames: `0`;
- repeated JSX structures: `0`;
- duplicate CSS declaration candidates: `0`;
- unused-export candidates: `0`;
- TypeScript unused validation: passed.

Review candidates only, unchanged from the accepted maintenance baseline:

- identical `scrollToSection` implementations in legal/privacy pages;
- similarly named keyboard handlers and repeated keydown listener patterns in the header/enquiry modal;
- large-file complexity candidates, now including the enlarged `HeroSculptureCanvas.tsx`;
- intentional artwork hex constants and reduced-motion `!important` rules requiring separate scoped decisions.

No candidate was automatically refactored or deleted.

## 9. Production source and bundle measurements

Comparable production measurements:

| Measurement | v1.9.4 baseline | v1.9.5 | Change |
|---|---:|---:|---:|
| Production source files | 37 | 37 | 0 |
| Production source lines | 9,315 | 9,495 | +180 |
| CSS | 10,236 bytes / 411 lines | 10,785 bytes / 430 lines | +549 bytes / +19 lines |
| Component files | 16 | 16 | 0 |
| Runtime dependencies | 11 | 11 | 0 |
| Development dependencies | 9 | 9 | 0 |
| Built JS raw | 1,160,635 bytes | 1,163,669 bytes | +3,034 bytes |
| Built JS gzip | 319,714 bytes | 320,961 bytes | +1,247 bytes |

Exact production diff measurement: **256 lines added, 76 lines removed** across `src/`.

Obsolete code removed:

- Services introduction booking/shop information panels, TCM screenshot/caption composition and their wrappers/styling (`33` net lines removed from `ServicesPage.tsx`);
- restrictive H1 `max-w-[14ch]` rule;
- obsolete `--hero-grid-bottom` desktop padding boundary;
- repeated hard-coded header offsets;
- fixed desktop sculpture scale constant.

Existing code reused:

- `ServiceIllustration` and its shared primitives/palettes;
- existing desktop 7/5 Services overview grid;
- existing Hero-to-Work GSAP/ScrollTrigger implementation;
- existing full-bleed single WebGL canvas;
- existing reduced-motion and WebGL fallback paths;
- existing visual/acceptance/static audit scripts.

New production components: **none**. The only new production artwork branch is `connected-services` inside the existing `ServiceIllustration` component, justified because the requirement is a composition of all five existing services rather than a sixth service or duplicate artwork system. One new test helper file, `scripts/code-guardian/viewport-probes.cjs`, centralizes browser measurements shared by the existing audit and acceptance gate.

New runtime dependencies: **none**. `bun.lock` required no update and `bun install --frozen-lockfile` passes.

## 10. Validation evidence

Final validation commands and results are recorded in `test-results/`:

- `bun install --frozen-lockfile`: passed.
- `bun run lint`: passed.
- `bun run build:gh-pages`: passed; 17 preview routes, 4 project images and a 404 fallback prepared.
- `GATE_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ bun run test:acceptance`: passed with `pass: true`, `failureCount: 0`.
- `PERF_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ bun run test:performance`: passed with `failures: []`; homepage cumulative layout shift remained `0`, Contact and service-detail routes remained free of the homepage WebGL chunk.
- `node scripts/devin-hooks/test-hooks.cjs`: 39/39 passed.
- `node scripts/code-guardian/audit.cjs`: passed; review candidates listed above.
- `VISUAL_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ node scripts/code-guardian/visual-audit.cjs`: passed with 252 route/width/theme combinations, 0 mandatory failures, 0 advisory findings, 20 targeted homepage viewport measurements and 4 targeted Services measurements.

The nonvisual `window.__AGENCE25_HERO_SCULPTURE_PROBE__` is a controlled read-only measurement mechanism used by the acceptance gate. It exposes no UI, control, mutation API or development panel and is deleted during component cleanup. This satisfies the need to measure actual projected geometry, which a canvas DOM rectangle alone cannot do.

## 11. Remaining limitations

- The sculpture probe measures solid framing meshes, not the intentionally edge-fading ambient particle field.
- At 100% Hero-to-Work scroll the hero canvas is outside the viewport and the render loop is paused; validation therefore uses the last reliably visible end state for geometry and separately validates the final Work grid/captions.
- Cross-page computed-style comparison remains heuristic and cannot infer every intentional semantic exception.
- Static structural duplication remains review-candidate evidence rather than proof that refactoring is safe.
- Detailed browser evidence is intentionally local and ignored by Git.
- Real enquiry delivery, production legal/privacy details, approved proof assets, translations and production launch remain owner-dependent pre-launch work.

## 12. Deployment record

The exact source commit, GitHub Actions run, deployed Pages commit and hosted-preview verification are recorded in the final v1.9.5 delivery response after publication. The hosted preview URL is:

`https://recca004.github.io/Agence-25-Website-Implementation/`
