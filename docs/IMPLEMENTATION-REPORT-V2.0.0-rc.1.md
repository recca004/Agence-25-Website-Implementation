# Agence 25 — v2.0.0-rc.1 Final Consolidated Report

**Date:** 2026-12-11
**Branch:** `feature/v1.9-artwork-system`
**Version:** `2.0.0-rc.1`
**Status: verified release candidate awaiting production launch approval. Nothing is live in
production: WordPress untouched, DNS unchanged, no real submissions accepted anywhere, analytics
inactive, indexing protection intact on every build.**

Final commits (in order):

| Commit | Content |
|---|---|
| `a4de7d4` | Phase 2 — PHP production adapter verified at the HTTP boundary |
| `ebf46ee` | Phase 8 — privacy policy describes actual production processing |
| `e44bd9e` | Phase 9 — production root build verified + deployment package docs |
| `b400eb4` | Phases 11–12 — version bump, status, changelog, launch package |
| `3164613` | Design refinement — decorative eyebrow accent bars removed |
| `09873d1` | Fix — switching to English re-applied the active locale prefix |
| `4b275c8` | Docs — changelog + status for the final-review corrections |

Preview: https://recca004.github.io/Agence-25-Website-Implementation/ (noindex,nofollow).
Preview deployment: workflow run `48838640391` — full CI validation green (frozen install,
TypeScript, mandatory backend tests, build, mandatory acceptance gate) before publish.
Repository: https://github.com/recca004/Agence-25-Website-Implementation

---

## 1. Completed development phases

All twelve phases executed; no development-phase work is blocked on the owner's side other than
the approval/decision items consolidated in `docs/LAUNCH-APPROVAL-V2.md`:

1. **Backend corrections** — done, 58/58 automated tests.
2. **PHP hosting adapter + email design** — done, 33/33 local HTTP boundary checks.
3. **Production SEO** — done (within the preview noindex boundary).
4. **AEO/GEO evidence-led content** — done; structured data from verified visible content only.
5. **French and German versions** — done; 54 public routes; translations marked pending owner review.
6. **Analytics preparation** — done; inactive everywhere until owner approval.
7. **WordPress migration inventory** — done; 179 URLs inventoried and classified.
8. **Legal and privacy** — production-aware drafting done; owner-fact placeholders remain blockers.
9. **Production build and hosting package** — done; `npm run build:production` verified.
10. **Visual/accessibility review** — done for automated + manual browser checks; screen-reader
    manual checks pending (tool availability), honestly marked below.
11. **Final acceptance** — done; all gates green; deployed preview verified live.
12. **Launch approval package** — done; `docs/LAUNCH-APPROVAL-V2.md` is the decision surface.

## 2. Backend corrections and security results

Independent-review risks corrected at the source (TypeScript reference implementation):

- **Acceptance/delivery decoupling.** HTTP 201 follows durable atomic storage only; owner
  notification and customer receipt carry independent pending/sent/failed states with persisted
  retry attempts. Email delivery is never reported as successful unless confirmed, and never
  blocks acceptance.
- **Idempotency.** Client-generated idempotency keys: a network retry returns the original
  reference — no duplicate record, no duplicate notifications. Concurrent identical submissions
  produce exactly one record (verified in the boundary suite).
- **Runtime validation.** All HTTP input treated as untrusted: runtime types validated before
  string access; controlled 400s for invalid JSON, unknown kinds, wrong types, unsupported enums,
  invalid metadata, unexpected fields; 413 oversized bodies; 405 wrong methods; 403 foreign
  origins. Error responses never leak internals or visitor data.
- **References and duplicates.** Collision-safe typed references with database uniqueness;
  protected HMAC fingerprints replace raw-content fingerprints; duplicate window with legitimate
  repeats allowed after it; uniqueness verified across rapid insertions.
- **Persistent storage.** SQLite (`bun:sqlite` reference / PDO in the PHP adapter) outside public
  access; records persist across restarts; rate-limit counters persistent; authenticated review,
  filtering, status transitions, export and deletion.
- **Test evidence.** 58/58 automated tests pass, including 25 real HTTP boundary tests covering
  network interruption, concurrency, repeated submissions and the retry queue.

## 3. Actual provider integration status

- **Hosting:** the existing shared hosting is the prepared target (Option A). The PHP adapter is
  written, locally verified, and documented in `server/php/README.md`. Nothing is deployed to the
  hosting account; access and approval are owner items.
- **Preview:** GitHub Pages static preview remains in honest local-validation mode — no endpoint
  configured anywhere in the preview build (verified by scan in every i18n gate run).
- **DNS/email:** SPF verified present on the live domain; DKIM/DMARC status unconfirmed — owner
  verification item. No DNS records touched.

## 4. Email and database test results

- **Design correction discovered during testing:** synchronous `mail()` blocked the PHP request
  path (~4.2s per request on the dev machine, sometimes hanging the server) and `mail()` warnings
  could corrupt JSON responses. The adapter was redesigned to uniform worker-based delivery:
  acceptance never depends on mail transport health; a pluggable transport (`mail` in production,
  `log` for staging) keeps the request path fast and deterministic; the worker retries
  pending/failed notifications up to the attempt limit.
- **Verified end-to-end through the log transport:** composed owner-notification and
  customer-receipt content (reference present, no response-time promises, no CR/LF header
  injection), persisted notification states, worker authentication, admin operations.
  PHP boundary: **33 passed, 0 failed**.
- **Real SMTP delivery is intentionally untested** — it requires the access-restricted staging
  environment and approved test recipients (owner items 6/10 in the launch checklist).

## 5. English, French and German page inventory

18 neutral routes × 3 languages = **54 prerendered public pages** plus localized error handling
(verified by count in the i18n gate, not hard-coded assumption):

- Home, Work overview, 4 case studies, Services overview, 5 service pages, Process, About,
  Contact, Start a project, Privacy Policy, Legal Notice — each at `/`, `/fr/`, `/de/`.
- Per page: localized title/description/OG, `<html lang>` (`en`/`fr`/`de-CH`), reciprocal
  hreflang (en/fr/de/x-default), matching-language canonical, meaningful static HTML in the
  correct language (marker-string proof per locale), localized form labels, validation errors,
  confirmation messages, accessibility labels and email templates.
- Prices and confirmed business facts identical across languages; translations marked pending
  owner review everywhere.
- Language switching opens the corresponding page with service preselection preserved.

## 6. SEO, AEO and GEO implementation

- Unique titles and meta descriptions per route per locale; production canonical URLs
  (`https://agence25.com` — correct even in preview because preview is noindex); Open Graph
  metadata with absolute image URLs; XML sitemap with 54 entries and reciprocal alternates;
  robots configuration split (preview `Disallow: /`, production crawling + sitemap via
  `SITE_ENV=production`); accurate headings; descriptive internal links; image alternative text;
  meaningful initial HTML everywhere; real HTTP 404 behaviour verified per locale.
- AEO/GEO: service explanations, direct answers, pricing guidance (approved figures identical
  across languages), service-specific FAQs, process explanations — from verified gaps only.
  No rankings or AI-citation promises made anywhere; no missing-measurement messages restored;
  the four project evidence inventories remain internal.

## 7. Structured data validation

JSON-LD per route per locale (`src/data/structuredData.ts`): Organization + ProfessionalService,
WebSite, Service, BreadcrumbList — generated only from verified visible content. No invented
reviews, ratings, aggregate scores, results or business identifiers. Validated as parseable
JSON-LD in the acceptance gate across all probed routes.

## 8. Analytics configuration

- Consent-aware tracker (`src/lib/analytics/tracker.ts`): inactive by default everywhere;
  approved event set enforced by tests (page views, service/case-study visits, CTA clicks, form
  starts, accepted submissions only — conversions fire only after backend acceptance, never on
  retries); no personal form data in any event (contract tested); preview/synthetic traffic
  excluded.
- Existing live stack inventoried: GTM-KL3PK4T, GA4 G-CB0DDNWVGP, Microsoft Clarity, Facebook
  pixel — reuse/replace decision is owner item 13 (`docs/MEASUREMENT-PLAN.md`).
- Search Console + sitemap submission instructions in the measurement plan; not executed.

## 9. Legacy URL migration and redirect map

`docs/WORDPRESS-MIGRATION-INVENTORY.md`: 179 live URLs inventoried across all sitemaps and
classified migrate / preserve / replace / retire / pending-owner-decision. The live site uses
translated slugs (e.g. `/fr/...` with French slugs) — the redirect-map challenge is documented
with the mapping approach. Host-level permanent redirects are prepared as instructions but not
finalized: they depend on owner decisions for tools and the blog. WordPress untouched.

## 10. Existing tools migration decisions

Inventoried: common project requests, AI readiness quiz, digital presence assessment, dynamic
pricing calculator, SEO analysis tool, 58 blog articles and the restaurant-marketing cluster.
None silently deleted; each carries a classification proposal but the final decision is owner
items 14–15. Redirects for retired items cannot be finalized until those decisions exist.

## 11. Legal and privacy status

- Privacy policy rewritten production-aware in EN/FR/DE with honest dual-state framing (accurate
  for the preview today and for production at launch): browsing data, enquiry forms, storage,
  retention framing, processors, international transfer framing, analytics consent gating,
  cookies/local storage, user rights.
- Legal notice structured in all three languages with owner-fact placeholders.
- **Not invented:** legal operator details, address, UID/VAT — these are owner items 1–3 and
  remain marked launch blockers in the documents themselves. No consent banner introduced without
  the analytics decision; the tracker blocks everything until an explicit choice exists.

## 12. Accessibility findings

Target WCAG 2.2 AA — verified by measurement, not claim:

- Acceptance gate accessibility probes: 0 failures across all 55 probed routes (all languages;
  EN in both themes), including keyboard access, visible focus, contrast measurements, reduced
  motion, zoom/reflow viewport probes (17 widths), WebGL fallback.
- Manual browser verification this final round: French contact form — all 7 fields labelled,
  all 7 with visible focus indication, skip link present; light-theme body contrast measured
  **17.92:1** (AA requires 4.5:1); German legal page at 390px — no horizontal scrolling possible
  (`overflow-x: clip` guard verified working), correct hyphenless wrapping, all images carry alt;
  tablet 768px French service page — zero horizontal overflow; language-switcher and theme-toggle
  aria-labels correctly localized.
- **Honestly pending:** manual screen-reader passes (NVDA/JAWS/VoiceOver) — tools not available
  in this environment. Full compliance is not claimed from automated tests alone.

## 13. Performance measurements

Fresh probe on the final build (PERF probe, 5 key routes): **CLS 0 on every measured route**,
zero failures. Route-level code splitting effective: non-home routes transfer ≈445–490 KB of
uncompressed scripts (≈130–150 KB gzip per bundle analysis); the homepage carries the Three.js
artwork (≈1.2 MB uncompressed; the library chunk is cached across routes). CSS ≈48 KB.
Meaningful prerendered HTML ships in every route (54 × ~44 KB average), so first paint is
contentful without JavaScript.

## 14. Complete link audit

Final audit against the fixed build: **1502 internal links inventoried across all languages —
1502 pass, 0 fail, 0 unverified**; no external/mailto/tel links are currently published
(artifact: `test-results/v1.9.2/link-audit.json`, regenerated 2026-12-11T17:24Z).

## 15. Code Guardian measurements

Pre-push validation chain green on the final commits: frozen dependency install, TypeScript
`--noEmit` clean, GitHub Pages build, production-root build, mandatory backend tests 58/58,
acceptance gate pass. The same chain ran green in CI for deployment run `48838640391`. Hook
tests and the static/visual audits are part of that chain; no known violations.

## 16. Production package and staging status

- `npm run build:production` verified: root asset paths, production canonicals, production
  robots+sitemap — while every page keeps `noindex, nofollow` until the documented launch switch.
- PHP adapter package documented (`server/php/README.md`): directory layout with `storage/`
  outside the web root, environment-only secrets, worker cron requirement, admin endpoints.
- No staging environment exists yet — requires hosting access (owner item 6).

## 17. Backup and rollback procedure

Documented in `docs/LAUNCH-APPROVAL-V2.md` §3–4: verified WordPress backup before anything;
parallel deployment — never in-place overwrite; rollback is restoring the web root target to the
untouched WordPress installation (minutes, not hours); WordPress removal is a separate later
decision after monitoring.

## 18. Exact commits and deployment links

- Final implementation head: `4b275c8` (see table at top for all v2.0 commits); this report and
  the launch-package cross-reference are committed on top as documentation-only commits.
- Branch: https://github.com/recca004/Agence-25-Website-Implementation/tree/feature/v1.9-artwork-system
- Preview deployment run: https://github.com/recca004/Agence-25-Website-Implementation/actions/runs/48838640391
- Live preview: https://recca004.github.io/Agence-25-Website-Implementation/ — verified deployed
  with the final fixes: EN language-switch targets correct in static HTML and live clicks,
  noindex intact, robots blocking, 54-entry sitemap, assets resolving, zero endpoints/secrets in
  the bundle.
- `main` unchanged, as required.

## 19. Owner actions still required

Consolidated in `docs/LAUNCH-APPROVAL-V2.md` §2 — 18 items in four groups: business/legal facts
(operator, address, UID/VAT, translation approval), backend activation (hosting access, secrets,
notification address, cron mechanism, test recipients, DKIM/DMARC), data/privacy (retention,
analytics decision), migration (tools/blog decisions, redirect-map approval, cutover window,
final explicit approval).

## 20. Final launch checklist status

| Item | State |
|---|---|
| Merge into `main` | **not done — requires owner approval** |
| Replace WordPress | **not done — requires owner approval** |
| Production DNS changes | **not done — requires owner approval** |
| Publish unapproved legal content | **not done — owner facts outstanding** |
| Accept real customer submissions | **not done — backend inactive everywhere** |
| Activate production analytics | **not done — owner decision outstanding** |
| Remove indexing protection | **not done — noindex,nofollow verified on every page** |
| Submit production sitemap | **not done — instructions prepared** |

---

## Final-review corrections (post-first-rc.1-build)

Two verified defects were found and corrected in the final review round, after the first
`2.0.0-rc.1` build:

1. **Switching to English from any localized page was broken.** English lives unprefixed at the
   root, so EN switch targets were indistinguishable from neutral navigation input and the
   pipeline re-applied the active locale prefix — the English switch on FR/DE pages pointed back
   at the active locale in both static HTML and live navigation. FR↔DE directions only ever
   worked by accident, which is why earlier FR→DE verification missed it. Fixed at the source
   with explicit target-locale disambiguation; regression pinned in the i18n gate (static and
   behavioural →EN coverage). Verified live on the deployed preview.
2. **Decorative eyebrow accent bars** were removed across all pages per the refined hairline
   construction rule (design documentation updated to match) — completed prior-session work that
   had never been committed; validated and committed.

Both corrections: acceptance gate 0 failures, i18n gate 0 failures, CI deployment validation
green, live verification passed.

**Bottom line: v2.0.0-rc.1 is a verified release candidate. Every gate is green, the deployed
preview is verified, and all remaining work is owner decisions — consolidated in
`docs/LAUNCH-APPROVAL-V2.md`.**
