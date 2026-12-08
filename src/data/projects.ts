export interface ProjectItem {
  id: 'tcm' | 'samaritains' | 'lia-noble' | 'ecrin-du-felin';
  title: string;
  subtitle: string;
  location?: string;
  image: string;
  imageAlt: string;
  scopeSummary: string;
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
    title: 'TCM Praxis Weissenberger-Lu',
    subtitle: 'Health & Wellness / Online Booking',
    location: 'Zürich-Seebach',
    image: '/images/projects/tcm-praxis-weissenberger-lu.webp',
    imageAlt:
      'TCM Praxis Weissenberger-Lu website homepage featuring German treatment introduction, green booking buttons, language switcher, and practice waiting-room photo.',
    scopeSummary:
      'Bilingual German and English practice website with structured treatment information and an integrated online booking entry point.',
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
    title: 'Samaritains Fribourg',
    subtitle: 'Training & Emergency Services / Information Website',
    location: 'Fribourg',
    image: '/images/projects/samaritains-fribourg.webp',
    imageAlt:
      'Samaritains Fribourg website screenshot showing first-aid training photo, French headline Chacun·e peut sauver une vie, and red online registration button.',
    scopeSummary:
      'Information and course directory website highlighting first-aid training, AED resources, and direct online course registration.',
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
    title: 'Lia Noble',
    subtitle: 'Blog & Creative Content / Personal Website',
    image: '/images/projects/lia-noble.webp',
    imageAlt:
      'Lia Noble personal website screenshot with pink background and illustrated visual cards for Ma bio, Blog, Librairie, and Coffee.',
    scopeSummary:
      'Personal brand website organising biography, blog writing, book showcase, and reader touchpoints into an illustrated visual menu.',
  },
  {
    id: 'ecrin-du-felin',
    title: 'Écrin du félin',
    subtitle: 'Animal Breeding / Showcase Website',
    image: '/images/projects/ecrin-du-felin.webp',
    imageAlt:
      'Écrin du félin showcase website featuring a kitten on dark fabric, French introduction text, language menu, and green Notre histoire button.',
    scopeSummary:
      'Multilingual showcase website introducing a family Maine Coon and Norwegian Forest cattery with breed navigation and story access.',
  },
];
