export type ServiceId =
  | 'web-design'
  | 'e-commerce'
  | 'online-booking'
  | 'ai-automation'
  | 'maintenance';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  homeTitle: string;
  homeDescription: string;
  overviewTitle: string;
  overviewDescription: string;
  overviewCta: string;
  proposedRoute: string;
  tier: 'primary' | 'secondary';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design',
    number: '01',
    homeTitle: 'Web Design',
    homeDescription:
      'High-performance websites that showcase your business and convert visitors.',
    overviewTitle: 'Website design & redesign',
    overviewDescription:
      'Help customers understand what you offer and take the next step, from a first visit to an enquiry.',
    overviewCta: 'Explore web design',
    proposedRoute: '/services/web-design/',
    tier: 'primary',
  },
  {
    id: 'online-booking',
    number: '03',
    homeTitle: 'Online Booking',
    homeDescription:
      'Simple and efficient booking solutions that save time and streamline your business.',
    overviewTitle: 'Online booking',
    overviewDescription:
      'Let customers choose a service and book an available time from their phone.',
    overviewCta: 'Explore online booking',
    proposedRoute: '/services/online-booking/',
    tier: 'primary',
  },
  {
    id: 'e-commerce',
    number: '02',
    homeTitle: 'E-commerce',
    homeDescription:
      'Custom online stores that deliver a seamless experience and drive sales.',
    overviewTitle: 'E-commerce',
    overviewDescription:
      'Give shoppers a clear path from finding the right product to paying for their order.',
    overviewCta: 'Explore online shops',
    proposedRoute: '/services/e-commerce/',
    tier: 'primary',
  },
  {
    id: 'ai-automation',
    number: '04',
    homeTitle: 'AI Automation',
    homeDescription:
      'Smart workflows that automate tasks, improve efficiency and free up your time.',
    overviewTitle: 'AI & automation',
    overviewDescription:
      'Cut repeat admin work by connecting your website, forms, and business tools.',
    overviewCta: 'Explore automation',
    proposedRoute: '/services/ai-automation/',
    tier: 'secondary',
  },
  {
    id: 'maintenance',
    number: '05',
    homeTitle: 'Website Maintenance',
    homeDescription:
      'Keep your website secure, updated and reliable with ongoing technical support.',
    overviewTitle: 'Website care & maintenance',
    overviewDescription:
      'Get help with updates, backups, fixes, and ongoing support after launch.',
    overviewCta: 'Explore website care',
    proposedRoute: '/services/website-care/',
    tier: 'secondary',
  },
];

// Home section card order matches 03-services.png: 01 Web Design, 02 E-commerce, 03 Online Booking, 04 AI Automation (+ 05 Maintenance row)
export const HOME_SERVICES_ORDER: ServiceId[] = [
  'web-design',
  'e-commerce',
  'online-booking',
  'ai-automation',
];
