---
name: code-guardian
description: Inspect, clean, refactor, verify and report website code without accumulating duplicate components, overrides, dead code or unnecessary dependencies. Use for maintenance, cleanup, consistency review, targeted fixes and pre-delivery verification in React, Astro or similar website projects.
---

# Code Guardian

Use this skill to keep an existing website small, consistent and maintainable. It is project-neutral; project-specific truth comes from the project's own product, design and workflow documents.

## Operating principles

1. Inspect before editing.
2. Understand the existing implementation and root cause.
3. Search for reusable components, utilities and styles.
4. Prefer repairing existing code.
5. Refactor only when necessary.
6. Remove verified obsolete code.
7. Add code only for a real requirement.
8. Preserve working functionality and public behavior.
9. Verify every correction.
10. Avoid unrelated changes.
11. Stop when the requested problem is solved.

Do not add a second implementation of existing functionality. Do not hide styling defects with more overrides. Do not create abstractions for simple code without clear benefit. Do not sacrifice readability, accessibility, testing or reliability for fewer lines.

## Modes

### audit

Read-only inspection. Identify exact and structural duplicate components/utilities/logic/CSS, repeated function bodies or JSX structures, unused imports/exports/dependencies, dead variables, stale documentation, excessive complexity, repeated state/effects, animation cleanup risks, CSS overrides and inconsistent implementation patterns. Prefer existing TypeScript validation for authoritative unused-code evidence. Treat uncertain findings as candidates, not deletion instructions.

Output: categorized findings with file evidence, confidence, risk and recommended next step. Do not modify files.

### clean

Remove verified unnecessary code within the approved scope: obsolete imports, unreachable code, dead variables, unused styles and replaced implementations. Never delete solely because a detector reports unused code. Verify usage with source search and tests.

Output: removed code, proof of non-use, validation and remaining risks.

### refactor

Improve the structure of existing code while preserving externally visible behavior. Prefer local simplification over broad architecture changes. Do not introduce dependencies or abstractions without measured benefit.

Output: behavior-preserving changes, before/after reasoning and regression evidence.

### consistency

Compare implementation with the project's product truth, design authority and technical design system. Separate verified defects, intentional exceptions, documentation errors, subjective preferences, technical problems and missing business evidence.

Output: consistency matrix with source references and explicit exception decisions.

### visual

Use browser automation or Playwright MCP to inspect the rendered site. Wait for route content, fonts and relevant images. Measure actual content containers, computed styles and rendered positions; compare equivalent components across pages while respecting documented variants and artwork exceptions. Capture representative full-page evidence and defect/section evidence when needed. Separate mandatory failures, missing measurement data and advisory findings; mandatory failures must produce a nonzero exit code. Inspect actual screenshots before claiming visual success. Do not invent findings.

Output: route/width/theme evidence, verified defects, advisory findings, missing-data classification, root causes and regression risks.

### fix

Apply targeted corrections for verified findings. Prefer this order: correct the original component, correct the shared rule/token, reuse an existing utility, simplify affected code, remove obsolete implementation, add code only when required.

Output: focused diff, root cause, affected pages and validation.

### verify

Run the relevant acceptance, build, lint, visual, regression and guardrail self-tests. Use isolated temporary fixtures when verifying detector behavior; remove temporary defects afterward. Confirm failed mandatory checks return nonzero exit codes. Choose the smallest meaningful set for ordinary edits. Never claim unexecuted checks passed.

Output: exact commands, exit codes, failures, evidence paths, fixture results and unresolved issues.

### report

Summarize changes, evidence, measurements, risks and limitations. Compare before/after only with comparable measurements. Distinguish production source, tests, documentation and tooling.

Output: concise maintenance report suitable for owner review.

## Required behavior

- Read project instructions and existing agent rules first.
- Review the git diff before reporting.
- Preserve user changes outside the requested scope.
- Keep hooks and guardrails lightweight; do not run full browser suites after every edit.
- Do not commit generated screenshots, logs, secrets, local machine paths or dependency directories.
- A detector candidate requires human/agent verification before removal.
