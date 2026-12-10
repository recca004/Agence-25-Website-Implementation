# Agence 25 — v1.9.3 Code Guardian Review Report

Date: 10 December 2026
Target: maintenance guardrails, documentation consistency and verified low-risk cleanup.
Scope: no redesign, no production integrations, no merge to `main`, no publication to `agence25.com`.

## 1. Version and documentation consistency

Repository searches found no incorrect literal `v1.2`, `tests/v1.2/` or implementation-report filename references. The only `v1.1` occurrences are legitimate historical references in v1.9.1 audit/critique/improvement documents or statements confirming that incorrect v1.1 references had already been corrected. Historical `v1.9`, `v1.9.1` and `v1.9.2` references were preserved where accurate.

Corrected for v1.9.3:

- `package.json` is now `1.9.3`.
- `docs/CHANGELOG.md` has a v1.9.3 entry.
- `docs/IMPLEMENTATION-STATUS.md` now identifies v1.9.3 as the current maintenance state.
- `docs/DESIGN-SYSTEM.md` now identifies the current documentation version as 1.9.3.
- `docs/DEVELOPMENT-WORKFLOW.md` documents the Code Guardian process and hook installation/removal.

`tests/v1.9.2/` and `test-results/v1.9.2/` were intentionally not renamed because they are accurate, working versioned artifacts.

## 2. Code Guardian system

Created:

- `AGENTS.md` — concise persistent project rules.
- `.devin/skills/code-guardian/SKILL.md` — reusable project skill.
- `.devin/hooks.v1.json` — project lifecycle hook configuration.
- `scripts/devin-hooks/` — portable hook implementations.
- `.githooks/` — version-controlled Git hook entry points.
- `scripts/code-guardian/` — pre-commit, pre-push, measurement, static audit and visual audit scripts.

The skill supports `audit`, `clean`, `refactor`, `consistency`, `visual`, `fix`, `verify` and `report` modes. It is project-neutral; Agence 25-specific rules remain in `AGENTS.md` and project documents.

## 3. Hook validation

Devin CLI/Desktop version inspected: `3000.16.16`. The documented `.devin/hooks.v1.json` format is supported by the installed documentation format. No prior project or user hook configuration was found; nothing was overwritten.

Direct documented-payload tests are saved in `test-results/v1.9.3/hook-test-results.json`:

- SessionStart: passed; reports project/branch and existing uncommitted-work awareness.
- UserPromptSubmit: passed; injects only the short reuse reminder.
- PreToolUse normal existing source edit: passed silently.
- PreToolUse unexpected new implementation file: passed with a reuse warning.
- PostToolUse normal source edit: passed silently/fast.
- Stop read-only/no-source-change task: passed without blocking or looping.
- Isolated deliberately failing pre-commit fixture: passed by exiting 1 on conflict markers.

Limitation: the interactive `/hooks` slash command cannot be scripted from this session. Hook scripts were tested with the documented stdin/stdout contracts; automatic loading will occur for sessions started after `.devin/hooks.v1.json` exists.

## 4. Git hooks and quality gates

No existing `core.hooksPath` or non-sample Git hooks existed. The local clone now uses `core.hooksPath=.githooks`. Install/remove instructions are in `docs/DEVELOPMENT-WORKFLOW.md`.

- Pre-commit: whitespace errors, conflict markers, generated artifacts, package/lockfile consistency warning, TypeScript validation for source-affecting staged changes.
- Pre-push: lint, production Pages build, local static server and mandatory acceptance gate.
- GitHub Actions acceptance gate remains the mandatory publication gate and was not weakened or duplicated.

## 5. Baseline code-quality findings

Baseline production measurements:

- 37 production source files.
- 9,316 production source lines.
- 16 component files.
- 10,236 bytes / 411 lines of `src/index.css`.
- 11 runtime dependencies.
- 9 development dependencies.
- 22 built JS chunks; total raw/gzip bundle measurements are recorded in `test-results/v1.9.3/baseline-measurements.json`.

Static audit findings:

- No duplicate component filenames.
- No exact duplicate source files.
- `@types/three` is a false-positive unused-runtime candidate because it is a type-only package required by the Three.js source usage.
- Raw hexadecimal color values in artwork components are intentional artwork constants matching the approved palette; they are candidates for future token centralization only if a real maintenance benefit appears.
- `!important` usage is limited to reduced-motion/animation-disable rules in `src/index.css`; changing that global fallback is not a low-risk v1.9.3 correction.
- Large-file complexity candidates remain in the enquiry form, hero artwork/transition, service data and service pages. They are review candidates, not automatic refactoring instructions.
- TypeScript strict unused checks initially found two verified unused values in `ServiceIllustration.tsx`.

## 6. Corrections implemented

Production source correction:

- `src/components/artwork/ServiceIllustration.tsx`: removed the unused `faint` variable and simplified the redundant first particle mapping expression. No rendered API or intended visual output changed.

Verification: `tsc --noEmit --noUnusedLocals --noUnusedParameters` now exits 0.

No visual defect was verified, so no visual override or redesign was added.

## 7. Design consistency and visual audit

Evidence: `test-results/v1.9.3/visual/visual-audit.json` and `test-results/v1.9.3/visual/screenshots/`.

Coverage:

- 18 route entries: all 17 public routes plus the 404 fallback.
- 7 widths: 390, 768, 1024, 1280, 1440, 1920 and 2560px.
- Both dark and light themes.
- 252 measured route/width/theme combinations.

Measured result: **0 verified issues** for horizontal overflow, H1 count, navigation errors or non-lazy broken images. Initial mobile lazy-image reports were investigated and classified as measurement false positives; after scrolling/waiting, all images loaded successfully.

Devin Playwright MCP spot checks:

- Local Contact: correct route/title, form in the first viewport, preview wording present, zero horizontal overflow.
- Hosted Services: one H1, zero horizontal overflow, service links present, no live-mode tooling exposed.

Representative screenshots were visually inspected, including the desktop homepage and mobile Contact page. The signature artwork, responsive ordering, header and forms remain intact.

## 8. Measurements after cleanup

After-measurements are recorded in `test-results/v1.9.3/after-measurements.json`. Comparable before/after results: production source files 37 → 37; production source lines 9,316 → 9,315; CSS 10,236 bytes/411 lines → unchanged; component files 16 → unchanged; runtime dependencies 11 → unchanged; development dependencies 9 → unchanged; total built JS 1,160,652 raw bytes → 1,160,635 and 319,757 gzip bytes → 319,714. The production source reduction is intentionally small because only two verified unused expressions were removed. No arbitrary line-reduction target was imposed. Test/tooling files increased because permanent guardrails were added; these are reported separately from production source code.

## 9. Remaining issues and limitations

- Large components/data files remain complexity candidates but were not rewritten without a verified behavior or maintenance defect.
- Raw artwork color constants remain intentional implementation duplication of approved palette values.
- The global reduced-motion `!important` rules remain unchanged because replacing them safely requires a broader motion audit, not a low-risk maintenance edit.
- Real enquiry delivery, legal/privacy production details, approved proof assets and translations remain separate owner-dependent pre-launch work.
- The reusable skill/hooks are validated in this project but have not been installed in other Agency System projects.

## 10. Final validation and deployment

Completed before commit:

- `bun install --frozen-lockfile`: passed.
- `bun run lint`: passed.
- `bun run build:gh-pages`: passed; 17 preview routes, 4 project images and 404 fallback prepared.
- `GATE_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ bun run test:acceptance`: passed with `pass: true`, `failureCount: 0`.
- `PERF_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ bun run test:performance`: passed with no failures.
- `node scripts/devin-hooks/test-hooks.cjs`: 7/7 hook contract tests passed.
- `node scripts/code-guardian/visual-audit.cjs`: 252 route/width/theme combinations, 0 verified issues.

Deployment verification:

- Source commit deployed: `659150c333af230fc8a335dc4d29338e158a232e`.
- GitHub Actions run: https://github.com/recca004/Agence-25-Website-Implementation/actions/runs/48491711731 — build and deploy jobs succeeded.
- The Pages deployment payload used `pages_build_version` `659150c333af230fc8a335dc4d29338e158a232e`, matching the source commit exactly.
- Hosted acceptance gate: passed with `pass: true`, `failureCount: 0`.
- Hosted browser spot check: correct title, one H1, zero horizontal overflow, WebGL canvas present, no unconfirmed `100+`/`60+` career figures, no exposed live-mode tooling and 0 console errors. The only console warning remains the non-blocking upstream Three.js `Clock` deprecation warning.

---

# v1.9.3.1 verification addendum — Code Guardian hardening

This addendum records the independent-review corrections without replacing the original v1.9.3 evidence. The public website implementation did not change in v1.9.3.1; the changes are maintenance tooling, lifecycle verification and documentation. `v1.9.3.1` is the owner-facing milestone label; because npm package versions use three-part semver, `package.json` records the implementation version as `1.9.4`.

## Corrected guardrail limitations

- Visual audit now validates expected HTTP status, requires exactly 17 valid public routes plus one 404 test, separates mandatory failures from advisory findings and missing measurement data, waits for route content/fonts/relevant images, measures actual content containers and documented section-spacing categories, captures full-page evidence, returns nonzero for mandatory failures and compares computed component styles/positions across pages.
- Theme token expectations are read from `src/index.css` where available rather than depending only on copied constants. Documented variant/artwork exceptions remain explicit.
- Static audit now reports structural review candidates: repeated function bodies/JSX/utilities/CSS declarations, repeated state/event patterns, unused-export candidates, new CSS overrides and potentially replaced implementations. TypeScript remains the authoritative unused-import check.
- Pre-commit validates the staged index in an isolated snapshot rather than trusting unrelated unstaged working-tree content.
- Pre-push reads Git hook stdin, requires a nonzero outgoing revision and validates that revision in an isolated clone. Failed, interrupted or missing command statuses fail validation.
- Stop lifecycle classification uses the session baseline and lightweight file fingerprints to distinguish read-only work, new unvalidated source files, source changes committed during the session, pre-existing unrelated changes (including modified files left untouched), completed validation and missing/failed validation. `stop_hook_active` remains a loop guard.

## Detection fixtures

`node scripts/devin-hooks/test-hooks.cjs` now covers 33/33 passing scenarios, including valid component variants and approved artwork exceptions as non-blocking cases; incorrect section width, incorrect section-spacing category, incorrect header/container gutter, incorrect button radius, incorrect typography, broken route status, missing measurement data, duplicate implementation candidates, unused imports, unexpected new implementation files, staged conflict markers and staged TypeScript errors as blocking/reporting cases; and unstaged unrelated defects as non-commit content. Temporary fixtures are created in the OS temporary directory and removed by the test harness.

## Lifecycle evidence

Actual fresh non-interactive Devin sessions invoked project hooks through `.devin/hooks.v1.json`:

- `rose-boar`: SessionStart, UserPromptSubmit and Stop.
- `ludicrous-breath`: SessionStart, UserPromptSubmit, PreToolUse for `write`, PostToolUse for `write` and Stop; the write created the local probe `test-results/devin-hook-live-probe.txt` containing `probe`.

Entries are recorded in ignored `test-results/code-guardian/hook-invocations.jsonl`. Interactive `/hooks` inspection still cannot be scripted from inside the agent session. Manual owner verification: start a fresh Devin session in this project, run `/hooks`, confirm the project events are listed, make a trivial edit and confirm new PreToolUse/PostToolUse lines appear in the JSONL file.

## Design findings and intentional exceptions

The final full browser matrix measures 18 route entries × 7 widths × 2 themes = 252 combinations. It reports zero mandatory failures and zero advisory findings. Therefore there are no newly verified design inconsistencies in v1.9.3.1.

Intentional differences not treated as defects:

- approved compact/standard/hero service-artwork sizes and artwork-specific constants;
- visually equivalent calculated gutter expressions such as `calc(50% - 880px)` versus `calc(50% - 720px)` for their different container families;
- documented button variants (small/normal/large and primary/secondary/light hierarchy);
- cards whose 1px border is intentionally present only on selected sides for connectors or editorial composition;
- hidden responsive/desktop-only artwork containers that legitimately have zero width at some breakpoints;
- preview-only form behavior and missing external proof/business evidence, which are product limitations rather than design-system defects.

## Static review candidates

The final static audit reports no exact duplicate source files, no duplicate component names and a passing TypeScript unused check. It reports review candidates only:

- identical `scrollToSection` bodies in the privacy and legal pages;
- similarly named `handleKeyDown` keyboard logic in the header and enquiry modal;
- repeated keydown add/remove listener patterns in those components;
- large-file complexity candidates already documented in v1.9.3;
- artwork hex constants and reduced-motion `!important` rules already classified as intentional or requiring separate audit.

These are not proof of unsafe duplication and were not automatically refactored. Cross-component differences in behavior/context matter, and no production source was changed merely to satisfy a detector.

## Measurements

Production measurements before and after v1.9.3.1 are unchanged: 37 production source files, 9,315 production source lines, 10,236 CSS bytes / 411 CSS lines, 16 component files, 11 runtime dependencies, 9 development dependencies, 1,160,635 raw built JS bytes and 319,714 gzip JS bytes. The maintenance tooling itself increased because the requested verification behavior is real code: the Code Guardian/hook scripts measured 163 lines in the v1.9.3 implementation versus 731 lines after the hardening work. Test fixture coverage also increased. This tooling is reported separately from production source and adds no runtime dependency.

## Final validation evidence

- `node scripts/devin-hooks/test-hooks.cjs`: 33/33 passed.
- `node scripts/code-guardian/audit.cjs`: completed; candidates listed above, TypeScript unused check passed.
- `bun install --frozen-lockfile`: passed.
- `bun run lint`: passed.
- `bun run build:gh-pages`: passed; 17 preview routes, 4 project images and the 404 fallback prepared.
- `GATE_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ bun run test:acceptance`: passed with `failureCount: 0`.
- `node scripts/code-guardian/visual-audit.cjs`: passed with 252 combinations, 0 mandatory failures and 0 advisory findings.

Remaining limitations: computed design comparison is necessarily heuristic; component-family signatures can detect only rendered style differences, not every semantic/intentional design exception; static structural duplicates are review candidates rather than authoritative proof; interactive `/hooks` inspection requires the owner; and large-file refactoring decisions remain separate scoped work. No GitHub Pages deployment is required for this tooling-only update because the public website build and production source are unchanged.
