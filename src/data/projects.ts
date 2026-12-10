export type ProjectSlug =
  | 'tcm-praxis-weissenberger-lu'
  | 'samaritains-fribourg'
  | 'lia-noble'
  | 'ecrin-du-felin';

export type ServiceSlug =
  | 'web-design'
  | 'online-booking'
  | 'e-commerce'
  | 'ai-automation'
  | 'website-care';

/**
 * Evidence-led case study model (v1.10). Every section carries an explicit
 * evidence status so public pages can distinguish confirmed facts from
 * retrospective analysis and unmeasured intentions. Sections that require
 * owner confirmation stay unpublished — absence is honest, fiction is not.
 */
export type CaseStudyStage =
  | 'problem'
  | 'evidence'
  | 'hypothesis'
  | 'exploration'
  | 'decision'
  | 'testing'
  | 'outcome';

export type EvidenceStatus =
  | 'confirmed-fact'
  | 'observable-feature'
  | 'confirmed-decision'
  | 'retrospective-analysis'
  | 'intended-benefit'
  | 'test-result'
  | 'measured-outcome'
  | 'measurement-plan';

export interface CaseStudyEvidenceSection {
  stage: CaseStudyStage;
  status: EvidenceStatus;
  title: string;
  body?: string;
  points?: Array<{ title: string; detail: string }>;
}

export interface ProjectItem {
  id: 'tcm' | 'samaritains' | 'lia-noble' | 'ecrin-du-felin';
  slug: ProjectSlug;
  route: `/work/${ProjectSlug}/`;
  title: string;
  subtitle: string;
  industry: string;
  client: string;
  location?: string;
  image: string;
  imageAlt: string;
  scopeSummary: string;
  roleSummary: string;
  deliverables: string[];
  businessChallenge?: string;
  visitorCapabilities: string[];
  confirmedServices: ServiceSlug[];
  missingNotes: string[];
  designDecision?: {
    context: string;
    decision: string;
    intendedBenefit: string;
    points: Array<{ title: string; detail: string }>;
  };
  evidenceSections?: CaseStudyEvidenceSection[];
}

// Order in Selected Work grid: TCM, Samaritains, Lia Noble, Écrin du félin.
// Note: In the Hero stacked composition, Écrin du félin sits at the front of the stack.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'tcm',
    slug: 'tcm-praxis-weissenberger-lu',
    route: '/work/tcm-praxis-weissenberger-lu/',
    title: 'TCM Praxis Weissenberger-Lu',
    subtitle: 'Health & Wellness / Online Booking',
    industry: 'Health & Wellness',
    client: 'TCM Praxis Weissenberger-Lu',
    location: 'Zürich-Seebach',
    image: '/images/projects/tcm-praxis-weissenberger-lu.webp',
    imageAlt:
      'TCM Praxis Weissenberger-Lu website homepage featuring German treatment introduction, green booking buttons, language switcher, and practice waiting-room photo.',
    scopeSummary:
      'Bilingual German and English practice website with structured treatment information and an integrated online booking entry point.',
    roleSummary:
      'Website design, bilingual German and English page structure, and online booking entry-point integration.',
    deliverables: [
      'Bilingual German and English practice website',
      'Structured treatment information and first-visit guidance',
      'Direct online booking actions in both navigation bar and hero',
    ],
    businessChallenge:
      'Help patients in Zürich-Seebach quickly understand available TCM treatments in German or English and reach appointment booking without friction.',
    visitorCapabilities: [
      'Review TCM treatments and first-visit guidance from the main navigation',
      'Switch between German (DE) and English (EN) via the header language switcher',
      'Open the online appointment booking flow directly from the navigation bar or hero',
    ],
    confirmedServices: ['web-design', 'online-booking'],
    missingNotes: [
      'Detailed case study narrative and approved patient booking-flow screenshots pending owner review.',
      'No measured conversion or traffic outcomes claimed without verified analytics.',
    ],
    designDecision: {
      context: 'TCM Praxis Weissenberger-Lu — Zürich',
      decision:
        'I placed treatment information and the booking action at the centre of the website so patients have a clear next step.',
      intendedBenefit:
        'Clearer treatment information and a direct route to booking without unnecessary friction.',
      points: [
        {
          title: 'Clearer treatment paths',
          detail: 'Patients can reach therapies and first-visit guidance directly from the header.',
        },
        {
          title: 'Direct booking action',
          detail: 'Primary booking buttons remain visible in both the navigation bar and hero.',
        },
        {
          title: 'DE / EN bilingual access',
          detail: 'Language switch sits clearly beside the main booking call to action.',
        },
      ],
    },
    evidenceSections: [
      {
        stage: 'outcome',
        status: 'measurement-plan',
        title: 'Proposed outcome measurement',
        body: 'No business results have been measured for this project yet. These are the measurements proposed for the site’s actual purpose — patient information and appointment booking — together with the data each one would require.',
        points: [
          {
            title: 'Booking completion rate',
            detail: 'Share of booking-flow starts that finish — the core conversion this site exists for. Requires booking-system analytics or manual counts; no historical data known.',
          },
          {
            title: 'Booking entry click-through',
            detail: 'Clicks on the navigation and hero booking actions per session. Requires lightweight privacy-respecting analytics agreed with the client.',
          },
          {
            title: 'Language usage split (DE / EN)',
            detail: 'Proportion of visitors using each language, validating the bilingual investment. Requires analytics data.',
          },
          {
            title: 'Treatment-page engagement',
            detail: 'Which treatments visitors review before booking, informing content priority. Requires analytics data.',
          },
        ],
      },
    ],
  },
  {
    id: 'samaritains',
    slug: 'samaritains-fribourg',
    route: '/work/samaritains-fribourg/',
    title: 'Samaritains Fribourg',
    subtitle: 'Training & Emergency Services / Information Website',
    industry: 'Training & Emergency Services',
    client: 'Samaritains Fribourg',
    location: 'Fribourg',
    image: '/images/projects/samaritains-fribourg.webp',
    imageAlt:
      'Samaritains Fribourg website screenshot showing first-aid training photo, French headline Chacun·e peut sauver une vie, and red online registration button.',
    scopeSummary:
      'Information and course directory website highlighting first-aid training, AED resources, and direct online course registration.',
    roleSummary:
      'Website design and information architecture organising first-aid courses, AED resources, and online registration access.',
    deliverables: [
      'Structured French-language course directory and information website',
      'Separated sections for first-aid courses, defibrillators, and medico-sanitary services',
      'High-contrast online course registration entry point in the hero',
    ],
    visitorCapabilities: [
      'Browse first-aid courses, defibrillator (AED) resources, and medico-sanitary services in French',
      'Follow the direct online registration action paired with the homepage introduction',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Original business brief, challenge details, and confirmation of registration-system scope pending owner review.',
      'Case study rationale currently uses proposed copy awaiting Mario’s confirmation.',
    ],
    designDecision: {
      context: 'Samaritains Fribourg — First aid & training',
      decision:
        'I made course information and registration visible from the homepage so visitors can find the training and know how to sign up.',
      intendedBenefit:
        'Immediate visibility of first-aid courses and a straightforward registration entry point.',
      points: [
        {
          title: 'Structured course navigation',
          detail: 'First-aid courses, defibrillators, and medico-sanitary services separated cleanly.',
        },
        {
          title: 'Prominent registration action',
          detail: 'High-contrast registration button paired directly with the hero message.',
        },
        {
          title: 'Accessible French copy',
          detail: 'Plain, clear introductory copy guiding prospective participants.',
        },
      ],
    },
    evidenceSections: [
      {
        stage: 'outcome',
        status: 'measurement-plan',
        title: 'Proposed outcome measurement',
        body: 'No business results have been measured for this project yet. These are the measurements proposed for the site’s actual purpose — course discovery and registration — together with the data each one would require.',
        points: [
          {
            title: 'Registration click-through rate',
            detail: 'Clicks on the registration action per homepage session — the measurable handoff the homepage is built around. Requires analytics data.',
          },
          {
            title: 'Registration completion',
            detail: 'Only meaningful if the project scope confirms involvement in the registration flow itself; otherwise honest measurement stops at handoff clicks.',
          },
          {
            title: 'Course-page engagement',
            detail: 'Which courses attract attention, informing content priority. Requires analytics data.',
          },
        ],
      },
    ],
  },
  {
    id: 'lia-noble',
    slug: 'lia-noble',
    route: '/work/lia-noble/',
    title: 'Lia Noble',
    subtitle: 'Blog & Creative Content / Personal Website',
    industry: 'Blog & Creative Content',
    client: 'Lia Noble',
    image: '/images/projects/lia-noble.webp',
    imageAlt:
      'Lia Noble personal website screenshot with pink background and illustrated visual cards for Ma bio, Blog, Librairie, and Coffee.',
    scopeSummary:
      'Personal brand website organising biography, blog writing, book showcase, and reader touchpoints into an illustrated visual menu.',
    roleSummary:
      'Personal website design and layout organising biography, blog writing, book showcase, and reader touchpoints.',
    deliverables: [
      'Personal brand website with illustrated visual card navigation',
      'Dedicated pathways for biography, blog, book showcase, and reader support',
    ],
    visitorCapabilities: [
      'Explore Ma bio, Blog, Librairie, and Coffee sections directly from the visual card menu',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Full project scope, design rationale, and whether any commerce/shop functionality was included remain unconfirmed.',
      'Additional page screenshots and approved client feedback pending.',
    ],
    evidenceSections: [
      {
        stage: 'outcome',
        status: 'measurement-plan',
        title: 'Proposed outcome measurement',
        body: 'No business results have been measured for this project yet. For a personal brand site, honest measurement means traffic and engagement rather than a forced conversion narrative.',
        points: [
          {
            title: 'Content engagement',
            detail: 'Blog reads, time on content, and navigation from the visual card menu into sections. Requires analytics data if any exists.',
          },
          {
            title: 'Book-interest clicks',
            detail: 'Clicks towards the book showcase or purchase paths, depending on the confirmed project scope.',
          },
        ],
      },
    ],
  },
  {
    id: 'ecrin-du-felin',
    slug: 'ecrin-du-felin',
    route: '/work/ecrin-du-felin/',
    title: 'Écrin du félin',
    subtitle: 'Animal Breeding / Showcase Website',
    industry: 'Animal Breeding',
    client: 'Écrin du félin',
    image: '/images/projects/ecrin-du-felin.webp',
    imageAlt:
      'Écrin du félin showcase website featuring a kitten on dark fabric, French introduction text, language menu, and green Notre histoire button.',
    scopeSummary:
      'Multilingual showcase website introducing a family Maine Coon and Norwegian Forest cattery with breed navigation and story access.',
    roleSummary:
      'Multilingual showcase website design presenting the cattery introduction, breed navigation, and story access.',
    deliverables: [
      'Multilingual showcase website with top-bar language menu',
      'Breed presentation for Maine Coon and Norwegian Forest cats and cattery story access',
    ],
    visitorCapabilities: [
      'Switch site language from the top language menu',
      'Read the cattery introduction and navigate to Notre histoire and breed pages',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Documented business challenge, design rationale, and full service breakdown pending owner input.',
      'No branding or e-commerce services claimed without confirmation.',
    ],
    evidenceSections: [
      {
        stage: 'outcome',
        status: 'measurement-plan',
        title: 'Proposed outcome measurement',
        body: 'No business results have been measured for this project yet. These are the measurements proposed for the site’s actual purpose — presenting the cattery and generating enquiries — together with the data each one would require.',
        points: [
          {
            title: 'Enquiry and contact actions',
            detail: 'Clicks towards contact or adoption-enquiry paths. Requires analytics data or client-reported enquiry counts.',
          },
          {
            title: 'Language usage',
            detail: 'Which languages visitors use, validating the multilingual investment. Requires analytics data.',
          },
          {
            title: 'Client-reported enquiries',
            detail: 'Even qualitative feedback — whether enquirers mention the website — is legitimate evidence when labeled as client-reported.',
          },
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
