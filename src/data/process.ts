export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  clientInput?: string;
}

export interface DetailedProcessStage {
  step: string;
  title: string;
  summary: string;
  clientExpectations: string[];
  reviewAndApproval: string;
}

export const HOME_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Research',
    description:
      'We start with a first conversation to understand your goals, review existing tools, and define the right plan.',
    clientInput: 'Share your goals and approve the scope and schedule.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We turn your goals into a clear, modern and user-focused design.',
    clientInput: 'Review the concept and give feedback before build starts.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'We bring the design to life with clean, scalable and high-performance code.',
    clientInput: 'Test the working preview and verify content and links.',
  },
  {
    step: '04',
    title: 'Launch',
    description:
      'We test, fine-tune and launch your solution with confidence.',
    clientInput: 'Final review and sign-off prior to going live.',
  },
  {
    step: '05',
    title: 'Grow',
    description:
      'We keep your solution running smoothly and help it evolve over time.',
    clientInput: 'Request updates and agree on next steps under your support plan.',
  },
];

export const ABOUT_COLLABORATION_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Let’s talk',
    description:
      'We start with a conversation about your goals, ideas and needs. I answer your questions and help clarify the best way forward.',
  },
  {
    step: '02',
    title: 'Review the concept',
    description:
      'I create a clear concept for your project, including design, structure and approach. You review it before I start the build.',
  },
  {
    step: '03',
    title: 'Give feedback',
    description:
      'Share feedback by comments, a call or a shared list. I make agreed adjustments before moving forward.',
  },
  {
    step: '04',
    title: 'Build & launch',
    description:
      'I bring the approved concept to life, test it, and launch the project with you.',
  },
  {
    step: '05',
    title: 'Ongoing support',
    description:
      'After launch, I’m available for questions, updates and next steps under the agreed support terms.',
  },
];

export const DETAILED_PROCESS_STAGES: DetailedProcessStage[] = [
  {
    step: '01',
    title: 'Research and strategy',
    summary:
      'We start with project intake and research to understand your business, audience, existing tools, and project goals before defining the plan.',
    clientExpectations: [
      'Initial conversation about your goals, requirements, and what customers need to do on your site',
      'Review of any existing website, content, booking, payment, or CRM tools',
      'Clear project plan, scope, and agreed schedule before design or build starts',
    ],
    reviewAndApproval: 'Approval point: You review and approve the proposed scope, structure, and schedule.',
  },
  {
    step: '02',
    title: 'Design and experience',
    summary:
      'We translate your goals and content into a clear, modern, user-focused design concept so you can see the layout and user journey early.',
    clientExpectations: [
      'Structured page hierarchy and user-focused visual concept tailored to your business',
      'Clear presentation of your services, treatments, or products with direct next-step actions',
      'Opportunity to give feedback via comments, a call, or a shared list',
    ],
    reviewAndApproval: 'Review & approval point: You review the design concept and approve agreed adjustments before development begins.',
  },
  {
    step: '03',
    title: 'Development',
    summary:
      'We bring the approved concept to life with clean, scalable, responsive code and integrate the agreed booking, e-commerce, CMS, or automation features.',
    clientExpectations: [
      'Responsive build tested across mobile, tablet, and desktop screen sizes',
      'Integration of agreed features such as content management, online booking, shop flows, or safe workflow connections',
      'Progress visibility so you always know what happens next',
    ],
    reviewAndApproval: 'Review point: You test the working preview and verify content, links, and interactive flows.',
  },
  {
    step: '04',
    title: 'Testing and launch',
    summary:
      'We run quality assurance checks across devices, forms, and accessibility states, refine any final details, and launch your solution with confidence.',
    clientExpectations: [
      'Quality assurance across responsive layouts, keyboard navigation, and form validation',
      'Optional CMS training and handover agreed as part of your project scope',
      'Coordinated launch once final checks are complete',
    ],
    reviewAndApproval: 'Approval point: Final sign-off prior to going live.',
  },
  {
    step: '05',
    title: 'Support and growth',
    summary:
      'After launch, we stay available for updates, backups, technical support, and future improvements as your business evolves.',
    clientExpectations: [
      'Ongoing maintenance, hosting coordination, updates, and technical support where agreed',
      'Measurement and review of next steps when expanding features (such as adding e-commerce or automation later)',
      'Direct communication with Mario under the agreed support terms',
    ],
    reviewAndApproval: 'Ongoing review: Support plan and future enhancements agreed based on your evolving needs.',
  },
];

import { Locale } from '../i18n/locale';
import {
  HOME_PROCESS_STEPS_FR,
  ABOUT_COLLABORATION_STEPS_FR,
  DETAILED_PROCESS_STAGES_FR,
  HOME_PROCESS_STEPS_DE,
  ABOUT_COLLABORATION_STEPS_DE,
  DETAILED_PROCESS_STAGES_DE,
} from '../i18n/data/process-i18n';

export function getHomeProcessSteps(locale: Locale): ProcessStep[] {
  if (locale === 'fr') return HOME_PROCESS_STEPS_FR;
  if (locale === 'de') return HOME_PROCESS_STEPS_DE;
  return HOME_PROCESS_STEPS;
}

export function getAboutCollaborationSteps(locale: Locale): ProcessStep[] {
  if (locale === 'fr') return ABOUT_COLLABORATION_STEPS_FR;
  if (locale === 'de') return ABOUT_COLLABORATION_STEPS_DE;
  return ABOUT_COLLABORATION_STEPS;
}

export function getDetailedProcessStages(locale: Locale): DetailedProcessStage[] {
  if (locale === 'fr') return DETAILED_PROCESS_STAGES_FR;
  if (locale === 'de') return DETAILED_PROCESS_STAGES_DE;
  return DETAILED_PROCESS_STAGES;
}
