# v1.9.1 validation scripts

Run the development server first, then:

```bash
node tests/v1.9.1/v191-acceptance.cjs
```

Environment overrides:

- `BASE_URL` defaults to `http://localhost:3000`
- `OUTPUT_DIR` defaults to `test-results/v1.9.1`

The acceptance script measures rendered bounding boxes and SVG screen coordinates for the responsive process connector, validates service hero grouping and illustration variants, checks overflow across routes and themes, verifies particle edge fading/off-screen pausing/reduced motion, and records one-homepage-WebGL and mobile duplicate-card regressions.

Run it together with the retained v1.9 scripts in `tests/v1.9/` when completing a full regression pass.
