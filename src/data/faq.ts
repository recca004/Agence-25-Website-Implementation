export interface PriceGuideRow {
  type: string;
  range: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  icon: 'layers' | 'clock' | 'headset' | 'refresh' | 'building' | 'sparkles' | 'settings' | 'send' | 'calendar' | 'laptop';
  priceGuide?: PriceGuideRow[];
  note?: string;
}

export const GUIDE_PRICES: PriceGuideRow[] = [
  { type: 'Small website', range: 'CHF 1,000–3,000' },
  { type: 'Business website / online booking', range: 'CHF 500–7,000' },
  { type: 'Advanced e-commerce / custom / AI', range: 'CHF 1,500–12,000' },
  { type: 'Large project / integrations', range: 'CHF 5,000–20,000' },
  { type: 'Ongoing monthly care', range: 'CHF 150–650 / month' },
];

export const HOME_FAQ: FaqItem[] = [
  {
    id: 'cost',
    question: 'How much does a website cost?',
    icon: 'layers',
    answer:
      'As a guide, smaller websites range from CHF 1,000–3,000. Business websites and booking systems range from CHF 500–7,000. Advanced e-commerce, custom development and AI projects range from CHF 1,500–12,000. Larger projects and complex integrations range from CHF 5,000–20,000. Smaller budgets may cover a focused setup, an integration or improvements to an existing website rather than a complete new build. We provide a project quote based on your needs and the agreed scope.',
    priceGuide: GUIDE_PRICES,
    note: 'Guide ranges only, not a binding quote. VAT, hosting, paid plugins and third-party fees are clarified in your project scope.',
  },
  {
    id: 'timeline',
    question: 'How long does a project take?',
    icon: 'clock',
    answer:
      'A smaller website may take 2–4 weeks, a business website 4–8 weeks, and a complex project 8–12 weeks or more. We agree on the schedule before development begins. Timing can change with project scope, content availability, feedback and integrations.',
  },
  {
    id: 'support',
    question: 'Do you provide support after launch?',
    icon: 'headset',
    answer:
      'Yes. We offer ongoing maintenance, hosting, updates and technical support. Monthly service packages can range from CHF 150–650, based on the level of support. We discuss the right support plan before launch.',
  },
  {
    id: 'redesign',
    question: 'Can you redesign my existing website?',
    icon: 'refresh',
    answer:
      'Yes. We review your current website, content and business goals before planning the redesign. We discuss which parts should be kept, improved or replaced.',
  },
  {
    id: 'business-size',
    question: 'Do you work with small businesses or only larger clients?',
    icon: 'building',
    answer:
      'We work with small and medium-sized businesses and can also take on larger projects where the scope and requirements are a good fit.',
  },
  {
    id: 'ai-automation',
    question: 'Can you help with AI automation and integrations?',
    icon: 'sparkles',
    answer:
      'Yes. We can review your existing booking, payment, CRM and business tools, then propose suitable integrations and automation for the tasks you want to improve.',
  },
  {
    id: 'self-manage',
    question: 'Will I be able to manage my website myself?',
    icon: 'settings',
    answer:
      'Yes. We can provide a content management system and training so you can manage your website independently. The level of training and access will be agreed as part of your project.',
  },
  {
    id: 'next-steps',
    question: 'What happens after I contact you?',
    icon: 'send',
    answer:
      'We review your enquiry, discuss your goals and recommend the next steps before you make a commitment.',
  },
];

export const SERVICES_HELP_FAQ: FaqItem[] = [
  {
    id: 'add-booking',
    question: 'Can you add booking to my current site?',
    icon: 'calendar',
    answer:
      'Yes, where the current website and booking system are compatible. I’ll review your site and the way you take bookings before recommending an integration.',
  },
  {
    id: 'redesign-then-shop',
    question: 'Can I start with a redesign and add a shop later?',
    icon: 'layers',
    answer:
      'Yes. We can plan the redesign with future e-commerce in mind and add the shop when you’re ready. I’ll discuss the platform and what needs to be prepared first.',
  },
  {
    id: 'maintain-existing',
    question: 'Can you maintain a site someone else built?',
    icon: 'laptop',
    answer:
      'Yes, subject to an initial technical review. I’ll check the platform, access, updates and backups before agreeing on the support needed.',
  },
  {
    id: 'automate-tasks',
    question: 'Can you automate tasks for my business?',
    icon: 'sparkles',
    answer:
      'Yes. I can review your website, forms and business tools and propose ways to reduce repeat admin tasks, based on what can be connected safely.',
  },
];

import { Locale } from '../i18n/locale';
import { GUIDE_PRICES_FR, HOME_FAQ_FR, SERVICES_HELP_FAQ_FR, GUIDE_PRICES_DE, HOME_FAQ_DE, SERVICES_HELP_FAQ_DE } from '../i18n/data/faq-i18n';

export function getGuidePrices(locale: Locale): PriceGuideRow[] {
  if (locale === 'fr') return GUIDE_PRICES_FR;
  if (locale === 'de') return GUIDE_PRICES_DE;
  return GUIDE_PRICES;
}

export function getHomeFaq(locale: Locale): FaqItem[] {
  if (locale === 'fr') return HOME_FAQ_FR;
  if (locale === 'de') return HOME_FAQ_DE;
  return HOME_FAQ;
}

export function getServicesHelpFaq(locale: Locale): FaqItem[] {
  if (locale === 'fr') return SERVICES_HELP_FAQ_FR;
  if (locale === 'de') return SERVICES_HELP_FAQ_DE;
  return SERVICES_HELP_FAQ;
}
