export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const HOME_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Research',
    description:
      'We listen to your needs, understand your goals and define the right plan.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We turn your goals into a clear, modern and user-focused design.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'We bring the design to life with clean, scalable and high-performance code.',
  },
  {
    step: '04',
    title: 'Launch',
    description:
      'We test, fine-tune and launch your solution with confidence.',
  },
  {
    step: '05',
    title: 'Grow',
    description:
      'We keep your solution running smoothly and help it evolve over time.',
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
