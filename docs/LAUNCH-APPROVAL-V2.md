# Agence 25 — v2.0.0-rc.1 Production Launch Approval Package

**Status: release candidate verified — awaiting explicit owner approval. Nothing in this
document has been executed against production. WordPress is untouched, DNS is unchanged,
no real submissions are accepted anywhere, analytics is inactive, indexing protection is
intact on every build.**

This package consolidates everything the owner needs to decide, and everything the
deployer needs to execute, for production launch. Details live in the referenced
documents; this is the single decision surface.

---

## 1. What exists and is verified

- Trilingual website (EN root, `/fr/`, `/de/`): 54 prerendered public pages + localized
  error pages, hreflang, canonicals, structured data, sitemap — all gates green.
- PHP request endpoint (`server/php/`) prepared for the existing hosting — 33/33 local
  HTTP boundary checks — plus the TypeScript reference implementation (58/58 tests).
- Production build command verified: `npm run build:production`.
- WordPress migration inventory with redirect requirements.
- Privacy policy production-aware in three languages; legal notice structured with
  owner-fact placeholders.

## 2. Owner decisions required before launch (consolidated checklist)

### Business/legal facts (populate legal pages)
1. Legal operator name and legal form — the live site publishes "Agence 25 Neita";
   confirm this is current and correct for the legal notice.
2. Confirm the published address (Grünhaldenstrasse 37, 8052 Zürich), phone and
   contact email as currently published on agence25.com — or supply corrections.
3. UID/VAT status and number where applicable.
4. Review and approve the French and German translations (all marked pending review).

### Backend activation
5. Approve backend Option A (PHP endpoint on existing hosting — prepared and verified),
   or instruct evaluation of alternatives.
6. Provide hosting access for deployment; confirm hosting provider identity, data-center
   location, and whether a data processing agreement exists.
7. Generate/approve secrets: `A25_FINGERPRINT_SECRET`, `A25_ADMIN_TOKEN` (random 32+ chars).
8. Confirm owner notification address and whether customer receipts are sent.
9. Confirm the cron/scheduled-task mechanism on the hosting account (**required** —
   notifications are delivered exclusively by the worker).
10. Approve test recipient addresses for the staged real-delivery email test.
11. Confirm DKIM/DMARC status (SPF verified present); approve any DNS changes — none are
    made without approval.

### Data/privacy
12. Retention period for stored enquiries (suggestion: 12 months after closure).
13. Analytics decision: keep existing GA4/Clarity/Facebook stack, replace with
    privacy-friendly analytics, or none. The prepared tracker activates only after this
    decision; consent requirements depend on the choice (see `docs/MEASUREMENT-PLAN.md`).

### Migration
14. Decide each existing tool/calculator: migrate / preserve separately / retire with
    redirect (inventory §5.2–5.3).
15. Decide blog (58 articles) and restaurant-marketing cluster fate.
16. Approve the redirect map once finalized from these decisions.

### Cutover
17. Approve backup verification and the cutover window.
18. Final explicit approval: merge to main, replace WordPress, remove indexing protection,
    activate endpoint + analytics, submit sitemap.

## 3. Deployment procedure (once approved)

1. Verify backup of the existing WordPress installation (files + database) — restorable.
2. Deploy the static package (`npm run build:production` output) to a parallel directory
   or staging vhost — never in-place overwrite of WordPress.
3. Deploy `server/php/` with `storage/` outside the web root; configure environment
   variables per `server/php/README.md`; verify the database file is not web-accessible.
4. Configure the worker cron (5-minute interval suggested); verify one pass manually.
5. Configure security headers, HTTPS redirect, compression and cache rules, real-404
   mapping, and the approved legacy redirects (details in
   `docs/PRODUCTION-INTEGRATION.md` §7).
6. Staged verification with test data only: submit through both forms in all three
   languages; confirm storage, worker delivery to approved test recipients, receipt
   references, admin review/export/delete; confirm noindex still present.
7. Cutover: point the web root to the new installation. WordPress remains in place.
8. Post-cutover verification: all 54 routes, forms end-to-end, redirects, 404s, headers.
9. Only after verified cutover: remove the `noindex, nofollow` meta line (the documented
   launch switch — robots.txt already permits crawling), activate approved analytics,
   submit the sitemap in Search Console.
10. Monitor for one week; only then consider WordPress removal (separate decision).

## 4. Rollback procedure

Rollback at any point before step 10 is: restore the web root/DNS target to the
WordPress installation — it is never deleted or modified during migration. Maximum
expected downtime minutes, not hours. After step 10, rollback additionally means
re-pointing DNS/web root; the WordPress backup remains the restore path.

## 5. Explicit non-actions (nothing below has been done)

- No merge into `main`. No production DNS changes. No replacement of the live site.
- No real customer submissions accepted anywhere. No analytics active.
- No indexing protection removed. No sitemap submitted. No legal content approved.
- The mock-tested/prepared backend is not represented as production-ready anywhere.

## 6. Verification evidence (v2.0.0-rc.1)

- Acceptance gate: 0 failures across 55 probed routes (all languages; EN in both themes)
  including the complete link audit (inventoried per-language).
- i18n gate: 0 failures — 54 localized routes, sitemap, switching (incl. the →EN regression
  coverage added in final review), isolation.
- Backend TypeScript suite: 58/58. PHP adapter HTTP boundary: 33/33.
- TypeScript clean; frozen install; both builds green; performance probe 0 failures.
- Exact commit, deployment links and the full consolidated measurements:
  `docs/IMPLEMENTATION-REPORT-V2.0.0-rc.1.md`.
