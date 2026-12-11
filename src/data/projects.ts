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
  solutionProvided: string;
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
    solutionProvided:
      'A bilingual German and English practice website in which treatment information, first-visit guidance and the online booking entry point form one connected path: visitors can read about a treatment and continue directly to appointment booking from the navigation bar or the hero.',
    visitorCapabilities: [
      'Review TCM treatments and first-visit guidance from the main navigation',
      'Switch between German (DE) and English (EN) via the header language switcher',
      'Open the online appointment booking flow directly from the navigation bar or hero',
    ],
    confirmedServices: ['web-design', 'online-booking'],
    missingNotes: [
      'Detailed case study narrative and approved patient booking-flow screenshots pending owner review.',
      'Measurement plan preserved internally in docs/V1.10-EVIDENCE-ACCESSIBILITY-AI-RESEARCH.md; no public measurement messaging.',
    ],
    designDecision: {
      context: 'TCM Praxis Weissenberger-Lu — Zürich',
      decision:
        'Treatment information and the booking action sit at the centre of the finished website, giving patients a clear next step.',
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
    businessChallenge:
      'Present first-aid training, AED resources and medico-sanitary services clearly in French, and give prospective participants a direct route to online course registration.',
    solutionProvided:
      'A structured French-language information website that separates first-aid courses, defibrillator resources and medico-sanitary services into distinct sections, with a high-contrast online registration action placed directly beside the homepage introduction.',
    visitorCapabilities: [
      'Browse first-aid courses, defibrillator (AED) resources, and medico-sanitary services in French',
      'Follow the direct online registration action paired with the homepage introduction',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Original business brief, challenge details, and confirmation of registration-system scope pending owner review.',
    ],
    designDecision: {
      context: 'Samaritains Fribourg — First aid & training',
      decision:
        'Course information and the registration entry point are visible directly from the homepage of the finished website, so visitors can find the training and know how to sign up.',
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
    businessChallenge:
      'Bring biography, blog writing, book showcase and reader touchpoints together in one personal website visitors can navigate without searching.',
    solutionProvided:
      'A personal brand website organised around an illustrated visual card menu, giving the biography, blog, book showcase and reader support their own clear pathways from a single entry point.',
    visitorCapabilities: [
      'Explore Ma bio, Blog, Librairie, and Coffee sections directly from the visual card menu',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Full project scope, design rationale, and whether any commerce/shop functionality was included remain unconfirmed.',
      'Additional page screenshots and approved client feedback pending.',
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
    businessChallenge:
      'Introduce a family cattery and its Maine Coon and Norwegian Forest cats to visitors in more than one language.',
    solutionProvided:
      'A multilingual showcase website with a top-bar language menu, dedicated breed presentations and direct access to the cattery story from the introduction.',
    visitorCapabilities: [
      'Switch site language from the top language menu',
      'Read the cattery introduction and navigate to Notre histoire and breed pages',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Documented business challenge, design rationale, and full service breakdown pending owner input.',
      'No branding or e-commerce services claimed without confirmation.',
    ],
  },
];

/** PROJECTS is the English master; translations satisfy the same ProjectItem shape. */
import { Locale } from '../i18n/locale';
import { PROJECTS_FR } from '../i18n/data/projects-fr';
import { PROJECTS_DE } from '../i18n/data/projects-de';

export function getProjects(locale: Locale): ProjectItem[] {
  if (locale === 'fr') return PROJECTS_FR;
  if (locale === 'de') return PROJECTS_DE;
  return PROJECTS;
}

export function getProjectBySlug(slug: string, locale: Locale = 'en'): ProjectItem | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}
