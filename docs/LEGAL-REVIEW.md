# Agence 25 — Legal & Pre-Launch Review Checklist

Version 1.8 · 9 December 2026  
Audience: Internal owner/legal review only (NOT published on the website).

---

## 1. Status of `/privacy-policy/` and `/legal-notice/`

Both `/privacy-policy/` and `/legal-notice/` are implemented as dedicated readable pages (`720px` reading container `.container-reading`), styled cleanly in both dark and light global themes, and linked from the global footer (`SiteFooter.tsx`) and enquiry forms (`EnquiryForm.tsx`). In v1.8, `/legal-notice/` was simplified to sections `1–5` (`1. Website operator details` through `5. Applicable law and privacy`, removing the former `4. Portfolio references and client websites` item). Both routes continue injecting `<meta name="robots" content="noindex, nofollow">` in runtime navigation and in built GitHub Pages HTML entry points (`scripts/prepare-pages-preview.mjs`) until owner verification is completed.

---

## 2. Factual Codebase & Privacy Audit

Verified directly against `src/`, `index.html`, and `dist/`:

- **Hosting & Transport:** Static Vite + React SPA preview prepared for `https://recca004.github.io/Agence-25-Website-Implementation/`. GitHub Pages processes standard HTTP access metadata (IP address, path, timestamp, referrer, user agent).
- **Fonts:** Self-hosted `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` bundled inside `dist/assets/*.woff2`. Zero requests to Google Fonts or external CDNs.
- **Images:** Self-hosted project screenshots in `public/images/projects/*.webp`. Zero stock media CDNs.
- **Cookies & Browser Storage:** Zero cookies set by application code and zero tracking identifiers written to storage. Application code writes a single functional key to `localStorage` (`agence25-theme`, values `'dark'` or `'light'`) solely to remember the visitor's chosen display theme without personal data, disclosed accurately in `/privacy-policy/` Section 6 (`Cookies, fonts, and browser storage`). All storage access uses `try/catch` fallbacks if storage is restricted.
- **Analytics & Trackers:** Zero analytics scripts, pixels, or session replay tools present.
- **Enquiry Forms:** Client-side validation and preview summary only (`EnquiryForm.tsx`). Zero network requests sent (`"This is a website preview. Enquiries are not sent."`).

---

## 3. Required Owner Confirmations Before Live Publication

1. **Legal Entity & Form:** Confirm whether Agence 25 operates as a sole proprietorship (*Einzelunternehmen*), GmbH, or AG, and supply exact registered legal name.
2. **Registered Address:** Provide full street address, postal code, and city in Zürich, Switzerland.
3. **Verified Contact Details:** Provide official direct email address (e.g., for enquiries and FADP data access requests) and optional telephone number.
4. **Register & Tax Numbers:** Confirm Commercial Register entry / UID (*Unternehmens-Identifikationsnummer*) and VAT number if registered, or confirm non-VAT status.
5. **Production Hosting & DPA:** Name actual live hosting provider/location and data processing agreements (DPAs), plus international transfer basis under Swiss FADP Articles 16–17.
6. **Live Enquiry Delivery & Retention:** Name exact form backend/email service and documented retention schedule once enquiry submission is enabled.
7. **GDPR Applicability Decision:** Confirm whether Agence 25 actively markets services to EU/EEA residents; if yes, verify Article 27 GDPR representative requirement and EU supervisory authority wording.
8. **Multilingual Legal Pages:** Approve German (`DE`) and French (`FR`) translations alongside English before removing `noindex, nofollow`.

---

## 4. Accessibility & Contrast Audit (v1.8 Resolved)

Computed WCAG 2.1 contrast ratios across the active dark (`[data-theme="dark"]`) and light (`[data-theme="light"]`) semantic token sets (`src/index.css`):

- **Light theme (`#FAFAF8` / `#FFFFFF` / `#E8F5FD`):**
  - `#0B1220` primary text on `#FAFAF8`: `17.92:1` (AAA) · on `#FFFFFF`: `18.72:1` (AAA) · on `#E8F5FD`: `16.86:1` (AAA)
  - `#334155` secondary text on `#FAFAF8`: `9.91:1` (AAA) · on `#E8F5FD`: `9.32:1` (AAA)
  - `#64748B` muted label/hint text on `#FAFAF8`: `4.55:1` (AA) · on `#FFFFFF`: `4.76:1` (AA) *(surface-alt `#E8F5FD` uses `#334155` / `#006DAA` instead)*
  - `#006DAA` accent links/numbers on `#FAFAF8`: `5.33:1` (AA) · on `#FFFFFF`: `5.57:1` (AA) · on `#E8F5FD`: `5.02:1` (AA)
  - `#991B1B` / `#B91C1C` validation error text on `#FEF2F2`: `7.75:1` / `5.91:1` (AA/AAA)
- **Dark theme (`#050B17` / `#0A1428` / `#0B1526`):**
  - `#FFFFFF` primary text on `#050B17`: `19.69:1` (AAA) · on `#0A1428`: `18.36:1` (AAA) · on `#0B1526`: `18.27:1` (AAA)
  - `#D1D5DB` secondary text on `#050B17`: `13.36:1` (AAA)
  - `#9CA3AF` muted label/hint text on `#050B17`: `7.54:1` (AAA) · on `#0B1526`: `6.99:1` (AA/AAA)
  - `#56C4FF` accent links/numbers on `#050B17`: `10.06:1` (AAA) · on `#0A1428`: `9.39:1` (AAA)
  - `#25A4F0` large display (`800` weight) accent on `#050B17`: `7.17:1` (AAA)
- **Global Primary CTA Buttons (v1.8 Contrast Fix):**
  - Previous v1.7 resting button (`#FFFFFF` on `#0693E3` at `3.34:1`) has been **resolved**: all resting primary CTA buttons now use `--theme-button-background: #006DAA` with `#FFFFFF` text (`5.57:1`, WCAG AA), transitioning to `--theme-button-hover: #00588A` (`7.60:1`, WCAG AAA) across both dark and light themes.
