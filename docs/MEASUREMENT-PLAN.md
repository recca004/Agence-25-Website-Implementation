# Measurement Plan — Agence 25 (v2.0, prepared — NOT active)

Status: **prepared and disabled**. No measurement is active anywhere. The GitHub
Pages preview cannot measure: no endpoint is configured in any build, and the
tracker is a strict no-op without both configuration and explicit visitor consent.
Activation requires owner approval (Phase 12 launch checklist).

## 1. Architecture

Provider-neutral first-party design:

```
visitor browser                    hosting adapter (planned)              analytics account (owner choice)
  tracker.ts  ──consented events──▶  /api/measure (same PHP endpoint host) ──forward──▶  approved provider
```

- `src/lib/analytics/tracker.ts` is the only dispatch point.
- No third-party script is embedded. No overlapping tracking systems.
- Transport: `navigator.sendBeacon` (fetch keepalive fallback), non-blocking.
- Activation requires BOTH:
  1. `VITE_MEASUREMENT_ENDPOINT` set at production build time (never committed,
     never present in the preview build — verified by the i18n gate secret scan), and
  2. visitor consent `granted` in localStorage (`agence25-measurement-consent`).
- Without consent the tracker does not even queue events. There is no
  consent-banner UI yet — see §5; adding one is a launch-gated design task that
  must not be introduced before the actual measurement technology is chosen.

## 2. Event reference

| Event | Trigger | Properties | Notes |
|---|---|---|---|
| `page_view` | every client-side route render | path (neutral), locale | path is the language-neutral logical path; locale carries the language |
| `service_page_view` | service detail route render | path, locale | one per service page view |
| `case_study_view` | project detail route render | path, locale | one per case study view |
| `project_cta_click` | "Start a project" CTA activation | path, locale | path = the page where the click happened |
| `contact_form_start` | first focus inside the contact form | path, locale | once per form mount |
| `enquiry_form_start` | first focus inside the enquiry form | path, locale | once per form mount |
| `contact_submission_accepted` | backend accepted a contact request | path, locale, reference | only after durable acceptance — never on click |
| `enquiry_submission_accepted` | backend accepted an enquiry | path, locale, reference | only after durable acceptance — never on click |

## 3. Privacy contract (enforced by tests — tests/v2/analytics-tracker.test.ts)

- Event payloads carry exactly: `name`, `path`, `locale`, `at`, and for
  conversions `reference`. Nothing else. No names, emails, message content,
  project details, budgets, or companies — ever.
- `reference` (e.g. `A25-2026-XXXXXX`) is the opaque request reference. It
  exists solely to deduplicate conversion reporting across retries and is not
  reversible to a person without the protected request store.
- Conversion deduplication: client-side per-session set keyed on
  `event:reference`; the server-side measurement endpoint must deduplicate
  persistently by reference before forwarding (retries can span sessions).
- No IP-based fingerprinting, no cookies written by this module, no cross-site
  identifiers. localStorage consent flag only.
- Preview and synthetic traffic cannot be measured: the preview build contains
  no endpoint; the acceptance gate's secret scan fails if one ever appears.

## 4. Consent and legal review before activation

- The website currently sets no cookies and no tracking storage; the privacy
  policy states this accurately. Any activation changes that reality and the
  policy must be updated in the same release.
- Swiss FADP + GDPR applicability review is required before activation
  (documented in the launch checklist). If the chosen provider requires
  consent under the applicable law, the consent control must block ALL
  measurement until choice — the tracker already implements this technically.
- Recommended default: privacy-respecting, cookieless measurement (e.g. a
  first-party counter on the existing hosting, or an approved privacy-focused
  provider) — decide with the owner; do not install GA4 by default.

## 5. Activation checklist (owner approval required)

**Existing tracking inventory (found live on the WordPress site, Phase 7):**
Google Tag Manager `GTM-KL3PK4T`, GA4 `G-CB0DDNWVGP`, Microsoft Clarity, and a
Meta/Facebook pixel are active on the current site today. The v2 brief prefers
reusing an approved existing analytics account — GA4 `G-CB0DDNWVGP` is the
natural candidate, ideally still routed through the existing GTM container so
no new overlapping systems appear. Clarity (session replay) and the Meta pixel
carry materially heavier privacy implications and are separate owner decisions
— they must not be carried over by default. The consent assessment in §4
applies to whichever subset the owner approves.

1. Owner chooses provider/account — recommended: reuse GA4 `G-CB0DDNWVGP` via
   the existing GTM container `GTM-KL3PK4T`, behind the consent gate.
2. Implement `/api/measure` on the hosting adapter: validate payload shape,
   drop PII-shaped keys defensively, deduplicate conversion references
   persistently, forward or store.
3. Build production bundle with `VITE_MEASUREMENT_ENDPOINT` set.
4. Implement the consent UI (small, accessible, localized in three languages)
   and update privacy policy in EN/FR/DE.
5. Verify with approved test traffic only; confirm exclusion of preview.
6. Submit sitemap in Search Console (instructions below) — after indexing
   protection is removed at launch, not before.

## 6. Search Console preparation (instructions, not executed)

1. Verify ownership of `https://agence25.com` in Google Search Console
   (DNS verification recommended — requires owner DNS access).
2. After launch (indexing protection removed), submit
   `https://agence25.com/sitemap.xml`.
3. Confirm the robots.txt production variant allows crawling
   (`User-agent: * / Allow: /` — the production build flips this, see
   PRODUCTION-INTEGRATION.md).
4. Monitor hreflang coverage in the International Targeting / Page indexing
   reports after the first crawl.
