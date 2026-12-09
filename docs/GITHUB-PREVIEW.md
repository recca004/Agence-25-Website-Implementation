# GitHub Pages design preview

This is a static, manual preview of the existing React/Vite prototype. It is not the live Agence 25 site.

## Setup
1. In repository Settings > Pages, select GitHub Actions as the publishing source.
2. Check the site's visibility and GitHub plan. A personal private repository may require GitHub Pro, and the published Pages site may be public. Do not publish confidential material.
3. In Actions, select "Deploy design preview to GitHub Pages", then Run workflow on main.
4. Open the deployment URL from the completed job. The default project URL is https://recca004.github.io/Agence-25-Website-Implementation/ unless Pages is configured with another URL.
5. Repeat the manual workflow after pushing changes.

The workflow builds only dist, adds noindex/nofollow to the HTML, creates static entry points for all 15 routes and a 404 fallback, and checks that internal docs and env files are not included. Search indexing directives are not access control. Contact forms remain prototype-only. Do not use this preview for real enquiries.

## Verification
The workflow runs the TypeScript check and production build. After deployment, test the homepage, all routes, direct refresh, back/forward, original project images, mobile menu, and Hero-to-Work motion. Browser visual QA remains a separate task.
