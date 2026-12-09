# Agence 25 — Legal & Pre-Launch Review Checklist

Version 1.7 · 9 December 2026  
Audience: Internal owner/legal review only (NOT published on the website).

---

## 1. Status of `/privacy-policy/` and `/legal-notice/`

Both `/privacy-policy/` and `/legal-notice/` are implemented as dedicated readable pages (`720px` reading container `.container-reading`) and linked from the global footer (`SiteFooter.tsx`) and enquiry forms (`EnquiryForm.tsx`). Both routes currently inject `<meta name="robots" content="noindex, nofollow">` in runtime navigation and in the built GitHub Pages HTML entry points (`scripts/prepare-pages-preview.mjs`) until owner verification is completed.

---

## 2. Factual Codebase & Privacy Audit

Verified directly against `src/`, `index.html`, and `dist/`:

- **Hosting & Transport:** Static Vite + React SPA preview prepared for `https://recca004.github.io/Agence-25-Website-Implementation/`. GitHub Pages processes standard HTTP access metadata (IP address, path, timestamp, referrer, user agent).
- **Fonts:** Self-hosted `@fontsource-variable/inter` and `@fontsource-variable/geist-mono` bundled inside `dist/assets/*.woff2`. Zero requests to Google Fonts or external CDNs.
- **Images:** Self-hosted project screenshots in `public/images/projects/*.webp`. Zero stock media CDNs.
- **Cookies & Storage:** Zero cookies set by application code; zero tracking identifiers written to `localStorage` or `sessionStorage`.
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

## 4. Accessibility & Contrast Observation Flagged for Review

Computed WCAG 2.1 contrast ratios from the locked palette tokens:

- `#0B1220` on `#FAFAF8`: `17.92:1` (AAA)
- `#334155` on `#FAFAF8`: `9.91:1` (AAA)
- `#006DAA` on `#FAFAF8`: `5.33:1` (AA)
- `#64748B` on `#FAFAF8`: `4.55:1` (AA)
- `#006DAA` on `#E8F5FD`: `5.02:1` (AA)
- `#FFFFFF` on `#050B17`: `19.69:1` (AAA)
- `#D1D5DB` on `#050B17`: `13.36:1` (AAA)
- `#56C4FF` on `#050B17`: `10.06:1` (AAA)
- `#25A4F0` on `#050B17`: `7.17:1` (AAA / large display accent)
- `#FFFFFF` on `#006DAA` (button hover): `5.57:1` (AA)
- `#FFFFFF` on `#0693E3` (resting primary CTA): `3.34:1` — Passes `3:1` large-text/UI threshold; below `4.5:1` for `14px` button text (`bg-[#0693E3]`). Review whether resting primary CTA text buttons should switch to `--color-brand-deep` (`#006DAA`) or dark ink on bright blue in a future brand-contrast pass.
