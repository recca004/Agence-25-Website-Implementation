import { ProjectSlug, ServiceSlug } from './projects';

export type ServiceId =
  | 'web-design'
  | 'e-commerce'
  | 'online-booking'
  | 'ai-automation'
  | 'maintenance';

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
  formOptionLabel: string;
  tier: 'primary' | 'secondary';
  heroSubtitle: string;
  problemsAndGoals: Array<{ title: string; detail: string }>;
  detailedDescription: string;
  whatsIncluded: string[];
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
    formOptionLabel: 'Web Design',
    tier: 'primary',
    heroSubtitle:
      'Clear structure, modern design, and responsive performance tailored for businesses that want visitors to understand their offer and take action.',
    problemsAndGoals: [
      {
        title: 'Outdated or unclear presentation',
        detail: 'Restructure pages so prospective clients immediately see what you offer and how to contact or book with you.',
      },
      {
        title: 'Poor mobile readability',
        detail: 'Design responsive layouts tested across mobile, tablet, and desktop widths without cramped text or broken navigation.',
      },
      {
        title: 'Difficulty updating content',
        detail: 'Provide clean content management options and agreed training so you can manage routine updates independently.',
      },
    ],
    detailedDescription:
      'Whether launching a new business presence or redesigning an existing website, we review your goals, content, and customer journey before designing and building a fast, maintainable website.',
    whatsIncluded: [
      'Discovery review of your goals, audience, and existing website (for redesigns)',
      'Structured page hierarchy and user-focused visual design',
      'Responsive front-end and clean, scalable code',
      'Clear enquiry or next-step pathways across key pages',
      'Optional multilingual support (DE / FR / EN) where scoped',
    ],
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
      'Draft service page structure awaiting dedicated copywriting and visual design pass.',
      'No fixed packages, guarantees, or delivery timelines published without owner approval.',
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
    formOptionLabel: 'Online Booking',
    tier: 'primary',
    heroSubtitle:
      'Make it straightforward for clients and patients to choose the right service, check availability, and book online from any device.',
    problemsAndGoals: [
      {
        title: 'Back-and-forth scheduling messages',
        detail: 'Reduce manual phone and email coordination by giving visitors a clear, self-service booking path.',
      },
      {
        title: 'Disconnected booking experience',
        detail: 'Align service descriptions directly with booking actions so customers do not get lost before confirming.',
      },
      {
        title: 'Compatibility with existing tools',
        detail: 'Review how your current website and calendar tools operate before recommending an integration.',
      },
    ],
    detailedDescription:
      'We design clear service pages paired with practical online booking flows for practices, studios, salons, and local service providers—integrating compatible booking tools cleanly into your website.',
    whatsIncluded: [
      'Review of your current appointment types and scheduling workflow',
      'Clear service presentation linked directly to booking actions',
      'Mobile-friendly booking integration compatible with your website',
      'Confirmation flow review and practical setup guidance',
    ],
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: ['tcm-praxis-weissenberger-lu'],
    faqs: [
      {
        question: 'Can you add booking to my current site?',
        answer:
          'Yes, where the current website and booking system are compatible. I’ll review your site and the way you take bookings before recommending an integration.',
      },
      {
        question: 'What happens after I contact you?',
        answer:
          'We review your enquiry, discuss your goals and recommend the next steps before you make a commitment.',
      },
    ],
    draftNotes: [
      'Draft service page structure awaiting dedicated copywriting and real booking-flow screenshots.',
      'No third-party booking tool fees or fixed turnaround times implied.',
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
    formOptionLabel: 'E-commerce',
    tier: 'primary',
    heroSubtitle:
      'Custom online stores built around clear product discovery, straightforward checkout, and practical store management.',
    problemsAndGoals: [
      {
        title: 'Confusing product navigation',
        detail: 'Organise categories and product details so shoppers can find what they need without friction.',
      },
      {
        title: 'Checkout drop-off on mobile',
        detail: 'Create a clear, distraction-free path from product selection through cart and payment.',
      },
      {
        title: 'Phased growth plans',
        detail: 'Plan a website redesign with future e-commerce in mind if you prefer to add a shop in a later stage.',
      },
    ],
    detailedDescription:
      'We build custom online stores tailored to your catalogue, payment methods, and operational workflow—or prepare your website architecture so an online shop can be added cleanly when you are ready.',
    whatsIncluded: [
      'Store structure and product category planning',
      'Clean product pages designed for desktop and mobile shopping',
      'Integration with supported payment and shipping configurations',
      'Order management workflow review and handover guidance',
    ],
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
      'Draft service page structure awaiting dedicated copywriting and confirmed e-commerce portfolio examples.',
      'No unverified shop claims attached to existing portfolio screenshots.',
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
    formOptionLabel: 'AI Automation',
    tier: 'secondary',
    heroSubtitle:
      'Connect your website, enquiry forms, booking tools, and business software to reduce repetitive manual admin safely.',
    problemsAndGoals: [
      {
        title: 'Manual copy-pasting between tools',
        detail: 'Route enquiry details, notifications, and records cleanly between your website and existing business software.',
      },
      {
        title: 'Uncertain automation fit',
        detail: 'Evaluate existing booking, payment, CRM, and email tools first so only practical, reliable workflows are proposed.',
      },
      {
        title: 'Time lost on repetitive admin',
        detail: 'Free up time spent on routine administrative steps without overcomplicating your daily operations.',
      },
    ],
    detailedDescription:
      'We review your current website, forms, and business tools to identify repeat tasks that can be safely connected and automated—proposing practical integrations matched to your actual workflow.',
    whatsIncluded: [
      'Technical audit of your current forms, booking, CRM, and business tools',
      'Proposal of safe, practical workflow connections and AI-assisted steps',
      'Implementation and verification of agreed automations',
      'Clear documentation of how connected workflows behave',
    ],
    relatedServices: ['web-design', 'online-booking', 'e-commerce'],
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
      'Draft service page structure awaiting dedicated copywriting, approved automation examples, and visual design pass.',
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
    formOptionLabel: 'Website Maintenance',
    tier: 'secondary',
    heroSubtitle:
      'Ongoing updates, backups, technical checks, and reliable support so your website stays secure and dependable after launch.',
    problemsAndGoals: [
      {
        title: 'Neglected software and plugin updates',
        detail: 'Keep your website core, themes, and extensions maintained systematically rather than waiting for issues.',
      },
      {
        title: 'Uncertainty when something breaks',
        detail: 'Have a direct point of contact who understands your site and can investigate fixes cleanly.',
      },
      {
        title: 'Taking over an existing website',
        detail: 'Start with a technical review of platform, access, and backups even if your site was built elsewhere.',
      },
    ],
    detailedDescription:
      'We provide ongoing technical maintenance, backups, hosting coordination, updates, and support—both for websites built by Agence 25 and existing websites reviewed for handover.',
    whatsIncluded: [
      'Initial technical review of platform, hosting, access, and backup setup',
      'Routine software updates and compatibility checks',
      'Regular backup oversight and technical troubleshooting',
      'Direct ongoing support aligned with agreed terms',
    ],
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
      'Draft service page structure awaiting dedicated copywriting and final support-package approval.',
      'Monthly support terms and response-time SLAs intentionally omitted until confirmed by owner.',
    ],
  },
];

// Home section card order matches 03-services.png: 01 Web Design, 02 E-commerce, 03 Online Booking, 04 AI Automation (+ 05 Maintenance row)
export const HOME_SERVICES_ORDER: ServiceId[] = [
  'web-design',
  'e-commerce',
  'online-booking',
  'ai-automation',
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServiceById(id: ServiceId): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}
