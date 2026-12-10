# Agence 25 Website — Agent Rules

Read the current authority documents before substantive work: `PRODUCT.md`, `DESIGN.md`, `docs/PRD.md`, `docs/DESIGN-SYSTEM.md`, `docs/ARTWORK-SYSTEM.md`, and `docs/DEVELOPMENT-WORKFLOW.md`. Do not duplicate them here.

## Existing code first

Before creating a component, hook, utility, style or dependency, search for existing equivalents, inspect how they work, and prefer correcting or reusing them. Explain why a new implementation is required.

## Smallest useful change

Stay within the requested scope. Preserve working behavior, public interfaces, links and approved design rules. Avoid broad formatting, unnecessary files, one-off abstractions and new dependencies. Prefer existing tokens, utilities and components.

## Cleanup after modification

Remove obsolete imports, verified unreachable code, obsolete styles, unused variables and replaced implementations. Remove dependencies only after verifying usage.

## Verification

Run relevant tests after changes, inspect rendered output for visual changes, review the final diff, and report unresolved issues. For guardrail changes, run `node scripts/devin-hooks/test-hooks.cjs` plus the relevant audit/visual checks; mandatory browser failures must exit nonzero. Never claim an unexecuted check passed.

## Permanent standards

v1.10 established permanent agency standards in `docs/DEVELOPMENT-WORKFLOW.md` §11: evidence-led design (no unconfirmed claims, explicit evidence status), accessibility-first development targeting WCAG 2.2 AA with measured acceptance checks, AI-ready content with meaningful prerendered HTML, measurement-ready projects, and existing-code-first implementation. Follow them for all substantive work.

## Project boundaries

Preserve all 17 routes, the 404 fallback, dark/light themes, route-level splitting, the accessible preview-only enquiry flow, the Three.js homepage artwork and the approved Technical Editorial design system. Do not restore retired ribbons or unconfirmed career figures. Do not commit secrets, local evidence, screenshots or machine-specific configuration.
