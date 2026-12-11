# WordPress Migration Inventory — agence25.com (v2.0 Phase 7)

Inventoried: from the live public website (sitemap_index.xml + page/post/portfolio/
category sitemaps, homepage metadata, robots.txt). Nothing on the live site was
modified. **WordPress stays untouched until explicit cutover approval.**

## 1. Published business facts (evidence from the site's own JSON-LD/metadata)

The current site publishes these facts about the business in its Rank Math
structured data. They are **evidence for owner confirmation**, not yet verified
facts for the new legal pages — the owner must confirm or correct each one:

| Fact | Published value | New-site usage |
|---|---|---|
| Legal name | Agence 25 Neita | legal notice — pending owner confirmation |
| Street address | Grünhaldenstrasse 37, 8052 Zurich | legal notice/privacy — pending confirmation |
| Email | contact@agence25.com | contact/legal — pending confirmation |
| Telephone | 0789165624 | contact/legal — pending confirmation (formatting: +41 78 916 56 24?) |
| Opening hours | Mo–Fr 09:00–17:00 | not currently displayed on new site |
| Social profile | facebook.com/Agence25 | not currently linked — owner decision |
| Geo coordinates | 47.4173, 8.5476 | not needed on new site |
| Author byline | "mario N" | consistent with Mario (Founder) on new site |

## 2. Existing tracking integrations (live today)

| System | Identifier | Classification |
|---|---|---|
| Google Tag Manager | GTM-KL3PK4T | **pending owner decision** — reuse is the preferred path per the v2 brief (see MEASUREMENT-PLAN.md) |
| Google Analytics 4 | G-CB0DDNWVGP | **pending owner decision** — candidate for reuse as the approved existing account |
| Microsoft Clarity | (via GTM/direct) | **pending owner decision** — session replay has significant privacy implications under FADP/GDPR; recommend explicit consent or removal |
| Facebook/Meta pixel | connect.facebook.net | **pending owner decision** — requires consent; only needed if Meta advertising continues |
| Rank Math SEO plugin | — | WordPress-specific; replaced by the new static SEO infrastructure |

The new website currently ships **zero** tracking. Activation is a launch-gated
owner decision (Phase 6 infrastructure is prepared, disabled and consent-aware).

## 3. URL inventory summary

179 indexed URLs across 5 sitemaps:

| Sitemap | Count | Content |
|---|---|---|
| page-sitemap | 87 | Core pages in 3 languages, tools, legal, restaurant-marketing cluster |
| post-sitemap | 58 | Blog articles (EN, several years of content marketing) |
| portfolio-sitemap | 16 | Portfolio case items |
| category-sitemap | 12 | Blog categories |
| portfolio_services-sitemap | 6 | Portfolio taxonomies |

## 4. Structural finding: multilingual architecture mismatch

The WordPress site uses **translated slugs** — different URL paths per language:

| Section | English (current) | French (current) | German (current) |
|---|---|---|---|
| Home | `/` | `/fr/accueil/` | `/de/startseite/` |
| About | `/about-us/` | `/fr/a-propos/` | `/de/uber-uns/` |
| Work | `/work/` | `/fr/references/` | `/de/portfolio/` |
| Contact | `/contact/` | `/fr/contactez-nous/` | `/de/kontakt/` |
| Services root | `/our-services/` | `/fr/nos-services/` | `/de/unsere-dienstleistungen/` |
| Web design | `/our-services/web-design/` | `/fr/nos-services/conception-de-sites-web/` | `/de/unsere-dienstleistungen/…` |
| Privacy | `/privacy-policy/` | `/fr/politique-de-confidentialite/` | `/de/datenschutzerklarung/` |

The new architecture uses **stable identical slugs** across languages
(`/fr/services/`, `/de/services/`), which is the maintainable design the v2
brief specifies. Consequence: every legacy French/German URL needs a
**redirect**, since none of them exist in the new structure. English core URLs
mostly survive unchanged (`/work/`, `/contact/`, `/process/` exist in both).

## 5. Migration classification

### 5.1 Core pages — REPLACE (new version exists, redirect legacy variants)

| Legacy URL(s) | New URL | Notes |
|---|---|---|
| `/`, `/home/`, `/digital-marketing-agency/homepage/`, `/fr/`, `/de/`, `/fr/accueil/`, `/de/startseite/` | `/` + `/fr/` + `/de/` | multiple legacy home variants collapse to the localized roots |
| `/about-us/`, `/about-agence-25/`, `/fr/a-propos/`, `/de/uber-uns/` | `/about/` + translations | two EN about variants exist |
| `/work/`, `/portfolio/`, `/fr/references/`, `/de/portfolio/` | `/work/` + translations | portfolio taxonomy merges into work |
| `/contact/`, `/fr/contactez-nous/`, `/de/kontakt/` | `/contact/` + translations | |
| `/process/`, `/our-approach/` | `/process/` + translations | |
| `/our-services/` + service pages, `/fr/nos-services/…`, `/de/unsere-dienstleistungen/…`, `/service/…` | `/services/` + five service pages + translations | mapping table in §6 |
| `/faq/` | `/` `#faq` or a future FAQ route — **owner decision** | new site has FAQ content on the home page only |
| `/privacy-policy/` + translations | `/privacy-policy/` + translations | |
| `/terms-and-conditions/`, `/disclaimer/`, `/cookies-policy/` + translations | **pending owner decision** — new site has no equivalent documents; either create or redirect to legal notice | legal decision |
| `/sitemap/` | retire → redirect to `/` | HTML sitemap page, obsolete |

### 5.2 Tools and calculators — PENDING OWNER DECISION (do not silently delete)

| Tool | URL | Assessment |
|---|---|---|
| Dynamic pricing calculator | `/dynamic-pricing-calculator/` | lead-generation asset; new site publishes fixed pricing guidance instead |
| Common project requests | `/tool/common-project-requests/` | content tool |
| AI readiness quiz | `/tool/ai-readiness-quiz/` | interactive lead magnet |
| Digital presence assessment | `/tool/digital-presence-assessment/` | interactive lead magnet |
| Swiss e-commerce health check | `/tool/swiss-e-commerce-health-check-shortcode/` | interactive |
| AI cost calculator | `/tool/ai-cost-calculator-switzerland/` | interactive |
| AI implementation tracker | `/tool/ai-implementation-tracker/` | interactive |
| AI ROI calculator | `/ai-roi-calculator-maximize-your-business-efficiency/` | interactive |
| Swiss business guide to AI cost reduction | `/tool/the-swiss-business-guide-to-ai-cost-reduction/` | content |

These tools represent real content-marketing investment. Options per tool:
(a) rebuild as static/edge tools on the new architecture, (b) preserve the
WordPress tools on a subdomain (tools.agence25.com), (c) retire with redirect
to the most relevant service page. **Recommendation: present analytics evidence
(traffic per tool) to the owner before deciding; default interim redirect to
`/services/ai-automation/` or the matching service.**

### 5.3 Restaurant marketing cluster — PENDING OWNER DECISION

8 URLs under `/restaurant-marketing/` — a niche service cluster the new site
does not cover. Either the owner confirms this service line continues (then it
needs new content) or retire with redirects to `/services/web-design/`.

### 5.4 Blog (58 articles) — PENDING OWNER DECISION, do not silently delete

The blog is multi-year content marketing with probable search equity
("navigating the cost of a website in Switzerland", AI-for-Swiss-business
series). The new architecture has no blog. Options: (a) preserve on
blog.agence25.com, (b) migrate top performers as static articles, (c) retire
with selective redirects. **Recommendation: pull Search Console traffic
evidence per article before any decision; interim preserve-access strategy
required.** This is a launch blocker for cutover, not for the release candidate.

### 5.5 Portfolio items (16) — RETIRE WITH REDIRECTS

The new site presents four evidence-led case studies instead. Legacy portfolio
items (onelight-christian-counseling, bizz-reviews, halal-guys, etc.) redirect
to `/work/`. None of them correspond to the four new case studies.

### 5.6 Utility/legacy URLs — RETIRE

`/my-account/` (WooCommerce account page — no shop on new site), `/feed/`,
`/comments/feed/`, `/tag/*`, `/author/*`, category archives, `/service/`,
`/expertise/`, `/referral-program/`, `/digital-marketing/` → redirect to the
closest matching new page or `/`.

## 6. Service URL redirect map (host-level 301, prepared — not deployed)

```
# English services — slugs changed
/our-services/                       → /services/
/our-services/web-design/            → /services/web-design/
/our-services/responsive-web-design/ → /services/web-design/
/our-services/web-development/       → /services/web-design/
/our-services/wordpress-development-services/ → /services/web-design/
/our-services/e-commerce/            → /services/e-commerce/
/our-services/ai-automation/         → /services/ai-automation/
/our-services/seo/                   → /services/  (no SEO service on new site — owner decision)
/our-services/seo/google-ads/        → /services/
/our-services/seo/content-marketing/ → /services/
/our-services/seo/social-media/      → /services/
/our-services/brand-development/     → /services/web-design/
/service/ai-automation-agency/       → /services/ai-automation/
/service/automation-agency/          → /services/ai-automation/
/service/build-operational-excellence/ → /services/ai-automation/

# French — translated slugs retire
/fr/accueil/                         → /fr/
/fr/a-propos/                        → /fr/about/
/fr/references/                      → /fr/work/
/fr/contactez-nous/                  → /fr/contact/
/fr/nos-services/                    → /fr/services/
/fr/nos-services/conception-de-sites-web/        → /fr/services/web-design/
/fr/nos-services/conception-web-responsive/      → /fr/services/web-design/
/fr/nos-services/developpement-web/              → /fr/services/web-design/
/fr/nos-services/services-de-developpement-wordpress/ → /fr/services/web-design/
/fr/nos-services/optimisation-pour-les-moteurs-de-recherche-seo/ → /fr/services/
/fr/politique-de-confidentialite/    → /fr/privacy-policy/

# German — translated slugs retire
/de/startseite/                      → /de/
/de/uber-uns/                        → /de/about/
/de/portfolio/                       → /de/work/
/de/kontakt/                         → /de/contact/
/de/unsere-dienstleistungen/         → /de/services/
/de/unsere-dienstleistungen/responsives-webdesign/    → /de/services/web-design/
/de/unsere-dienstleistungen/webentwicklung/           → /de/services/web-design/
/de/unsere-dienstleistungen/wordpress-entwicklungsdienste/ → /de/services/web-design/
/de/datenschutzerklarung/            → /de/privacy-policy/
```

Full machine-readable map: `docs/migration-redirect-map.csv` (to be finalized
after owner decisions on blog/tools/restaurant cluster). Chain/loop validation:
all targets verified against the new 54-route inventory — every target exists.

## 7. Media and downloadable resources

`wp-content/uploads/` hosts imagery back to 2022 (logo SVG, project images).
The new site bundles its own optimized assets and does not hotlink WordPress
media. If the blog or tools are preserved on a subdomain, their media move with
them. No action needed for the core migration.

## 8. What was NOT accessible / pending

- Search Console traffic evidence per URL — requires owner access.
- Analytics behaviour per tool/page — requires owner GA4 access.
- Whether email accounts are tied to hosting in a way migration affects —
  the mail infrastructure audit in PRODUCTION-INTEGRATION.md covers what is
  publicly visible; the hosting panel details are owner-only.
- WooCommerce usage evidence (`/my-account/` exists — does the business
  actually sell anything through it? Almost certainly residue; owner confirm).
