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
