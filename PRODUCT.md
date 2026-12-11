# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are prospective clients: Swiss small and medium-sized businesses across service, retail, and digital-transformation needs. Within that broad SME audience, the site especially serves local service businesses, independent specialists, practices, salons, studios, appointment-based businesses, and businesses preparing to sell online.

Visitors usually arrive while trying to understand whether Agence 25 can solve a practical business need: launching or redesigning a website, adding online booking, creating an e-commerce store, automating work with AI, or arranging ongoing website care. Their job is to evaluate fit, trust, scope, process, guide pricing, and the easiest way to start a project enquiry.

## Product Purpose

The Agence 25 website is the public marketing and enquiry surface for an independent digital agency based in Zürich. It must explain the offer, demonstrate real capability through the experience itself, show real client work, make services and process understandable, build trust, and lead qualified visitors toward an enquiry without forcing them to choose a service first.

Success means a prospective client can quickly understand what Agence 25 does, see credible evidence, decide which service or combination of services may fit, and contact Mario through a clear enquiry path.

## Positioning

Agence 25 is positioned as a creative technical agency: high-end creative development paired with practical business implementation. Future work should preserve the connection between expressive digital craft and useful business systems rather than presenting the agency as either a purely artistic studio or a commodity web provider.

The meaningfully different mechanism is the combination of creative frontend execution, clean technical implementation, and business-oriented digital systems across websites, booking, e-commerce, AI automation, and long-term care.

## Operating Context

The agency operates from Zürich and serves Swiss SMEs. English is the current master public language; German and French versions are planned but must not be published until real translations are approved. The current implementation is a static website preview hosted through a Vite/React build and prepared for GitHub Pages. Enquiry forms currently validate and summarize locally only; they do not transmit enquiries. The production request-handling backend is prepared and mock-tested (v1.11, see `docs/PRODUCTION-INTEGRATION.md`) but remains inactive until the owner approves a provider, legal details and data handling.

The site is part of a pre-launch workflow. Owner review, legal confirmation, real enquiry delivery, translation approval, portfolio permissions, and final launch approval remain operating requirements before production publication.

## Capabilities and Constraints

Confirmed service lines are:

- Website design and redesign
- Online booking
- E-commerce
- AI and automation
- Website care and maintenance

The public site structure includes Home, About, Work overview, four project detail routes, Services overview, five service detail routes, Process, Contact (general contact), Start a project (detailed project enquiry), Privacy Policy, Legal Notice, and a 404 fallback. The homepage uses a signature interactive creative-development moment, while internal pages prioritize readable content and direct action.

Confirmed functional and content constraints:

- Core content must remain usable on mobile, with reduced motion, without WebGL, and with keyboard access.
- The main copy and primary actions must not depend on canvas or WebGL.
- The project enquiry form requires name, email, and a project goal/description; service, budget, company, website and target date are optional. The general contact form requires name, email, subject and message; company and reason are optional.
- Visitors must be able to enquire without a compulsory service choice, and general contacts are never asked for a budget, service selection, website URL or project description.
- No false success state may be shown for a form that was not actually delivered.
- No invented testimonials, client outcomes, project details, screenshots, ratings, results, or response-time promises may be published.
- Approved guide-price bands in `docs/Copy.md` may be used as public guidance, framed as non-binding ranges and subject to project scope, VAT, hosting, paid plugins, and third-party-fee clarification.
- Owner-reported career figures such as `100+ websites delivered`, `60+ clients`, `20+ websites maintained`, and `5 countries` are not confirmed product truth yet; future work must keep them pending or carefully framed unless the owner later confirms them.
- Production legal entity, registered address, verified contact details, commercial register/UID, VAT status, hosting/DPA details, enquiry backend, retention schedule, and GDPR applicability remain undecided or unverified.
- Real founder portrait, approved client testimonial, reel/introduction video, real booking-flow screenshots, and additional verified service evidence remain missing or pending.

## Brand Commitments

The confirmed name is Agence 25, rendered as the `agence25` wordmark with a blue `25`. Mario is the founder and director. Agence 25 was founded in 2024. Public About copy uses a direct, personal first-person relationship with Mario where appropriate.

Existing commitments include the Zürich base, the five-service offer, the English master copy in `docs/Copy.md`, the real project names, and the requirement to use real client screenshots in their original colors rather than AI-redrawn project pages.

## Evidence on Hand

Available evidence and source material:

- `docs/PRD.md` — product scope, page requirements, functional requirements, review gates, and open decisions.
- `docs/Copy.md` — approved English master copy, with review and pending notes.
- `docs/DESIGN.md` — incumbent visual and interaction documentation.
- `docs/IMAGE-INDEX.md` — status and provenance of visual references and real project imagery.
- `docs/LEGAL-REVIEW.md` — privacy, legal, accessibility, and pre-launch audit findings.
- Four owner-supplied real project screenshots in `public/images/projects/` for TCM Praxis Weissenberger-Lu, Samaritains Fribourg, Lia Noble, and Écrin du félin.
- Implemented React/Vite source under `src/`, including service, project, process, FAQ, and enquiry data.

Evidence that must not be fabricated because it is absent or unapproved: real founder portrait, approved testimonials, verified career statistics, real booking-flow imagery, e-commerce/AI/maintenance project screenshots, approved video reels, final legal entity details, and live enquiry delivery.

## Product Principles

1. Demonstrate craft through the site itself, but never let spectacle block comprehension or action.
2. Use real evidence only; every missing asset or unsupported claim remains absent rather than being simulated.
3. Make service choice easy without making it mandatory.
4. Pair creative technical ambition with practical SME business outcomes.
5. Treat trust, accessibility, privacy, and launch readiness as product features, not final polish.

## Accessibility & Inclusion

The site targets WCAG-conscious contrast, semantic headings and landmarks, visible focus, keyboard-accessible navigation and accordions, labeled fields, descriptive links and alt text, reduced-motion behavior, non-canvas access to core content, responsive behavior across mobile and desktop widths, and no flashing or motion that prevents reading.
