# Agence 25 v1.9.1 — Impeccable Detect Report

Date: 2026-12-10  
Detector version: **4.8.0**  
Raw output directory: `test-results/impeccable/detect/`

The supported command syntax was inspected before execution with `impeccable detect --help`. No detector finding was automatically fixed.

## 1. Commands executed

Source scan:

```text
impeccable detect --json src
```

Local URL scans:

```text
impeccable detect --json http://localhost:3000/
impeccable detect --json http://localhost:3000/services/
impeccable detect --json http://localhost:3000/services/e-commerce/
impeccable detect --json http://localhost:3000/contact/
```

Hosted URL scans:

```text
impeccable detect --json https://recca004.github.io/Agence-25-Website-Implementation/
impeccable detect --json https://recca004.github.io/Agence-25-Website-Implementation/services/
impeccable detect --json https://recca004.github.io/Agence-25-Website-Implementation/services/e-commerce/
impeccable detect --json https://recca004.github.io/Agence-25-Website-Implementation/contact/
```

Raw files:

- `test-results/impeccable/detect/src.json`
- `test-results/impeccable/detect/local-home.json`
- `test-results/impeccable/detect/local-services.json`
- `test-results/impeccable/detect/local-ecommerce.json`
- `test-results/impeccable/detect/local-contact.json`
- `test-results/impeccable/detect/hosted-home.json`
- `test-results/impeccable/detect/hosted-services.json`
- `test-results/impeccable/detect/hosted-ecommerce.json`
- `test-results/impeccable/detect/hosted-contact.json`

## 2. Exit status and volume

| Target | Exit | Raw findings | Meaning |
|---|---:|---:|---|
| `src` | 0 | 4 | Scan completed; all four source findings are advisory and do not fail the run. |
| Each local URL | 2 | 56 total | Primary findings exist; these are detector warnings requiring classification, not automatic defects. |
| Each hosted URL | 2 | 56 total | Hosted output matches the local rule pattern. |
| **Total raw records** | — | **116** | Includes duplicated logical findings across local/hosted scans. |

The URL exit code 2 means “scan completed with primary findings” under the detector’s documented exit semantics. It does not itself prove a verified defect.

## 3. Local/hosted parity

The local and hosted scans produced the same detector pattern and counts for the four paired routes:

| Route | Local findings | Hosted findings | Parity |
|---|---:|---:|---|
| Home | 20 | 20 | Exact rule-pattern parity |
| Services | 14 | 14 | Exact rule-pattern parity |
| E-commerce detail | 18 | 18 | Exact rule-pattern parity |
| Contact | 4 | 4 | Exact rule-pattern parity |

This supports the earlier crawl result that the hosted build is structurally consistent with the local implementation.

## 4. Classification by detector rule

### `hero-eyebrow-chip` — 8 raw records

- **Severity in raw output:** warning / primary
- **Where:** home, services, e-commerce detail, contact; duplicated across local/hosted.
- **Examples:** `Zürich, Switzerland` above the home H1; `SERVICES` above the services H1; `GET IN TOUCH` above the contact H1.
- **Classification:** **Intentional design decision**
- **Reason:** Geist Mono uppercase metadata/kicker labels are a documented part of the Technical Editorial identity. They are not generic decorative chips in this system.
- **Action:** Do not remove globally. Review only if a specific instance harms hierarchy or readability.

### `kicker-above-heading` — 30 raw records

- **Severity in raw output:** warning / primary
- **Where:** especially Services overview and service detail pages.
- **Examples:** `OUR SERVICES`, `CONNECTED SERVICES`, `GUIDE PRICES`, `WHO THE SHOP IS FOR`, `SCOPE & GUIDE PRICE`.
- **Classification:** **Intentional design decision**, with an existing subjective repetition concern tracked separately.
- **Reason:** The pattern is a deliberate editorial metadata voice. It should not be treated as an automatic anti-pattern. However, the critique already notes that repeated split-heading + kicker + bordered-card rhythms can make interior pages monotonous.
- **Action:** Do not mass-delete kickers. If layout refinement is approved, vary emphasis/selectivity rather than removing the documented voice.

### `numbered-section-labels` — 12 raw advisory records

- **Severity in raw output:** advisory
- **Where:** homepage section labels such as `02 / SELECTED WORK`, `03 / SERVICES`, `04 / PROCESS`, `05 / ABOUT US`, `06 / FAQ`.
- **Classification:** **Intentional design decision**
- **Reason:** Numbered metadata labels are part of the documented editorial construction system.
- **Action:** Preserve.

### `shape-assembled-illustration` — 24 raw advisory records

- **Severity in raw output:** advisory
- **Where:** service illustrations and process/technical SVG artwork.
- **Classification:** **Intentional design decision**
- **Reason:** Shape-assembled technical diagrams are the approved service/process illustration family, not generic placeholder artwork. Rounded/circular geometry inside functional artwork is allowed by the approved artwork exception.
- **Action:** Preserve; improve individual illustrations only when a specific communication problem is identified.

### `straggler` — 38 raw advisory records

- **Severity in raw output:** advisory
- **Examples:** final words such as `workflows.`, `platforms.`, `automation.`, `integration.`, `payment.` appearing alone on the final line at the detector viewport.
- **Classification:** **Requires further investigation / optional micro-typography**
- **Reason:** Some isolated final words are normal responsive text wrapping and not necessarily defects. Others may be avoidable in high-visibility headings or cards. They are viewport-dependent and should be reviewed visually before changing copy or widths.
- **Action:** Do not batch-fix. If typography refinement is approved, inspect representative 390/768/1024/1440 widths and use targeted measure/heading adjustments.

### `design-system-font-size` — 4 source advisory records

Raw source findings:

| File | Line | Value | Classification |
|---|---:|---|---|
| `src/components/Accordion.tsx` | 85 | `1.0625rem` / 17px | **Requires further investigation** — plausible undocumented microstep. |
| `src/components/SiteFooter.tsx` | 35 | `1.6rem` wordmark | **Intentional design decision / likely false positive** — logotype sizing is a component exception. |
| `src/components/SiteHeader.tsx` | 103 | `1.45rem` wordmark | **Intentional design decision / likely false positive** — logotype sizing is a component exception. |
| `src/components/SiteHeader.tsx` | 121 | `0.95rem` nav | **Intentional design decision / likely false positive** — compact navigation labels sit within the documented prose/navigation range. |

Action for the accordion only: either document 17px as an approved component microstep or align it to an approved ramp value. Do not change wordmark or nav sizes from the detector output alone.

## 5. Verified detector defects

None of the raw detector findings were classified as a new verified defect after context review.

The detector did reinforce two pre-existing non-detector findings indirectly:

1. The repeated kicker/section rhythm contributes to the subjective interior-page repetition already recorded as critique F-10.
2. The 17px accordion microstep remains a small design-system consistency decision.

These are already carried into the combined improvement plan; they are not double-counted as detector defects.

## 6. Recommended detector-use policy for this project

1. Treat `hero-eyebrow-chip`, `kicker-above-heading`, `numbered-section-labels`, and `shape-assembled-illustration` as expected noise unless a page-specific visual problem exists.
2. Keep `straggler` advisory output as a prompt for selective visual inspection, not as a failure gate.
3. Keep `design-system-font-size` active, but document legitimate exceptions rather than suppressing the whole rule.
4. Do not make detector exit 2 a deployment failure while intentional rules are unconfigured. If detector gating is desired later, configure explicit ignore rules for approved brand patterns and then enforce remaining primary findings.
5. Preserve raw JSON output for trend comparison after any future layout/typesetting pass.

## 7. Raw finding totals by target

| Target | hero-eyebrow-chip | kicker-above-heading | numbered-section-labels | shape-assembled-illustration | straggler | design-system-font-size |
|---|---:|---:|---:|---:|---:|---:|
| Source `src` | 0 | 0 | 0 | 0 | 0 | 4 |
| Local home | 1 | 1 | 6 | 5 | 7 | 0 |
| Local services | 1 | 5 | 0 | 5 | 3 | 0 |
| Local e-commerce | 1 | 9 | 0 | 2 | 6 | 0 |
| Local contact | 1 | 0 | 0 | 0 | 3 | 0 |
| Hosted home | 1 | 1 | 6 | 5 | 7 | 0 |
| Hosted services | 1 | 5 | 0 | 5 | 3 | 0 |
| Hosted e-commerce | 1 | 9 | 0 | 2 | 6 | 0 |
| Hosted contact | 1 | 0 | 0 | 0 | 3 | 0 |
| **Total raw records** | **8** | **30** | **12** | **24** | **38** | **4** |
