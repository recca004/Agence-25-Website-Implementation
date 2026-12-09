import { sitePath } from '../utils/sitePath';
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
  businessChallenge?: string;
  confirmedServices: ServiceSlug[];
  missingNotes: string[];
  designDecision?: {
    context: string;
    decision: string;
    intendedBenefit: string;
    points: Array<{ title: string; detail: string }>;
  };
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
    image: sitePath('/images/projects/tcm-praxis-weissenberger-lu.webp'),
    imageAlt:
      'TCM Praxis Weissenberger-Lu website homepage featuring German treatment introduction, green booking buttons, language switcher, and practice waiting-room photo.',
    scopeSummary:
      'Bilingual German and English practice website with structured treatment information and an integrated online booking entry point.',
    businessChallenge:
      'Help patients in Zürich-Seebach quickly understand available TCM treatments in German or English and reach appointment booking without friction.',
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
    image: sitePath('/images/projects/samaritains-fribourg.webp'),
    imageAlt:
      'Samaritains Fribourg website screenshot showing first-aid training photo, French headline Chacun·e peut sauver une vie, and red online registration button.',
    scopeSummary:
      'Information and course directory website highlighting first-aid training, AED resources, and direct online course registration.',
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
  },
  {
    id: 'lia-noble',
    slug: 'lia-noble',
    route: '/work/lia-noble/',
    title: 'Lia Noble',
    subtitle: 'Blog & Creative Content / Personal Website',
    industry: 'Blog & Creative Content',
    client: 'Lia Noble',
    image: sitePath('/images/projects/lia-noble.webp'),
    imageAlt:
      'Lia Noble personal website screenshot with pink background and illustrated visual cards for Ma bio, Blog, Librairie, and Coffee.',
    scopeSummary:
      'Personal brand website organising biography, blog writing, book showcase, and reader touchpoints into an illustrated visual menu.',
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
    image: sitePath('/images/projects/ecrin-du-felin.webp'),
    imageAlt:
      'Écrin du félin showcase website featuring a kitten on dark fabric, French introduction text, language menu, and green Notre histoire button.',
    scopeSummary:
      'Multilingual showcase website introducing a family Maine Coon and Norwegian Forest cattery with breed navigation and story access.',
    confirmedServices: ['web-design'],
    missingNotes: [
      'Documented business challenge, design rationale, and full service breakdown pending owner input.',
      'No branding or e-commerce services claimed without confirmation.',
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
