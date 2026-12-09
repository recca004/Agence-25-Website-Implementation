# Agence 25 — Development, Testing and GitHub Preview Workflow

This document is the practical workflow for future development sessions. It reflects the v1.9.1 implementation and repository protections.

## 1. Project locations and branch rules

- Local project: `E:\Agence 25\Agency System\Projects\Agence-25-Website-Implementation`
- Repository: https://github.com/recca004/Agence-25-Website-Implementation
- Development branch: `feature/v1.9-artwork-system`
- Production/reference branch: `main`
- Public GitHub Pages preview: https://recca004.github.io/Agence-25-Website-Implementation/

Do not merge the development branch into `main`, force-push, change deployment protections, or publish to `agence25.com` unless the owner explicitly approves that exact action.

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

## 3. Design authority

Before changing UI, read in this order:

1. `docs/PRD.md`
2. `docs/DESIGN.md`
3. `docs/DESIGN-SYSTEM.md`
4. `docs/ARTWORK-SYSTEM.md`
5. `docs/V1.9.1-VISUAL-REVIEW.md`
6. relevant page/component source files

The Agence 25 design system takes priority over generic MCP or skill recommendations. Preserve the 1760px shared container, horizontal gutter scale, Inter Variable / Geist Mono Variable typography, rectangular geometry, 1px hairlines, brand colours, dark/light themes and existing copy.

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

Then run browser regression tests against the local preview. Core v1.9 coverage:

```bash
node tests/v1.9/final-acceptance.cjs
node tests/v1.9/supplemental-acceptance.cjs
node tests/v1.9/boundary-check.cjs
node tests/v1.9/link-regression-check.cjs
node tests/v1.9/form-regression-check.cjs
node tests/v1.9/zoom-check.cjs
node tests/v1.9/zoom-layout-check.cjs
```

v1.9.1-specific coverage:

```bash
node tests/v1.9.1/v191-acceptance.cjs
```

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
feat: refine v1.9.1 service artwork, layouts and responsive process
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
