# Agence 25 — GitHub Pages Preview Guide

Version 1.8 · 9 December 2026  
Preview URL target: `https://recca004.github.io/Agence-25-Website-Implementation/`

---

## 1. Subpath Configuration

- `vite.config.ts` reads `VITE_SITE_BASE || '/'` (and GitHub Actions `preview-pages.yml` passes `--base "$base"` using `actions/configure-pages@v5`).
- Default root development and builds (`npm run dev`, `npm run build`) run with `'/'`.
- Local GitHub Pages preview builds (`npm run build:gh-pages`) set `VITE_SITE_BASE=/Agence-25-Website-Implementation/`.
- `src/utils/sitePath.ts` (re-exported by `src/utils/navigation.ts`) provides idempotent `getSiteBase()`, `sitePath()`, and `stripSiteBase()` helpers so all client routes, `pushState` navigation, and `/images/projects/*.webp` references resolve cleanly under both `/` and `/Agence-25-Website-Implementation/`.

---

## 2. Static Multi-Route Generation (`scripts/prepare-pages-preview.mjs`)

After `vite build`, `scripts/prepare-pages-preview.mjs` generates `index.html` entry points inside `dist/` for all 17 canonical routes (preserving the synchronous pre-paint `agence25-theme` FOUC script), injects `<meta name="robots" content="noindex, nofollow" />`, creates `.nojekyll` and `dist/404.html`, verifies all 4 bundled project `.webp` files, and asserts private files (`docs`, `.env`, `.env.example`, `assets/aistudio`) are excluded:

- `/` (`dist/index.html`)
- `/about/`
- `/work/`, `/work/tcm-praxis-weissenberger-lu/`, `/work/samaritains-fribourg/`, `/work/lia-noble/`, `/work/ecrin-du-felin/`
- `/services/`, `/services/web-design/`, `/services/online-booking/`, `/services/e-commerce/`, `/services/ai-automation/`, `/services/website-care/`
- `/process/`
- `/contact/`
- `/privacy-policy/`
- `/legal-notice/`
- `dist/404.html` fallback (renders SPA `NotFoundPage`)

---

## 3. Manual Workflow Deployment (`.github/workflows/preview-pages.yml`)

The existing manual `workflow_dispatch` workflow in `.github/workflows/preview-pages.yml` runs `bun install --frozen-lockfile`, `bun run lint`, `bun run build --base "$base"`, `bun scripts/prepare-pages-preview.mjs`, and deploys `dist/` via `actions/deploy-pages@v4`.

> Note: Sandbox environments without `.git` / GitHub CLI credentials cannot commit or push directly to GitHub. When synced to the repository, trigger **Deploy design preview to GitHub Pages** from the repository's **Actions** tab.
