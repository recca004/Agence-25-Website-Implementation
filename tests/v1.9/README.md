# v1.9 browser validation

These Playwright scripts reproduce the browser acceptance checks used for the v1.9 artwork-system implementation.

## Prerequisites

1. Install dependencies with `bun install --frozen-lockfile`.
2. Start the local preview with `bun run dev`.
3. Run scripts from the repository root.

By default the scripts target `http://localhost:3000` and write generated reports or screenshots to `test-results/v1.9/`, which is excluded from version control.

Override the target when validating another preview:

```sh
BASE_URL=https://recca004.github.io/Agence-25-Website-Implementation node tests/v1.9/final-acceptance.cjs
```

Generated output can be redirected with `OUTPUT_DIR`.

## Main checks

```sh
node tests/v1.9/final-acceptance.cjs
node tests/v1.9/supplemental-acceptance.cjs
node tests/v1.9/boundary-check.cjs
node tests/v1.9/link-regression-check.cjs
node tests/v1.9/form-regression-check.cjs
node tests/v1.9/zoom-check.cjs
node tests/v1.9/zoom-layout-check.cjs
```

`final-captures.cjs` generates the review screenshot set. Screenshots are local evidence artifacts and are intentionally not committed.

## Final local validation evidence

The `reports/` directory preserves the small JSON result summaries from the final local validation pass. These are documentation artifacts; generated screenshots and logs remain outside Git.
