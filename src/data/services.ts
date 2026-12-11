import { ProjectSlug, ServiceSlug } from './projects';

export type ServiceId =
  | 'web-design'
  | 'e-commerce'
  | 'online-booking'
  | 'ai-automation'
  | 'maintenance';

export interface ServiceDetailSection {
  eyebrow: string;
  heading: string;
  intro: string;
  items: Array<{ title: string; detail: string }>;
}

export interface ServicePriceAndTiming {
  eyebrow: string;
  heading: string;
  rows: Array<{ label: string; value: string; detail?: string }>;
  timingNote?: string;
  disclaimer: string;
}

export interface ServiceItem {
  id: ServiceId;
  slug: ServiceSlug;
  route: `/services/${ServiceSlug}/`;
  number: string;
  homeTitle: string;
  homeDescription: string;
  overviewTitle: string;
  overviewDescription: string;
  overviewCta: string;
  ctaLabel: string;
  formOptionLabel: string;
  tier: 'primary' | 'secondary';
  heroSubtitle: string;
  whoItSuits: {
    eyebrow: string;
    heading: string;
    summary: string;
    audiences: Array<{ title: string; detail: string }>;
  };
  detailSections: ServiceDetailSection[];
  problemsAndGoals: Array<{ title: string; detail: string }>;
  detailedDescription: string;
  whatsIncludedTitle: string;
  whatsIncluded: string[];
  priceAndTiming: ServicePriceAndTiming;
  showProcessOverview?: boolean;
  relatedServices: ServiceId[];
  confirmedProjects: ProjectSlug[];
  faqs: Array<{ question: string; answer: string }>;
  draftNotes: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design',
    slug: 'web-design',
    route: '/services/web-design/',
    number: '01',
    homeTitle: 'Web Design',
    homeDescription:
      'High-performance websites that showcase your business and convert visitors.',
    overviewTitle: 'Website design & redesign',
    overviewDescription:
      'Help customers understand what you offer and take the next step, from a first visit to an enquiry.',
    overviewCta: 'Explore web design',
    ctaLabel: 'Discuss your website',
    formOptionLabel: 'Web Design',
    tier: 'primary',
    heroSubtitle:
      'Clear structure, modern design, and responsive performance for businesses launching a new website or improving an existing one.',
    whoItSuits: {
      eyebrow: 'NEW SITE OR REDESIGN',
      heading: 'Built for businesses that need a clear, dependable online presence.',
      summary:
        'Whether launching for the first time or redesigning an outdated site, we review your current website, content, and business goals before deciding what to keep, improve, or replace.',
      audiences: [
        {
          title: 'Local service businesses',
          detail:
            'Help customers check services and coverage, review past work, and request a quote without friction.',
        },
        {
          title: 'Practices & independent specialists',
          detail:
            'Present treatments, services, and multilingual information clearly so visitors know what to do next.',
        },
        {
          title: 'Existing sites ready for a redesign',
          detail:
            'Restructure outdated pages, fix mobile readability issues, and plan ahead for future booking or e-commerce.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'VISITOR JOURNEY',
        heading: 'What visitors need to do on the site',
        intro:
          'Every page is structured around the practical actions your customers take when deciding to get in touch, book, or request a quote.',
        items: [
          {
            title: 'Understand your offer quickly',
            detail:
              'See what you do, who you help, and where you operate within seconds on desktop or mobile.',
          },
          {
            title: 'Check services, coverage, and past work',
            detail:
              'Compare services clearly, review real examples or relevant case studies, and build confidence before reaching out.',
          },
          {
            title: 'Take the next step easily',
            detail:
              'Follow clear enquiry, quote request, or booking pathways across key pages without searching for contact details.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Outdated or unclear presentation',
        detail:
          'Restructure pages so prospective clients immediately see what you offer and how to contact or book with you.',
      },
      {
        title: 'Poor mobile readability',
        detail:
          'Design responsive layouts tested across mobile, tablet, and desktop widths without cramped text or broken navigation.',
      },
      {
        title: 'Difficulty updating content',
        detail:
          'Provide clean content management options and agreed training so you can manage routine updates independently.',
      },
    ],
    detailedDescription:
      'Whether launching a new business presence or redesigning an existing website, we review your goals, content, and customer journey before designing and building a fast, maintainable website.',
    whatsIncludedTitle: 'What the project includes',
    whatsIncluded: [
      'Discovery review of your goals, audience, and existing website (for redesigns)',
      'Structured page hierarchy and user-focused visual design',
      'Responsive front-end and clean, scalable code',
      'Clear enquiry or next-step pathways across key pages',
      'Optional content management setup, agreed training, and multilingual support (DE / FR / EN) where scoped',
    ],
    priceAndTiming: {
      eyebrow: 'PRICE GUIDANCE & TIMING',
      heading: 'Guide prices and timing factors',
      rows: [
        {
          label: 'Small website',
          value: 'CHF 1,000–3,000',
          detail: 'Typically 2–4 weeks depending on content readiness and scope.',
        },
        {
          label: 'Business website (complete build or redesign)',
          value: 'CHF 3,000–7,000',
          detail: 'Typically 4–8 weeks including structured service pages and review rounds.',
        },
        {
          label: 'Complex or custom integrations',
          value: 'CHF 7,000–20,000',
          detail: 'Typically 8–12 weeks or more for larger multi-part builds.',
        },
      ],
      timingNote:
        'Focused improvements or additions to an existing website are scoped individually and can sit below these complete-project ranges. We agree on the schedule before development begins. Timing can change with project scope, content availability, feedback and integrations.',
      disclaimer:
        'Guide ranges only, not a binding quote. VAT, hosting, paid plugins and third-party fees are clarified in your project scope.',
    },
    showProcessOverview: true,
    relatedServices: ['online-booking', 'e-commerce', 'maintenance'],
    confirmedProjects: [
      'tcm-praxis-weissenberger-lu',
      'samaritains-fribourg',
      'lia-noble',
      'ecrin-du-felin',
    ],
    faqs: [
      {
        question: 'Can you redesign my existing website?',
        answer:
          'Yes. We review your current website, content and business goals before planning the redesign, and discuss which parts should be kept, improved or replaced.',
      },
      {
        question: 'Will I be able to manage my website myself?',
        answer:
          'Yes. We can provide a content management system and training so you can manage your website independently, as agreed in your project scope.',
      },
    ],
    draftNotes: [
      'Real mobile project screenshots pending from Mario alongside existing desktop examples.',
    ],
  },
  {
    id: 'online-booking',
    slug: 'online-booking',
    route: '/services/online-booking/',
    number: '02',
    homeTitle: 'Online Booking',
    homeDescription:
      'Simple and efficient booking solutions that save time and streamline your business.',
    overviewTitle: 'Online booking',
    overviewDescription:
      'Let customers choose a service and book an available time from their phone.',
    overviewCta: 'Explore online booking',
    ctaLabel: 'Discuss your booking setup',
    formOptionLabel: 'Online Booking',
    tier: 'primary',
    heroSubtitle:
      'Make it straightforward for clients and patients to compare services, pick a practitioner or stylist where needed, and book online from any device.',
    whoItSuits: {
      eyebrow: 'WHO IT SUITS',
      heading: 'Designed for appointment-based practices, salons, and local providers.',
      summary:
        'We build practical online booking flows for businesses where customers need clear treatment or service information before picking an available time.',
      audiences: [
        {
          title: 'Beauty & personal care',
          detail:
            'Help customers compare treatments, see prices, and book directly with a stylist or practitioner.',
        },
        {
          title: 'Health & wellness practices',
          detail:
            'Help patients understand a service, choose a practitioner, and find an available appointment online.',
        },
        {
          title: 'Studios & local service providers',
          detail:
            'Reduce back-and-forth phone and email scheduling by linking service pages directly to real availability.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'CUSTOMER BOOKING FLOW',
        heading: 'From choosing a service to receiving confirmation',
        intro:
          'Every step between reading about a service and confirming a slot is kept clear and mobile-friendly so visitors do not drop off halfway.',
        items: [
          {
            title: '01 / Compare services and prices',
            detail:
              'Visitors review treatments or appointments clearly so they know which option fits before opening the calendar.',
          },
          {
            title: '02 / Choose a practitioner and time',
            detail:
              'Select a practitioner or stylist (where applicable) and pick an available slot from desktop or mobile.',
          },
          {
            title: '03 / Enter details and confirm',
            detail:
              'Submit contact details through a clean booking step and receive appointment confirmation.',
          },
        ],
      },
      {
        eyebrow: 'OWNER & TEAM VIEW',
        heading: 'Calendars, staff, and appointments aligned with your workflow',
        intro:
          'Before recommending an integration, I review how your business currently manages appointments, team availability, and existing calendar tools.',
        items: [
          {
            title: 'Service durations & availability rules',
            detail:
              'Configure appointment types and scheduling windows around your actual opening hours and working rhythm.',
          },
          {
            title: 'Staff & practitioner calendars',
            detail:
              'Review how individual team schedules and calendars connect so bookings route cleanly without double-booking.',
          },
          {
            title: 'Compatible tool integration',
            detail:
              'Connect compatible booking tools cleanly into an existing website or a newly designed practice site.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Back-and-forth scheduling messages',
        detail:
          'Reduce manual phone and email coordination by giving visitors a clear, self-service booking path.',
      },
      {
        title: 'Disconnected booking experience',
        detail:
          'Align service descriptions directly with booking actions so customers do not get lost before confirming.',
      },
      {
        title: 'Compatibility with existing tools',
        detail:
          'Review how your current website and calendar tools operate before recommending an integration.',
      },
    ],
    detailedDescription:
      'We design clear service pages paired with practical online booking flows for practices, studios, salons, and local service providers—integrating compatible booking tools cleanly into your website.',
    whatsIncludedTitle: 'What is included in setup',
    whatsIncluded: [
      'Review of your current appointment types, staff calendars, and scheduling workflow',
      'Clear service presentation linked directly to booking actions',
      'Mobile-friendly booking integration compatible with your website',
      'Confirmation flow review and practical setup guidance',
    ],
    priceAndTiming: {
      eyebrow: 'SETUP OPTIONS & COSTS',
      heading: 'Setup options and guide pricing',
      rows: [
        {
          label: 'Option A — Add booking to your current website',
          value: 'Quoted by scope',
          detail:
            'Focused booking setups or integrations into an existing website typically sit in the lower part of the CHF 500–7,000 guide range, subject to compatibility review of your current site and booking system.',
        },
        {
          label: 'Option B — Business website + online booking (complete project)',
          value: 'CHF 3,000–7,000',
          detail: 'Typically 4–8 weeks when designing or redesigning the website alongside booking.',
        },
        {
          label: 'Ongoing support & third-party tools',
          value: 'CHF 150–650 / month (care)',
          detail:
            'Optional website care plan; any third-party booking software subscription fees are clarified in your project scope.',
        },
      ],
      disclaimer:
        'Guide ranges only, not a binding quote. VAT, hosting, paid plugins and third-party booking tool fees are clarified in your project scope.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: ['tcm-praxis-weissenberger-lu'],
    faqs: [
      {
        question: 'Can you add booking to my current site?',
        answer:
          'Yes, where the current website and booking system are compatible. I’ll review your site and the way you take bookings before recommending an integration.',
      },
      {
        question: 'How long does a booking website take?',
        answer:
          'A business website and online booking setup typically takes 4–8 weeks, depending on scope, content availability, feedback, and calendar integrations.',
      },
      {
        question: 'What happens after I contact you?',
        answer:
          'We review your enquiry, discuss your goals and recommend the next steps before you make a commitment.',
      },
    ],
    draftNotes: [
      'Real booking-flow and owner calendar/staff screenshots pending from Mario.',
    ],
  },
  {
    id: 'e-commerce',
    slug: 'e-commerce',
    route: '/services/e-commerce/',
    number: '03',
    homeTitle: 'E-commerce',
    homeDescription:
      'Custom online stores that deliver a seamless experience and drive sales.',
    overviewTitle: 'E-commerce',
    overviewDescription:
      'Give shoppers a clear path from finding the right product to paying for their order.',
    overviewCta: 'Explore online shops',
    ctaLabel: 'Plan your online shop',
    formOptionLabel: 'E-commerce',
    tier: 'primary',
    heroSubtitle:
      'Custom online stores built around clear product discovery, smooth mobile checkout, and practical day-to-day order management.',
    whoItSuits: {
      eyebrow: 'WHO THE SHOP IS FOR',
      heading: 'For retail businesses selling online—or preparing to expand.',
      summary:
        'Whether launching a dedicated online store or planning a website redesign now with an online shop added in a later phase, we structure the storefront around how your customers actually shop.',
      audiences: [
        {
          title: 'Retail & product brands',
          detail:
            'Help shoppers browse categories, compare products, and complete purchases cleanly on mobile and desktop.',
        },
        {
          title: 'Businesses expanding in phases',
          detail:
            'Start with a clear website redesign prepared for future e-commerce and add the shop when your catalogue is ready.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'STOREFRONT EXPERIENCE',
        heading: 'Product page, basket, and checkout',
        intro:
          'Every step from browsing a category to completing payment is designed to avoid mobile friction and unnecessary distractions.',
        items: [
          {
            title: '01 / Clear product pages',
            detail:
              'Organise categories, product details, and pricing so shoppers quickly confirm they have found the right item.',
          },
          {
            title: '02 / Straightforward basket review',
            detail:
              'Let customers review quantities, options, and delivery details cleanly without losing their place.',
          },
          {
            title: '03 / Mobile-friendly checkout',
            detail:
              'Provide a focused path from basket to order payment designed specifically for small phone screens as well as desktop.',
          },
        ],
      },
      {
        eyebrow: 'STORE OPERATIONS',
        heading: 'How staff manage products and orders',
        intro:
          'Your store is set up so you and your team can keep products, pricing, and incoming orders organised without relying on a developer for routine changes.',
        items: [
          {
            title: 'Independent product management',
            detail:
              'Add, update, or archive products and descriptions through a structured management setup.',
          },
          {
            title: 'Order workflow & handover training',
            detail:
              'Review how orders move from confirmation to fulfilment and include agreed training so staff can manage updates confidently.',
          },
        ],
      },
      {
        eyebrow: 'REGIONAL & TECHNICAL SETUP',
        heading: 'Payment, delivery, and language needs',
        intro:
          'Swiss and international retail shops often need specific payment, shipping, and language configurations clarified before build starts.',
        items: [
          {
            title: 'Supported payment methods',
            detail:
              'Review and integrate supported payment configurations matched to your customers and region.',
          },
          {
            title: 'Delivery & shipping rules',
            detail:
              'Configure clear shipping zones, rates, or pickup options aligned with how your orders are fulfilled.',
          },
          {
            title: 'Multilingual storefront options',
            detail:
              'Plan German, French, or English catalogue structure cleanly where multilingual selling is part of your scope.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Confusing product navigation',
        detail:
          'Organise categories and product details so shoppers can find what they need without friction.',
      },
      {
        title: 'Checkout drop-off on mobile',
        detail:
          'Create a clear, distraction-free path from product selection through cart and payment.',
      },
      {
        title: 'Phased growth plans',
        detail:
          'Plan a website redesign with future e-commerce in mind if you prefer to add a shop in a later stage.',
      },
    ],
    detailedDescription:
      'We build custom online stores tailored to your catalogue, payment methods, and operational workflow—or prepare your website architecture so an online shop can be added cleanly when you are ready.',
    whatsIncludedTitle: 'Typical e-commerce scope',
    whatsIncluded: [
      'Store structure and product category planning',
      'Clean product, basket, and checkout pages designed for mobile and desktop shopping',
      'Integration with supported payment and shipping configurations',
      'Order management workflow review and agreed staff handover training',
    ],
    priceAndTiming: {
      eyebrow: 'SCOPE & GUIDE PRICE',
      heading: 'E-commerce project budget guide',
      rows: [
        {
          label: 'Advanced e-commerce / custom build (complete shop)',
          value: 'CHF 7,000–12,000',
          detail: 'Typically 8–12 weeks or more depending on catalogue, languages, and payment/shipping rules.',
        },
        {
          label: 'Large store / custom integrations',
          value: 'CHF 12,000–20,000',
          detail: 'For larger catalogues or deeper operational/CRM integrations.',
        },
      ],
      timingNote:
        'Smaller phased websites prepared for future e-commerce follow standard website timelines (4–8 weeks). Focused e-commerce setups or improvements to an existing shop can start from CHF 1,500 within the overall guide range. Exact schedule is agreed before build starts.',
      disclaimer:
        'Guide ranges only, not a binding quote. VAT, hosting, paid plugins and payment/shipping provider fees are clarified in your project scope.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Can I start with a redesign and add a shop later?',
        answer:
          'Yes. We can plan the redesign with future e-commerce in mind and add the shop when you’re ready. I’ll discuss the platform and what needs to be prepared first.',
      },
      {
        question: 'Will I be able to manage products myself?',
        answer:
          'Yes. We can provide a content and product management setup with agreed training so you can manage updates independently.',
      },
    ],
    draftNotes: [
      'Confirmed e-commerce portfolio screenshots and approved payment/shipping provider list pending from Mario.',
    ],
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    route: '/services/ai-automation/',
    number: '04',
    homeTitle: 'AI Automation',
    homeDescription:
      'Smart workflows that automate tasks, improve efficiency and free up your time.',
    overviewTitle: 'AI & automation',
    overviewDescription:
      'Cut repeat admin work by connecting your website, forms, and business tools.',
    overviewCta: 'Explore automation',
    ctaLabel: 'Tell Mario about a task you repeat',
    formOptionLabel: 'AI Automation',
    tier: 'secondary',
    heroSubtitle:
      'Connect your website, enquiry forms, booking tools, and business software to reduce repetitive manual admin safely.',
    whoItSuits: {
      eyebrow: 'REPEAT TASKS TO SIMPLIFY',
      heading: 'Practical automation built around tasks your team repeats every week.',
      summary:
        'We review your current website, forms, and business tools first so only dependable, practical automations are proposed.',
      audiences: [
        {
          title: 'Enquiry & lead handling',
          detail:
            'Route website form submissions cleanly into your inbox, CRM, or tracking sheet instead of manual copy-pasting.',
        },
        {
          title: 'Booking & payment follow-ups',
          detail:
            'Connect existing booking, payment, and notification tools so routine updates stay synchronised.',
        },
        {
          title: 'Repetitive admin steps',
          detail:
            'Identify recurring manual tasks where safe connections or AI-assisted preparation save time without removing human control.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'TOOLS & HUMAN REVIEW',
        heading: 'Tools reviewed and where a person checks the work',
        intro:
          'Every workflow starts with a technical review of your existing software and defines clearly where human review stays in control.',
        items: [
          {
            title: 'Existing tools evaluated first',
            detail:
              'We review your website, enquiry forms, booking tools, payment setup, CRM, and email software to see what can be connected safely.',
          },
          {
            title: 'Human checks built into the flow',
            detail:
              'Before any automation goes live—and on client-facing outputs—we verify behaviour together and agree where a person reviews or approves results.',
          },
          {
            title: 'Clear workflow documentation',
            detail:
              'You receive straightforward documentation explaining how connected steps run and how to pause or adjust them.',
          },
        ],
      },
      {
        eyebrow: 'ONGOING SUPPORT',
        heading: 'Keeping connected workflows reliable after launch',
        intro:
          'Because tools and APIs evolve, ongoing technical support helps keep integrations dependable as your business changes.',
        items: [
          {
            title: 'Post-launch monitoring & updates',
            detail:
              'Optional ongoing maintenance (CHF 150–650 / month, based on agreed support level) covers updates, checks, and troubleshooting.',
          },
          {
            title: 'Expanding step by step',
            detail:
              'Start with one reliable workflow and review additional automations later once the first connection proves useful.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Manual copy-pasting between tools',
        detail:
          'Route enquiry details, notifications, and records cleanly between your website and existing business software.',
      },
      {
        title: 'Uncertain automation fit',
        detail:
          'Evaluate existing booking, payment, CRM, and email tools first so only practical, reliable workflows are proposed.',
      },
      {
        title: 'Time lost on repetitive admin',
        detail:
          'Free up time spent on routine administrative steps without overcomplicating your daily operations.',
      },
    ],
    detailedDescription:
      'We review your current website, forms, and business tools to identify repeat tasks that can be safely connected and automated—proposing practical integrations matched to your actual workflow.',
    whatsIncludedTitle: 'What is included',
    whatsIncluded: [
      'Technical audit of your current forms, booking, payment, CRM, and business tools',
      'Proposal of safe, practical workflow connections and AI-assisted steps',
      'Implementation and verification of agreed automations',
      'Clear documentation of how connected workflows behave and where human checks sit',
    ],
    priceAndTiming: {
      eyebrow: 'SETUP & RUNNING COSTS',
      heading: 'Setup guide and ongoing costs',
      rows: [
        {
          label: 'Custom development & AI automation',
          value: 'CHF 7,000–12,000',
          detail: 'Guide range for custom workflow builds and connected integrations.',
        },
        {
          label: 'Large project / complex integrations',
          value: 'CHF 12,000–20,000',
          detail: 'For multi-system integrations across website, CRM, booking, and internal tools.',
        },
        {
          label: 'Ongoing support & third-party tool fees',
          value: 'CHF 150–650 / month (support)',
          detail:
            'Optional support plan; third-party software licenses and API usage costs are clarified in your project scope.',
        },
      ],
      timingNote:
        'Smaller focused integrations are scoped individually after reviewing your current tools and can start from CHF 1,500 within the overall guide range.',
      disclaimer:
        'Guide ranges only, not a binding quote. VAT, paid plugins, software licenses and third-party API fees are clarified in your project scope.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'online-booking', 'maintenance'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Can you help with AI automation and integrations?',
        answer:
          'Yes. We can review your existing booking, payment, CRM and business tools, then propose suitable integrations and automation for the tasks you want to improve.',
      },
      {
        question: 'Can you automate tasks for my business?',
        answer:
          'Yes. I can review your website, forms and business tools and propose ways to reduce repeat admin tasks, based on what can be connected safely.',
      },
    ],
    draftNotes: [
      'One approved worked start-to-finish automation example and confirmed tool/platform list pending from Mario.',
    ],
  },
  {
    id: 'maintenance',
    slug: 'website-care',
    route: '/services/website-care/',
    number: '05',
    homeTitle: 'Website Maintenance',
    homeDescription:
      'Keep your website secure, updated and reliable with ongoing technical support.',
    overviewTitle: 'Website care & maintenance',
    overviewDescription:
      'Get help with updates, backups, fixes, and ongoing support after launch.',
    overviewCta: 'Explore website care',
    ctaLabel: 'Ask about website care',
    formOptionLabel: 'Website Maintenance',
    tier: 'secondary',
    heroSubtitle:
      'Ongoing updates, backups, technical checks, and reliable support so your website stays secure and dependable—whether built by Agence 25 or taken over after an initial review.',
    whoItSuits: {
      eyebrow: 'WHO THE PLAN SUITS',
      heading: 'For sites we built—and existing websites built elsewhere.',
      summary:
        'You do not need to have built your website with Agence 25 to get ongoing technical care. We start existing sites with a quick technical check before agreeing on support.',
      audiences: [
        {
          title: 'Agence 25 websites after launch',
          detail:
            'Keep your new website, booking integration, or online shop updated, backed up, and supported under agreed terms.',
        },
        {
          title: 'Owners of existing websites',
          detail:
            'Subject to an initial technical review of platform, access, updates, and backups, we can take over maintenance for sites built elsewhere.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'CORE CARE AREAS',
        heading: 'Updates, backups, checks, and fixes',
        intro:
          'Routine technical care prevents small software or plugin conflicts from turning into downtime.',
        items: [
          {
            title: 'Updates',
            detail:
              'Keep your website core, themes, and extensions updated systematically with compatibility checks.',
          },
          {
            title: 'Backups',
            detail:
              'Maintain regular backup oversight so your site and content have a reliable recovery point.',
          },
          {
            title: 'Technical checks',
            detail:
              'Review site health, hosting coordination, and key interactive paths such as forms and booking links.',
          },
          {
            title: 'Fixes & troubleshooting',
            detail:
              'Have a direct technical contact who already knows your setup when something breaks or needs adjustment.',
          },
        ],
      },
      {
        eyebrow: 'SUPPORT WORKFLOW',
        heading: 'How to request help',
        intro:
          'When you need a fix, update, or technical check, you work directly with Mario rather than a rotating support queue.',
        items: [
          {
            title: '1. Initial technical review (existing sites)',
            detail:
              'If your site was built elsewhere, we inspect platform, hosting access, updates, and backups first so nothing is overlooked.',
          },
          {
            title: '2. Direct request under agreed terms',
            detail:
              'Send your update or issue directly via our contact channel; scope and handling follow the support plan agreed before launch or handover.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Neglected software and plugin updates',
        detail:
          'Keep your website core, themes, and extensions maintained systematically rather than waiting for issues.',
      },
      {
        title: 'Uncertainty when something breaks',
        detail:
          'Have a direct point of contact who understands your site and can investigate fixes cleanly.',
      },
      {
        title: 'Taking over an existing website',
        detail:
          'Start with a technical review of platform, access, and backups even if your site was built elsewhere.',
      },
    ],
    detailedDescription:
      'We provide ongoing technical maintenance, backups, hosting coordination, updates, and support—both for websites built by Agence 25 and existing websites reviewed for handover.',
    whatsIncludedTitle: 'What website care includes',
    whatsIncluded: [
      'Initial technical review of platform, hosting, access, and backup setup',
      'Routine software updates and compatibility checks',
      'Regular backup oversight and technical troubleshooting',
      'Direct ongoing support aligned with agreed terms',
    ],
    priceAndTiming: {
      eyebrow: 'MONTHLY PRICE & SCOPE',
      heading: 'Monthly care guide and scope',
      rows: [
        {
          label: 'Monthly care & support packages',
          value: 'CHF 150–650 / month',
          detail:
            'Covers ongoing maintenance, hosting coordination, updates, and technical support based on the agreed support level.',
        },
        {
          label: 'Initial review (existing sites)',
          value: 'Confirmed before start',
          detail:
            'Platform, access, backup state, and current update health are reviewed before agreeing on ongoing care terms.',
        },
      ],
      disclaimer:
        'Guide range only, not a binding quote. Exact inclusions, response terms, VAT, hosting, and paid plugin/license fees are agreed in writing before support starts.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'e-commerce', 'online-booking'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Can you maintain a site someone else built?',
        answer:
          'Yes, subject to an initial technical review. I’ll check the platform, access, updates and backups before agreeing on the support needed.',
      },
      {
        question: 'Do you provide support after launch?',
        answer:
          'Yes. We offer ongoing maintenance, hosting, updates and technical support. We discuss and agree on the right support plan before launch.',
      },
    ],
    draftNotes: [
      'Sample monthly report format and confirmed response-time SLAs pending from Mario.',
    ],
  },
];

export const HOME_SERVICES_ORDER: ServiceId[] = [
  'web-design',
  'online-booking',
  'e-commerce',
  'ai-automation',
];

/** SERVICES is the English master catalog. Locale-aware access goes through
    getServices/getServiceBySlug so translations stay typechecked against the
    same ServiceItem shape. */
import { Locale } from '../i18n/locale';
import { SERVICES_FR } from '../i18n/data/services-fr';
import { SERVICES_DE } from '../i18n/data/services-de';

export function getServices(locale: Locale): ServiceItem[] {
  if (locale === 'fr') return SERVICES_FR;
  if (locale === 'de') return SERVICES_DE;
  return SERVICES;
}

export function getServiceBySlug(slug: string, locale: Locale = 'en'): ServiceItem | undefined {
  return getServices(locale).find((s) => s.slug === slug);
}

export function getServiceById(id: ServiceId, locale: Locale = 'en'): ServiceItem | undefined {
  return getServices(locale).find((s) => s.id === id);
}
