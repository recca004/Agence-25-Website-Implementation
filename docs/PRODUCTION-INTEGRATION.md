# Production Integration — v1.11

Status: **prepared and mock-tested; nothing is live in production.** This document
separates verified facts, prepared implementation, and decisions that only the
owner can make. No credential, provider capability or business fact is assumed.

---

## 1. Infrastructure audit (publicly verifiable facts, December 2026)

Gathered without any credentials — DNS records and public HTTP responses only.

| Fact | Evidence |
|---|---|
| `agence25.com` is live, running **WordPress on PHP 8.4** | `X-Powered-By: PHP/8.4.28`, `wp-json` Link headers |
| Hosting provider appears to be **cloudwebhosting** (shared/cPanel-style) | SPF record includes `_spf.cloudwebhosting.com` |
| Site IP `165.140.70.8`; `www` 301-redirects to the bare domain | DNS + HTTP observations |
| **Email is hosted on the same server** (MX = `agence25.com` itself) | MX record |
| SPF already configured, incl. `relay.mailchannels.net` | TXT record `v=spf1 a mx ip4:165.140.70.8 …` |
| DKIM/DMARC: **not verified** — requires owner check of DNS | no public TXT evidence gathered |
| Existing site is multilingual with many indexed URLs | `/de/…`, `/fr/…`, `/our-services/…`, `/tool/…` pages enumerated via the public REST API |
| Existing forms appear to use captcha services | `Permissions-Policy` for recaptcha/hCaptcha domains |
| Analytics/Search Console properties: **unknown — owner input required** | not publicly visible |
| Backup/rollback options on the host: **unknown — owner input required** | requires hosting access |

### Existing URLs that need redirect mapping at migration

From the public REST API (sample, complete enumeration required before launch):

- `/`, `/de/`, `/fr/` home variants (`digital-marketing-agency` slugs)
- `/our-services/`, `/de/unsere-dienstleistungen/`, `/fr/nos-services/`
- `/our-services/ai-automation/` (and presumably sibling service pages)
- `/tool/common-project-requests/`, `/tool/ai-readiness-quiz/`, `/tool/digital-presence-assessment/`, `/dynamic-pricing-calculator/`
- `/seo-optimer/`

**Decision needed:** which tools/calculators migrate, which retire, and the
redirect target for every retired URL. This is an owner decision because the
tools may carry business value (SEO, lead capture).

---

## 2. Backend options comparison

| | A. Existing hosting backend | B. Small serverless backend | C. Managed form service |
|---|---|---|---|
| What | PHP endpoint on the current host using its existing mail | e.g. Cloudflare Workers / Netlify Forms-style function + hosted store | e.g. Formspree/Basin-class service |
| Cost | CHF 0 additional (within existing hosting) | CHF 0–5/month typical free tier | CHF 8–20/month for acceptable limits |
| Data location | Same location as current hosting (owner to confirm — likely EU/Swiss) | Provider-dependent, often US unless configured | Provider-dependent, often US/EU configurable |
| Maintenance | Small PHP file + host mail config | Runtime + deploy pipeline + secret management | Minimal; vendor dependency |
| Email deliverability | SPF already in place on this infrastructure | Requires new sender domain setup (SPF/DKIM/DMARC) | Handled by vendor, own domain verification needed |
| Fits current infra | Yes — mail and hosting already there | Adds a second platform | Adds an external processor (DPA required) |
| Lock-in/risk | Tied to current host quality | Low vendor lock-in, more moving parts | Vendor dependency, per-submission pricing |

**Recommendation: Option A — a small endpoint on the existing hosting**, because
mail delivery infrastructure (SPF, MX) already exists there, no new processor or
paid service is needed, and data stays where the business already hosts email.
Option B is the documented fallback if the host's PHP runtime proves unsuitable
(no outbound API access, poor deliverability, or the owner prefers separating
the form backend from the web host). Option C is acceptable only with a DPA and
owner approval of the data location.

No service has been purchased or created. Provider approval and credentials are
**owner decisions** and remain open.

---

## 3. Prepared implementation (mock-tested, not activated)

Implemented and tested locally in this release:

- **Shared contract** `src/lib/requests/contract.ts` — request types
  (general-contact, technical-support, partnership, billing, project-enquiry,
  other), statuses (new, in-review, awaiting-response, in-progress, closed),
  validation rules, length limits, header-injection protection, references
  (`GC-20251211-XXXX` format), duplicate fingerprints, spam heuristics.
- **Client transport** `src/lib/requests/transport.ts` — environment-driven:
  no endpoint configured → honest local-validation mode (current preview);
  `VITE_REQUESTS_ENDPOINT` configured → HTTPS POST adapter.
  **No API keys or secrets in VITE variables or client code — ever.**
- **Submission state machine** `src/lib/requests/submission.ts` — editing,
  sending, accepted, network failure, server failure, rate-limited, duplicate,
  retry, edit; entered data always preserved in the form, never in the machine.
- **Server reference implementation** `server/` — provider-agnostic handler
  (validation → spam → rate limit → dedupe → store → notify), minimal private
  request store with review/export/delete, email composition for owner
  notification and customer receipt.
- **28 automated tests** (`bun test tests/v1.11/`) cover validation, spam,
  duplicates, rate limiting, every transport outcome, every state-machine
  transition, end-to-end handler flow including email-failure honesty, and
  store management operations.

The production adapter for Option A is a thin translation layer: the same
handler pipeline semantics implemented in PHP (or a small Node service if the
host supports it), documented in §6. It has **not** been written because writing
untestable production code for an unapproved provider would be theatre; the
tested TypeScript reference implementation is the contract every adapter must
satisfy.

---

## 4. Security and data handling (implemented + required)

Implemented in the prepared pipeline:

- server-side validation as the authoritative layer (client validation is convenience)
- length/size limits per field; single-line enforcement on header-bound fields
- validated enum values for service and contact reason
- honeypot field (`homepage`, invisible, `aria-hidden`, `tabindex=-1`) + submission-timing heuristic
- fixed-window rate limiting (5 per 10 minutes per client key, configurable)
- duplicate prevention via normalized content fingerprint
- visitor addresses only ever in `Reply-To`, never in `From`
- safe error responses (no internals leaked); stored-before-notify so a mail
  failure never loses an accepted request and never falsely reports success

Required at deployment (documented, owner/provider dependent):

- HTTPS everywhere (host already serves HTTPS), HSTS at production launch
- endpoint restricted to POST, JSON content-type, same-origin/CSRF token or origin check
- store access restricted (outside webroot or authenticated)
- retention policy: **owner decision** (suggestion: delete or anonymize requests
  12 months after closure; export before deletion)
- data-processing documentation for the privacy policy (host, mail provider)

Secrets stay server-side in environment configuration of the host. They are
never committed, never in client bundles, never in screenshots or reports.

---

## 5. Email flows (prepared, tested with mock mailer)

**Owner notification** — to the approved owner address, from the verified agency
sender, `Reply-To` = visitor. Subject carries reference and type:
`[GC-20251211-8F3K] General contact: <subject>`. Body: reference, type,
timestamp, submitted fields — only what processing needs.

**Customer receipt** — to the visitor, from the verified agency sender.
Confirms receipt with the reference; deliberately promises **no response time**.
Both flows tested in the integration suite (sender correctness, reply-to,
injection-safe subjects, no false promises).

DNS: SPF already includes the host and mailchannels relay. DKIM signing and a
DMARC policy must be verified/enabled on the existing host **by the owner or
whoever controls the DNS** — no DNS records have been changed.

---

## 6. Request management

Minimal private store — no CRM, no public admin panel. Workflow:

```
new → in-review → awaiting-response → in-progress → closed
```

- Owner notification email is the primary alert; the store is the backup record.
- Authorised operations (implemented in the reference store, tested): list with
  filters, read, update status, export all as JSON, delete by reference.
- Production adapter maps these onto either a small SQLite database or the
  host's database; access protected by the host's authentication or an
  owner-held token. Suitable existing-tool alternative: requests arrive by
  email and are managed in the existing mailbox with labels — acceptable at low
  volume, documented as the zero-build option; the store adds review/export/
  delete robustness either way.

---

## 7. Environments and production configuration

| Environment | Purpose | Form behavior | Indexing |
|---|---|---|---|
| Local development | dev server, unit tests | local-validation or mock transport | n/a |
| GitHub Pages preview | design/content review (this site) | **local-validation only — never real requests** | `noindex,nofollow` (permanent) |
| Private integration staging | credentialled end-to-end testing before launch | real endpoint, test data only | noindex, access-restricted |
| Production `agence25.com` | live business | real endpoint | indexed |

Configuration is explicit: `VITE_REQUESTS_ENDPOINT` unset for every preview
build; the production build alone receives the endpoint through the deployment
environment. The preview workflow never defines it — verified by the fact that
no endpoint variable exists anywhere in the repository or CI configuration.

**Production deployment package — built and verified in v2.0-rc.1** (not deployed):

`npm run build:production` produces the verified root-domain package:

- root asset paths (`/assets/...`) — verified in the built output
- 54 prerendered localized routes + 3 localized error pages (~2.3 MB static HTML)
- production canonicals and reciprocal hreflang on `https://agence25.com` — verified
- `sitemap.xml` with 54 production URLs and alternates; `robots.txt` production form
  referencing the sitemap
- **indexing protection intact**: every page still carries `noindex, nofollow`. The
  launch switch is the documented removal of that single meta line (robots.txt already
  permits crawling, so indexing activates immediately without a second change)
- security headers for the host configuration (`.htaccess` or control panel):
  `Strict-Transport-Security` (after HTTPS verification), `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: SAMEORIGIN` (or CSP `frame-ancestors`), `Referrer-Policy: strict-origin-when-cross-origin`,
  `Content-Security-Policy` scoped to self-hosted assets + the same-origin request endpoint
  (the React/Three.js bundle needs no external script sources; verify against the real
  deployment before enforcement — start with `Report-Only`)
- compression (gzip/brotli for static assets) and cache rules: hashed `/assets/*` immutable
  long-lived, HTML no-cache or short-lived
- real HTTP 404 for unknown paths: the prerendered localized error pages are served with
  status 404 through host configuration (static hosting rules or the PHP fallback)
- secrets: the PHP adapter configuration lives outside the web root; nothing secret is in
  the package (verified — the endpoint and secrets are environment-only)
- redirect map for legacy WordPress URLs (§1 + `docs/WORDPRESS-MIGRATION-INVENTORY.md`) —
  requires owner decisions on tools before finalization
- the request storage database lives outside the public web root — never deployed inside it

**Rollback procedure**: the current WordPress installation stays untouched in place until
cutover verification is complete. Deployment uses a parallel directory or staging vhost,
never in-place overwrite. Rollback = restore the web root/DNS target to the WordPress
installation, which is never deleted during migration. Verified backup (files + database)
before any change; documented cutover window with the owner.

---

## 8. Owner decision checklist (missing facts only)

Legal/business identity:
1. Legal operator name and legal form (e.g. sole proprietorship, GmbH/Sàrl)
2. Business address for the legal notice
3. Public contact email to publish (if any beyond the form)
4. Phone number intended for publication, or confirmation to omit
5. UID/VAT status and number where applicable

Data/processing:
6. Confirm hosting provider identity and data-center location (cloudwebhosting?)
7. Email provider confirmation + whether DKIM/DMARC are active
8. Retention period for form requests (suggestion: 12 months after closure)
9. Notification address(es) for form requests
10. Request management destination: minimal store on host vs mailbox labels
11. Analytics preference: none / privacy-friendly (e.g. Matomo, Plausible) / GA4

Migration:
12. Which existing tools/calculators migrate, which retire (redirect map)
13. Backup verification and cutover window approval
14. Approval of backend Option A — the PHP adapter is prepared and locally verified
   (33/33 HTTP boundary checks); approval means: hosting access, secrets generation,
   cron setup, staged delivery test
15. Test recipient addresses for the staged email-delivery test

Nothing above has been invented or assumed; legal pages remain unapproved
drafts until the owner reviews them with these facts supplied.
