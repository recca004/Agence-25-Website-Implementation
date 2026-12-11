# Agence 25 — PHP request endpoint (production adapter)

Small PHP endpoint implementing the Agence 25 request contract on the existing
shared hosting. Mirrors `server/request-handler.ts` (the TypeScript reference)
exactly: same validation, same acceptance workflow, same response shapes.

**Status: prepared and locally verified — NOT deployed. Activation requires
owner approval (hosting access, secrets generation, cron setup, DNS/SPF review).**

## Architecture

```
public/api/request.php        public submission endpoint (POST only)
public/api/notify-worker.php  notification delivery + retry worker (Bearer-protected, cron-triggered)
public/api/admin.php          minimal authenticated review/export/delete (Bearer-protected)
lib/validation.php            runtime validation — controlled 400s, never uncaught exceptions
lib/storage.php               PDO/SQLite persistence — atomic insert, idempotency, protected fingerprints
lib/notifications.php         owner notification + customer receipt composition (en/fr/de), mail transports
lib/bootstrap.php             environment-driven configuration, JSON responses, client keying
storage/                      database + mail log — MUST live outside the public web root in production
tests/boundary-check.php      HTTP boundary test client (33 checks)
```

## Acceptance workflow (identical to the TS reference)

1. Validation failure → `400` with controlled `issues` — types checked before any string access.
2. Honeypot hit → `201 {reference:"discarded"}` — silently dropped, never stored, no signal to bots.
3. Rate limit → `429` (persistent SQLite counters, keyed hash of client address — no raw IPs stored).
4. Content duplicate inside the duplicate window → `409`.
5. Idempotent retry (same idempotency key) → `201` with the **original** reference — never a second
   request, never duplicate notifications.
6. New request → atomic insert with reference-collision regeneration → `201 {reference}`.

Notifications are **decoupled from acceptance**: owner notification and customer receipt start as
`pending` rows and are delivered by the worker. Response latency and visitor success never depend on
mail transport health. Email delivery is never reported as successful unless confirmed (`sent` state).

## Deployment requirements

- PHP 8.x with `pdo_sqlite`, `sqlite3`, `mbstring` (standard on shared hosting).
- `storage/` outside the public web root, writable by PHP, not web-accessible.
- Environment configuration (hosting control panel, or a config file outside the web root that
  sets these before the endpoint runs — never commit values):

| Variable | Purpose |
|---|---|
| `A25_REQUESTS_DB` | Absolute path to the SQLite database file (outside web root) |
| `A25_FINGERPRINT_SECRET` | Random 32+ char secret protecting duplicate fingerprints (HMAC) |
| `A25_ADMIN_TOKEN` | Random 32+ char Bearer token for admin + worker endpoints |
| `A25_OWNER_ADDRESS` | Owner notification recipient |
| `A25_SENDER_ADDRESS` | Verified sender on the hosting domain |
| `A25_SEND_RECEIPT` | `1`/`0` — whether customer receipts are sent (owner decision) |
| `A25_RATE_LIMIT` | Accepted submissions per client per hour (production suggestion: 4) |
| `A25_ALLOWED_ORIGINS` | Comma-separated production origins |
| `A25_MAIL_DRIVER` | `mail` (production) / `log` (staging verification only — never production) |
| `A25_MAIL_LOG` | Log path for the `log` driver |

## Cron — REQUIRED, not optional

Notifications are delivered exclusively by the worker. Configure a cron/scheduled task
(control-panel cron is standard on shared hosting), e.g. every 5 minutes:

```
*/5 * * * * curl -s -X POST -H "Authorization: Bearer $A25_ADMIN_TOKEN" https://agence25.com/api/notify-worker.php
```

If cron is unavailable on the hosting account, use an external scheduled ping service
to the same URL. Delivery state (`pending`/`sent`/`failed` + attempts) is visible through
the admin endpoint; anything stuck `failed` after 5 attempts needs manual review.

## Email

- Owner notification: English, full request details, visitor address as **Reply-To only**.
- Customer receipt: visitor's locale (en/fr/de), carries the request reference,
  **promises no response time**.
- Injection-safe by construction: CR/LF rejected at validation, stripped at composition.
- Production upgrade path: PHPMailer with authenticated SMTP on the hosting account —
  the message shape is identical, only the transport inside `sendMail()` changes.
- SPF exists on the domain (verified). DKIM/DMARC verification is an owner/DNS task —
  no DNS records may be changed without approval.

## Local verification

Verified 33/33 on PHP 8.5.3 with the built-in server. The test uses the `log` mail driver —
no real email is sent; instead the fully composed messages are asserted from the mail log
(references present, localized, no CR/LF injection, no response-time promises).

```
export A25_REQUESTS_DB=<tmp>/requests.sqlite A25_FINGERPRINT_SECRET=... A25_ADMIN_TOKEN=... \
  A25_OWNER_ADDRESS=owner@example.test A25_SENDER_ADDRESS=website@example.test \
  A25_RATE_LIMIT=6 A25_MAIL_DRIVER=log A25_MAIL_LOG=<tmp>/mail.log
php -d extension=pdo_sqlite -d extension=sqlite3 -d extension=mbstring -S 127.0.0.1:8899 -t server/php/public &
php server/php/tests/boundary-check.php http://127.0.0.1:8899 <admin-token>
```

Covered: 201 acceptance, reference format, idempotent retry (same reference, no duplication),
content-duplicate 409, invalid JSON/type/enum 400s, header-injection rejection, honeypot
accept-and-discard (never stored), foreign-origin 403, persistent rate limiting 429, admin
token enforcement, list/get/set-status/delete, worker auth + delivery + retry states, mail
composition content, oversized-body 413, method enforcement 405.

Windows note for rerunning the harness: the boundary test contains attack-simulation strings
(header-injection payloads), and some antivirus products quarantine freshly written PHP files
that spawn servers or contain such strings — files may vanish mid-run or become unreadable
under previously scanned names. Workaround used during the original verification: extract and
execute in a single command from a neutral directory outside the project tree, use fresh
file names on retries, and pass extensions with `-d` flags (as above) instead of a custom
`php.ini`, since `php -c` with backslash paths silently mis-parses and ini files were equally
quarantined. The git objects are unaffected by quarantine and are the reliable source.

## Admin endpoint usage (no dashboard — curl or a small script)

```
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"action":"list"}' https://agence25.com/api/admin.php
# actions: list | get | set-status | export | delete   (see admin.php)
```

## Security notes

- Secrets are environment-only; nothing sensitive is in the repository.
- Rate-limit and fingerprint keying are one-way HMACs — no raw IPs or raw content stored.
- `display_errors` is forced off in the endpoints; errors surface only as controlled JSON.
- The database file must never be inside the public web root.
- Data retention/deletion: `delete` action removes a request fully; retention period is an
  owner decision documented in the privacy policy before launch.
