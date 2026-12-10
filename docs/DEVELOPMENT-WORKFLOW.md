# Agence 25 — Development, Testing and GitHub Preview Workflow

This document is the practical workflow for future development sessions. It reflects the v1.9.5 implementation, Code Guardian maintenance process and repository protections.

## 1. Project locations and branch rules

- Local project: `E:\Agence 25\Agency System\Projects\Agence-25-Website-Implementation`
- Repository: https://github.com/recca004/Agence-25-Website-Implementation
- Development branch: `feature/v1.9-artwork-system`
- Production/reference branch: `main`
- Public GitHub Pages preview: https://recca004.github.io/Agence-25-Website-Implementation/

Do not merge the development branch into `main`, force-push, change deployment protections, or publish to `agence25.com` unless the owner explicitly approves that exact action.

## 1A. Code Guardian maintenance workflow

Read `AGENTS.md` before substantive work. Use the reusable `.devin/skills/code-guardian` skill for audit, clean, refactor, consistency, visual, fix, verify and report tasks. The project hook configuration is `.devin/hooks.v1.json`; portable scripts live in `scripts/devin-hooks/`. Git hook scripts live in `.githooks/` and `scripts/code-guardian/`.

Install the version-controlled Git hooks for this clone only:

```bash
git config core.hooksPath .githooks
```

Disable them temporarily:

```bash
git config --unset core.hooksPath
```

Remove them permanently by unsetting `core.hooksPath`; the files remain inert in the repository. Do not edit another project's global hooks. The hooks are lightweight warnings/gates, not permission grants.

Useful local commands:

```bash
node scripts/devin-hooks/test-hooks.cjs      # lifecycle, hook and isolated detector fixtures
node scripts/code-guardian/audit.cjs         # read-only static review candidates
node scripts/code-guardian/measure.cjs       # production/test/tooling measurements
node scripts/code-guardian/visual-audit.cjs  # browser design/consistency audit; nonzero on mandatory failure
```

The visual audit validates exactly 17 valid routes plus one 404 test by default. It waits for fonts/content, measures actual containers, section-spacing categories and computed styles, separates mandatory failures from advisory findings, and writes `visual-audit.json` plus representative/defect screenshots. v1.9.5 adds targeted homepage viewport-height coverage (1024×768 through 3440×1440 in both themes), projected sculpture bounds, initial hero-strip visibility, portfolio-preview boundaries, live-resize/fallback acceptance coverage, and Services overview artwork checks. `VISUAL_BASE_URL`, `VISUAL_ROUTES`, `VISUAL_WIDTHS`, `VISUAL_THEMES`, `VISUAL_OUT` and `VISUAL_TARGETED` may be overridden for isolated fixtures.

Git hook behavior:

- pre-commit inspects the staged index through an isolated snapshot; unrelated unstaged working-tree changes are not validated as commit content;
- pre-push reads the outgoing refs supplied on Git hook stdin and validates the outgoing commit in an isolated local clone, leaving the working tree untouched;
- failed commands, interrupted validation, missing exit statuses or missing outgoing revisions are failures;
- the GitHub Actions acceptance gate remains mandatory and must not be weakened.

Lifecycle session baselines use lightweight file fingerprints so pre-existing local modifications can be distinguished from files edited during the session. Verification evidence is written locally to ignored `test-results/code-guardian/hook-invocations.jsonl`. To verify actual loading manually in a fresh session, start Devin in the project, run `/hooks` to inspect loaded events, then make a trivial edit and confirm new `PreToolUse`/`PostToolUse` entries appear in that JSONL file. A fresh non-interactive smoke session can verify `SessionStart`, `UserPromptSubmit` and `Stop` without editing source.

Do not rename historical `tests/v1.9.2/` or `test-results/v1.9.2/` paths merely because the current release number advances; they are accurate versioned artifacts. New release evidence belongs in ignored versioned `test-results/` directories such as `test-results/v1.9.3/` or `test-results/v1.9.5/`; the acceptance gate continues to write its working report to the historical `test-results/v1.9.2/` path.

## 2. Environment setup

Use Bun on Windows. If `bun` is not on PATH in Git Bash, use:

```bash
/c/Users/mario/.bun/bin/bun.exe
```

Install dependencies with the lockfile:

```bash
bun install --frozen-lockfile
```

Do not restore obsolete `@fontsource/rethink-sans` or static `@fontsource/geist-mono` packages. The project uses `@fontsource-variable/inter` and `@fontsource-variable/geist-mono`.

## 3. Documentation and design authority

Before changing UI or planning design work, read in this order:

1. `PRODUCT.md` — confirmed business information, product goals, audience and positioning.
2. `DESIGN.md` — current visual design rules and machine-readable design tokens.
3. `docs/PRD.md` — scope, functional requirements, acceptance gates and open product decisions.
4. `docs/Copy.md` — approved public copy.
5. `docs/DESIGN.md` — detailed page layouts, interaction intent and useful visual history.
6. `docs/DESIGN-SYSTEM.md` — technical design-token reference.
7. `docs/ARTWORK-SYSTEM.md` — artwork architecture and responsive artwork rules.
8. `docs/V1.9.1-VISUAL-REVIEW.md` — accepted v1.9.1 layout and artwork decisions.
9. `src/index.css` and relevant page/component source files — implementation evidence.

Where historical documentation conflicts with the root `DESIGN.md` or the current implementation, treat the root visual rules and current source as current, and preserve the older text only as marked project history. `.impeccable/design.json` is derived design metadata: its tonal ramps and demonstration snippets do not authorise new production colours or components by themselves.

The Agence 25 design system takes priority over generic MCP or skill recommendations. Preserve the 1760px shared container, horizontal gutter scale, Inter Variable / Geist Mono Variable typography, rectangular interface geometry, 1px hairlines, brand colours, dark/light themes and existing copy.

## 4. Development server

Start the local preview:

```bash
bun run dev --host 127.0.0.1 --port 3000
```

Use `http://localhost:3000/` for local browser verification. The dev server is an SPA fallback; missing routes may return HTTP 200 in development. The static build creates the real `404.html` fallback.

## 5. Required validation before commit

Run:

```bash
bun install --frozen-lockfile
bun run lint
bun run build:gh-pages
```

Then run the mandatory v1.9.2 acceptance gate against the production build. On Windows/Git Bash, build first, serve `dist` with a static server that strips the GitHub Pages base path, then run:

```bash
bun run test:acceptance
```

For local static-server verification, set:

```bash
GATE_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/
```

Optional performance evidence:

```bash
PERF_BASE_URL=http://localhost:4174/Agence-25-Website-Implementation/ bun run test:performance
```

The v1.9.2 acceptance gate is the authoritative required browser gate. Older scripts under `tests/v1.9/` and `tests/v1.9.1/` remain historical diagnostic probes, not independent deployment gates, because several report failures without reliably returning a nonzero process exit code. Do not use them to override the v1.9.2 gate. The GitHub Pages workflow must install Playwright Chromium and run `bun run test:acceptance` after `bun run build:gh-pages` and before artifact upload.

Set `OUTPUT_DIR=test-results/...` when a report should be written to a non-default evidence directory.

A passing build is not visual verification. Inspect rendered screenshots and measure bounding boxes for layout-sensitive changes.

## 6. Browser evidence

Store generated evidence under an ignored directory such as:

```text
test-results/v1.9.1/
```

Do not commit generated screenshots, logs, `.playwright-cli` output, `node_modules`, secrets or temporary machine-specific files. Reproducible scripts and concise documentation may be committed under `tests/`.

For illustration contact sheets:

```bash
bun x tsx tests/v1.9.1/render-illustration-contact-sheet.tsx
```

The generated HTML/PNG output is evidence only.

## 7. Git hygiene

Before committing, run and inspect:

```bash
git status
git diff
git diff --stat
git diff -- package.json bun.lock
```

Confirm:

- `package.json` and `bun.lock` remain synchronised;
- no unrelated local work is overwritten;
- no credentials or protected commercial source are present;
- internal documentation is not copied into the public build;
- generated evidence is ignored.

Commit with a descriptive message. For v1.9.1 the suggested message was:

```text
feat: implement v1.9.2 impeccable design refinements and performance improvements
```

Push only the authorised development branch:

```bash
git push origin feature/v1.9-artwork-system
```

## 8. GitHub Pages deployment

The existing workflow is `.github/workflows/preview-pages.yml`. If GitHub CLI is authenticated and the branch is authorised for the `github-pages` environment, run:

```bash
gh workflow run preview-pages.yml --ref feature/v1.9-artwork-system
```

Then identify the run for the exact new commit and monitor it:

```bash
gh run list --workflow=preview-pages.yml --branch feature/v1.9-artwork-system --limit 5
gh run watch <run-id>
```

Do not bypass an environment protection failure. Report the exact restriction instead.

## 9. Hosted verification

Only after the deployment succeeds, test the hosted site:

```text
https://recca004.github.io/Agence-25-Website-Implementation/
```

Verify:

- all 17 public routes plus the 404 fallback;
- direct nested access and browser refresh;
- dark and light mode;
- responsive process connector behaviour;
- all five service illustrations;
- particle fields;
- Hero-to-Work animation;
- no horizontal overflow;
- no broken internal links;
- GitHub Pages base-path assets.

Capture hosted screenshots separately from localhost screenshots. Never report hosted publication as successful until the hosted version itself has been verified.

## 10. Documentation updates

When a phase changes design or implementation behaviour, update the relevant files:

- `docs/PRD.md`
- `docs/DESIGN.md`
- `docs/DESIGN-SYSTEM.md`
- `docs/ARTWORK-SYSTEM.md`
- `docs/IMAGE-INDEX.md`
- `docs/IMPLEMENTATION-STATUS.md`
- `docs/CHANGELOG.md`
- phase-specific review documentation

Record actual executed commands and results. Do not claim approval, performance improvement, accessibility compliance or hosted verification without evidence.
