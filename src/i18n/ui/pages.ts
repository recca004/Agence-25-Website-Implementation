/**
 * UI catalog — page-level copy for work, case studies, process, services,
 * service details, about, contact, project enquiry and the error page.
 * English master; French and Swiss Standard German pending owner review.
 */

const en = {
  shared: {
    startProject: 'Start a project',
    viewAllProjects: 'View all projects',
    seeOurProcess: 'See our process',
    getStarted: 'GET STARTED',
    talkTitleA: 'Talk about ',
    talkTitleB: 'your project.',
    enquiryPanelTitle: 'Start with the project enquiry.',
    enquiryPanelBody:
      'The dedicated project enquiry covers goals, scope, budget and timing — the details that help us prepare a useful answer before the first conversation.',
    generalMessage: 'Or send a general message',
    locationBadge: 'Zürich, Switzerland',
    languagesBadge: 'German · French · English',
  },
  work: {
    eyebrow: 'SELECTED WORK',
    titleA: 'Different businesses.',
    titleB: 'Real digital impact.',
    intro:
      'From business websites to online booking and personal platforms. Explore our selected projects and see how structure, clarity, and practical design support each business.',
    gridAria: 'Selected projects',
    readCaseStudy: 'Read case study',
    viewProjectOverview: 'View project overview',
    delivered: 'Delivered: ',
    ctaEyebrow: 'DISCUSS A SIMILAR PROJECT',
    ctaTitle: 'Planning a similar website or booking setup?',
    ctaBody:
      'Tell us about your business, your goals, and what you need. We’ll get back to you with a clear next step.',
  },
  projectDetail: {
    backToProjects: 'Back to all projects',
    clientLabel: 'Client',
    industryLabel: 'Industry',
    locationLabel: 'Location',
    goalEyebrow: 'SUPPORTED PROJECT GOAL',
    goalTitle: 'Project goal',
    solutionEyebrow: 'CONFIRMED SCOPE & OBSERVABLE FEATURES',
    solutionTitle: 'Solution provided',
    scopeEyebrow: 'PROJECT SCOPE & MARIO’S ROLE',
    scopeTitle: 'Scope & deliverables',
    decisionEyebrow: 'DESIGN & IMPLEMENTATION',
    decisionTitle: 'Design and implementation',
    intendedBenefit: 'Intended benefit: ',
    capabilitiesEyebrow: 'ON THE FINISHED SITE',
    capabilitiesTitle: 'What visitors can do',
    fallbackEyebrow: 'CASE STUDY',
    servicesProvided: 'SERVICES PROVIDED',
    similarTitle: 'Interested in a similar project?',
    similarBody: 'Tell us about your goals and we’ll discuss the right structure and next step.',
    relatedTitle: 'Explore other projects',
    evidenceFraming: {
      retrospective:
        'Retrospective analysis — written after the project, not an original artifact.',
      intendedBenefit: 'Intended benefit — a goal, not a measured result.',
    },
    stageLabels: {
      problem: 'ORIGINAL PROBLEM',
      evidence: 'AVAILABLE EVIDENCE',
      hypothesis: 'DESIGN HYPOTHESIS',
      exploration: 'EXPLORED APPROACHES',
      decision: 'DESIGN DECISION',
      testing: 'TESTING & VALIDATION',
      outcome: 'OUTCOME MEASUREMENT',
    } as Record<string, string>,
  },
  process: {
    eyebrow: '04 / PROCESS',
    titleA: 'A clear process',
    titleB: 'from idea to impact.',
    intro:
      'A structured and collaborative approach that turns your goals into a high-performing digital solution—with clear review points, direct feedback, and agreed support after launch.',
    stagesAria: 'Five project stages',
    stageLabel: 'Stage ',
    whatToExpect: 'What to expect',
    togetherEyebrow: 'Working together',
    togetherTitle: 'My goal is to keep you informed about what happens next.',
    togetherBody:
      'From initial intake and concept review to launch sign-off and ongoing support, feedback is built into every stage before development or changes move forward.',
    collaborationCta: 'How collaboration works',
    readyTitle: 'Ready to start Stage 01?',
    readyBody: 'Share a few details about your goals and what you’d like to build or improve.',
  },
  servicesPage: {
    eyebrow: 'SERVICES',
    titleLead: 'Web design, online booking and e‑commerce for ',
    titleAccent: 'Swiss businesses.',
    intro:
      'Websites that help customers find you, book or buy, with automation to save time and ongoing care to keep things running.',
    outcomes: ['Reach customers', 'Reduce admin tasks', 'Ongoing support'],
    exploreCta: 'Explore our services',
    seeWork: 'See our work',
    chooseEyebrow: 'OUR SERVICES',
    chooseTitleA: 'Choose a service for ',
    chooseTitleB: 'your business.',
    chooseIntro:
      'Five services to help you attract customers, grow your business and work more efficiently online.',
    connectedEyebrow: 'CONNECTED SERVICES',
    connectedTitleA: 'One website. ',
    connectedTitleB: 'Several connected services.',
    connectedIntro:
      'A bilingual website and an online booking system can work together to help patients find treatment information and take the next step.',
    connectedCaption: 'Website design & redesign / Online booking',
    viewFullProject: 'View the full project',
    budgetEyebrow: 'GUIDE PRICES',
    budgetTitleA: 'A clear guide to ',
    budgetTitleB: 'your project budget.',
    budgetIntro:
      'One-off project build ranges and ongoing monthly website care are separated clearly below. Smaller budgets may cover a focused setup, an integration or improvements to an existing website rather than a complete new build. We provide a project quote based on your needs and agreed scope.',
    oneOffTitle: 'One-off project guide',
    priceLinks: [
      'Website design & redesign',
      'Online booking',
      'E-commerce & AI automation',
      'AI & automation',
    ],
    monthlyEyebrow: 'Ongoing monthly care',
    monthlyBody:
      'Ongoing maintenance, hosting, updates and technical support, based on the level of support agreed before launch.',
    exploreCare: 'Explore website care',
    priceDisclaimer:
      'Guide ranges only, not a binding quote. VAT, hosting, paid plugins and third-party fees are clarified in your project scope.',
    helpEyebrow: 'HELP CHOOSING',
    helpTitleA: 'Not sure which service ',
    helpTitleB: 'you need?',
    helpIntro:
      'Here are answers to common questions about how our services work, what’s possible and how to get started.',
    questionTitle: 'Still have a question?',
    questionBody: 'Tell me what you’re trying to do and I’ll recommend an approach.',
    askQuestion: 'Ask a question',
    contactEyebrow: 'GET STARTED',
    contactIntro:
      'You don’t need to know which service is right for you before getting in touch. Tell me what you have in mind.',
    contactPoints: [
      'Direct communication with Mario',
      'Flexible project scope',
      'No obligation',
    ],
  },
  serviceDetail: {
    backToServices: 'Back to all services',
    overviewSuffix: 'SERVICE OVERVIEW',
    problemsEyebrow: 'PROBLEMS WE SOLVE',
    examplesEyebrow: 'RELEVANT EXAMPLES',
    examplesTitle: 'Documented project examples',
    includedEyebrow: 'WHAT’S INCLUDED',
    includedNote: 'Exact deliverables are agreed in your project scope before work starts.',
    stepsEyebrow: 'PROJECT STEPS',
    stepsTitle: 'Five stages from first conversation to support',
    fullProcess: 'Full process overview',
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Common questions',
    relatedEyebrow: 'RELATED SERVICES',
    relatedTitle: 'Services that pair well',
    ctaEyebrow: 'GET STARTED',
    ctaTitleLead: 'Ready to discuss ',
    ctaBody:
      'Share what you have in mind. We’ll review your project and recommend the next step with no obligation.',
  },
  about: {
    heroEyebrow: '01 / ABOUT AGENCE 25',
    heroTitleLead: 'Meet Mario, founder of ',
    heroTitleAccent: 'Agence 25.',
    heroCta: 'Tell Mario about your project',
    heroBodyA:
      'Hi, I’m Mario, the founder of Agence 25, based in Zürich. I help businesses create websites, online stores, booking systems, and AI automation, with a personal, hands-on approach.',
    heroBodyB: 'I founded Agence 25 in 2024. You can speak with me in German, French, or English.',
    locationLabel: 'Location',
    foundedLabel: 'Founded',
    languagesLabel: 'Languages',
    storyEyebrow: '02 / MY STORY',
    storyTitleA: 'Why I started',
    storyTitleB: 'Agence 25.',
    storyBodyA:
      'Many business owners end up coordinating separate freelancers or waiting through slow agency handoffs just to get a dependable website online. I launched Agence 25 in 2024 so you can work directly with the person planning, designing, and building your solution.',
    storyBodyB:
      'My focus is bringing clear visual design, clean engineering, and practical business priorities together—creating websites and workflows that work reliably and deliver real day-to-day value.',
    drivesTitle: 'What drives me?',
    drivesBody:
      'Working directly with business owners, understanding their goals, and turning them into clear, practical digital solutions.',
    whoEyebrow: '03 / WHO I WORK WITH',
    whoTitleA: 'I work with businesses',
    whoTitleB: 'that want a stronger online presence.',
    whoIntro:
      'Different businesses, similar priorities: be easy to find, earn visitor trust, and make the next step simple for customers.',
    audiences: [
      {
        title: 'Practices & wellness',
        description:
          'Help patients find the right treatment, read clear practice information, and book appointments online.',
      },
      {
        title: 'Shops & e-commerce',
        description:
          'Make it straightforward for customers to browse products, place orders, and pay securely.',
      },
      {
        title: 'Local businesses & services',
        description:
          'Present your services clearly, build confidence early, and make requesting a quote or contacting you simple.',
      },
    ],
    storeCardLabel: 'Custom online stores',
    storeCardText: 'Structured product discovery, clear pricing, and seamless checkout.',
    industriesLabel: 'Industries',
    industries: [
      'Beauty & personal care',
      'Health & wellness',
      'E-commerce & retail',
      'Local businesses',
    ],
    collabEyebrow: '04 / WHAT IT’S LIKE TO WORK WITH ME',
    collabTitleA: 'Working together,',
    collabTitleB: 'from idea to launch.',
    collabIntro:
      'I work closely with you from initial planning through launch and ongoing support, keeping you informed at every milestone.',
    processLink: 'See the detailed five-stage process',
    marioHandlesEyebrow: 'WHAT MARIO HANDLES',
    marioHandlesTitle: 'Strategy, design, and build',
    marioHandles: [
      'Project structure, layout concept, and visual design',
      'Responsive front-end development and clean code',
      'Agreed booking, e-commerce, or workflow integrations',
      'Testing, launch preparation, and agreed post-launch care',
    ],
    youProvideEyebrow: 'WHAT YOU PROVIDE',
    youProvideTitle: 'Business context and materials',
    youProvide: [
      'Your goals, services, pricing, and practical priorities',
      'Existing website, tool, or hosting access where relevant',
      'Text, imagery, and real business information to feature',
      'Decisions and feedback at each agreed milestone',
    ],
    youReviewEyebrow: 'WHEN YOU REVIEW',
    youReviewTitle: 'Clear checkpoints before each step',
    youReview: [
      'Scope and schedule agreed before design starts',
      'Design concept reviewed before development begins',
      'Feedback via comments, call, or shared list incorporated',
      'Working preview checked and signed off prior to launch',
    ],
    contactSuffix: 'TALK ABOUT YOUR PROJECT',
    contactIntro:
      'Share what you’d like to improve, and we can talk about how I can help your business move forward.',
    contactMeta: 'Zürich · DE / FR / EN',
  },
  contact: {
    eyebrow: 'GET IN TOUCH',
    titleA: 'Let’s get',
    titleB: 'in touch.',
    intro:
      'Have a question, need support with an existing website, or want to discuss working together? Share a short message and tell us how we can help.',
    projectTitle: 'Planning a new project?',
    projectBody:
      'For a new website, online shop, booking system or AI automation, the dedicated project enquiry covers the details that help us prepare a useful answer.',
  },
  startProject: {
    eyebrow: 'START A PROJECT',
    titleA: 'Talk about',
    titleB: 'your project.',
    intro:
      'Hi, I’m Mario, founder of Agence 25. Share what you’d like to build or improve, and we’ll review your project and get back to you about the next step.',
    howTitle: 'How the enquiry conversation works',
    steps: [
      {
        title: '1. You prepare your enquiry',
        detail:
          'Share a few details about your project, goals, and what you need. In this preview, the form checks them locally.',
      },
      {
        title: '2. We discuss your goals',
        detail: 'A short call or message to understand your needs before any commitment.',
      },
      {
        title: '3. You get a clear proposal',
        detail: 'A project plan, estimated timeline, and clear pricing where a proposal is appropriate.',
      },
    ],
  },
  notFound: {
    eyebrow: '404 / PAGE NOT FOUND',
    title: 'This page could not be found.',
    bodyLead: 'No page exists at ',
    bodyTrail: 'Use the navigation below to return to the homepage or explore another section.',
    backHome: 'Back to homepage',
    availablePages: 'Available pages',
  },
};

export type PagesCatalog = typeof en;

const fr: PagesCatalog = {
  shared: {
    startProject: 'Démarrer un projet',
    viewAllProjects: 'Voir tous les projets',
    seeOurProcess: 'Voir notre processus',
    getStarted: 'POUR COMMENCER',
    talkTitleA: 'Parlons de ',
    talkTitleB: 'votre projet.',
    enquiryPanelTitle: 'Commencez par la demande de projet.',
    enquiryPanelBody:
      'La demande de projet dédiée couvre objectifs, périmètre, budget et calendrier — les détails qui nous aident à préparer une réponse utile avant la première conversation.',
    generalMessage: 'Ou envoyez un message général',
    locationBadge: 'Zurich, Suisse',
    languagesBadge: 'Allemand · Français · Anglais',
  },
  work: {
    eyebrow: 'RÉALISATIONS',
    titleA: 'Des entreprises différentes.',
    titleB: 'Un impact digital réel.',
    intro:
      'Des sites d’entreprise à la réservation en ligne et aux plateformes personnelles. Découvrez nos projets et voyez comment structure, clarté et design pratique soutiennent chaque activité.',
    gridAria: 'Projets sélectionnés',
    readCaseStudy: 'Lire l’étude de cas',
    viewProjectOverview: 'Voir l’aperçu du projet',
    delivered: 'Réalisé : ',
    ctaEyebrow: 'DISCUTER D’UN PROJET SIMILAIRE',
    ctaTitle: 'Vous planifiez un site web ou une réservation similaire ?',
    ctaBody:
      'Parlez-nous de votre entreprise, de vos objectifs et de vos besoins. Nous vous répondrons avec une prochaine étape claire.',
  },
  projectDetail: {
    backToProjects: 'Retour à tous les projets',
    clientLabel: 'Client',
    industryLabel: 'Secteur',
    locationLabel: 'Lieu',
    goalEyebrow: 'OBJECTIF DE PROJET DOCUMENTÉ',
    goalTitle: 'Objectif du projet',
    solutionEyebrow: 'PÉRIMÈTRE CONFIRMÉ ET FONCTIONS OBSERVABLES',
    solutionTitle: 'Solution fournie',
    scopeEyebrow: 'PÉRIMÈTRE DU PROJET ET RÔLE DE MARIO',
    scopeTitle: 'Périmètre et livrables',
    decisionEyebrow: 'DESIGN ET RÉALISATION',
    decisionTitle: 'Design et réalisation',
    intendedBenefit: 'Bénéfice visé : ',
    capabilitiesEyebrow: 'SUR LE SITE FINI',
    capabilitiesTitle: 'Ce que les visiteurs peuvent faire',
    fallbackEyebrow: 'ÉTUDE DE CAS',
    servicesProvided: 'SERVICES FOURNIS',
    similarTitle: 'Un projet similaire vous intéresse ?',
    similarBody: 'Parlez-nous de vos objectifs et nous discuterons de la bonne structure et de la prochaine étape.',
    relatedTitle: 'Découvrir d’autres projets',
    evidenceFraming: {
      retrospective:
        'Analyse rétrospective — rédigée après le projet, pas un artefact d’origine.',
      intendedBenefit: 'Bénéfice visé — un objectif, pas un résultat mesuré.',
    },
    stageLabels: {
      problem: 'PROBLÈME INITIAL',
      evidence: 'PREUVES DISPONIBLES',
      hypothesis: 'HYPOTHÈSE DE DESIGN',
      exploration: 'APPROCHES EXPLORÉES',
      decision: 'DÉCISION DE DESIGN',
      testing: 'TESTS ET VALIDATION',
      outcome: 'MESURE DES RÉSULTATS',
    } as Record<string, string>,
  },
  process: {
    eyebrow: '04 / PROCESSUS',
    titleA: 'Un processus clair',
    titleB: 'de l’idée à l’impact.',
    intro:
      'Une approche structurée et collaborative qui transforme vos objectifs en une solution digitale performante — avec des points de validation clairs, des retours directs et un support convenu après le lancement.',
    stagesAria: 'Cinq étapes de projet',
    stageLabel: 'Étape ',
    whatToExpect: 'À quoi s’attendre',
    togetherEyebrow: 'Travailler ensemble',
    togetherTitle: 'Mon objectif est de vous tenir informé de la suite.',
    togetherBody:
      'De la première prise de contact à la validation du lancement et au support continu, les retours sont intégrés à chaque étape avant que le développement ou les modifications n’avancent.',
    collaborationCta: 'Comment fonctionne la collaboration',
    readyTitle: 'Prêt à commencer l’étape 01 ?',
    readyBody: 'Partagez quelques détails sur vos objectifs et ce que vous souhaitez construire ou améliorer.',
  },
  servicesPage: {
    eyebrow: 'SERVICES',
    titleLead: 'Conception web, réservation en ligne et e‑commerce pour les ',
    titleAccent: 'entreprises suisses.',
    intro:
      'Des sites web qui aident vos clients à vous trouver, réserver ou acheter, avec de l’automatisation pour gagner du temps et un suivi continu pour que tout fonctionne.',
    outcomes: ['Atteindre vos clients', 'Réduire les tâches administratives', 'Support continu'],
    exploreCta: 'Découvrir nos services',
    seeWork: 'Voir nos réalisations',
    chooseEyebrow: 'NOS SERVICES',
    chooseTitleA: 'Choisissez un service pour ',
    chooseTitleB: 'votre entreprise.',
    chooseIntro:
      'Cinq services pour attirer des clients, développer votre activité et travailler plus efficacement en ligne.',
    connectedEyebrow: 'SERVICES CONNECTÉS',
    connectedTitleA: 'Un site web. ',
    connectedTitleB: 'Plusieurs services connectés.',
    connectedIntro:
      'Un site web bilingue et un système de réservation en ligne peuvent fonctionner ensemble pour aider les patients à trouver des informations sur les traitements et à passer à l’étape suivante.',
    connectedCaption: 'Conception et refonte de sites web / Réservation en ligne',
    viewFullProject: 'Voir le projet complet',
    budgetEyebrow: 'PRIX INDICATIFS',
    budgetTitleA: 'Un guide clair pour ',
    budgetTitleB: 'votre budget de projet.',
    budgetIntro:
      'Les fourchettes de création ponctuelle et la maintenance mensuelle continue sont clairement séparées ci-dessous. Les budgets plus modestes peuvent couvrir une configuration ciblée, une intégration ou l’amélioration d’un site existant plutôt qu’une création complète. Nous établissons un devis selon vos besoins et le périmètre convenu.',
    oneOffTitle: 'Guide des projets ponctuels',
    priceLinks: [
      'Conception et refonte de sites web',
      'Réservation en ligne',
      'E-commerce et automatisation IA',
      'IA et automatisation',
    ],
    monthlyEyebrow: 'Maintenance mensuelle continue',
    monthlyBody:
      'Maintenance continue, hébergement, mises à jour et support technique, selon le niveau de support convenu avant le lancement.',
    exploreCare: 'Découvrir la maintenance',
    priceDisclaimer:
      'Fourchettes indicatives uniquement, sans valeur de devis. La TVA, l’hébergement, les extensions payantes et les frais tiers sont clarifiés dans le périmètre de votre projet.',
    helpEyebrow: 'AIDE AU CHOIX',
    helpTitleA: 'Vous ne savez pas quel service ',
    helpTitleB: 'il vous faut ?',
    helpIntro:
      'Voici des réponses aux questions fréquentes sur le fonctionnement de nos services, ce qui est possible et comment commencer.',
    questionTitle: 'Encore une question ?',
    questionBody: 'Dites-moi ce que vous essayez de faire et je vous recommanderai une approche.',
    askQuestion: 'Poser une question',
    contactEyebrow: 'POUR COMMENCER',
    contactIntro:
      'Vous n’avez pas besoin de savoir quel service vous convient avant de prendre contact. Dites-moi ce que vous avez en tête.',
    contactPoints: [
      'Communication directe avec Mario',
      'Périmètre de projet flexible',
      'Sans engagement',
    ],
  },
  serviceDetail: {
    backToServices: 'Retour à tous les services',
    overviewSuffix: 'APERÇU DU SERVICE',
    problemsEyebrow: 'PROBLÈMES QUE NOUS RÉSOLVONS',
    examplesEyebrow: 'EXEMPLES PERTINENTS',
    examplesTitle: 'Exemples de projets documentés',
    includedEyebrow: 'CE QUI EST INCLUS',
    includedNote: 'Les livrables exacts sont convenus dans le périmètre de votre projet avant le début des travaux.',
    stepsEyebrow: 'ÉTAPES DU PROJET',
    stepsTitle: 'Cinq étapes, de la première conversation au support',
    fullProcess: 'Vue d’ensemble du processus',
    faqEyebrow: 'QUESTIONS FRÉQUENTES',
    faqTitle: 'Questions courantes',
    relatedEyebrow: 'SERVICES ASSOCIÉS',
    relatedTitle: 'Services complémentaires',
    ctaEyebrow: 'POUR COMMENCER',
    ctaTitleLead: 'Envie de discuter de ',
    ctaBody:
      'Partagez ce que vous avez en tête. Nous examinerons votre projet et vous recommanderons la prochaine étape, sans engagement.',
  },
  about: {
    heroEyebrow: '01 / À PROPOS D’AGENCE 25',
    heroTitleLead: 'Rencontrez Mario, fondateur d’',
    heroTitleAccent: 'Agence 25.',
    heroCta: 'Parlez de votre projet à Mario',
    heroBodyA:
      'Bonjour, je suis Mario, fondateur d’Agence 25, basé à Zurich. J’aide les entreprises à créer des sites web, des boutiques en ligne, des systèmes de réservation et de l’automatisation IA, avec une approche personnelle et concrète.',
    heroBodyB: 'J’ai fondé Agence 25 en 2024. Vous pouvez me parler en allemand, français ou anglais.',
    locationLabel: 'Lieu',
    foundedLabel: 'Fondation',
    languagesLabel: 'Langues',
    storyEyebrow: '02 / MON HISTOIRE',
    storyTitleA: 'Pourquoi j’ai créé',
    storyTitleB: 'Agence 25.',
    storyBodyA:
      'Beaucoup de chefs d’entreprise finissent par coordonner plusieurs indépendants ou attendre de longues validations d’agence juste pour mettre en ligne un site fiable. J’ai lancé Agence 25 en 2024 pour que vous travailliez directement avec la personne qui planifie, conçoit et développe votre solution.',
    storyBodyB:
      'Mon objectif est de réunir un design visuel clair, une ingénierie propre et des priorités commerciales concrètes — pour créer des sites web et des flux de travail fiables qui apportent une vraie valeur au quotidien.',
    drivesTitle: 'Qu’est-ce qui me motive ?',
    drivesBody:
      'Travailler directement avec les chefs d’entreprise, comprendre leurs objectifs et les transformer en solutions digitales claires et pratiques.',
    whoEyebrow: '03 / AVEC QUI JE TRAVAILLE',
    whoTitleA: 'Je travaille avec des entreprises',
    whoTitleB: 'qui veulent une présence en ligne plus forte.',
    whoIntro:
      'Des entreprises différentes, des priorités similaires : être facile à trouver, inspirer confiance et simplifier la prochaine étape pour les clients.',
    audiences: [
      {
        title: 'Cabinets et bien-être',
        description:
          'Aidez les patients à trouver le bon traitement, à lire des informations claires sur le cabinet et à réserver en ligne.',
      },
      {
        title: 'Boutiques et e-commerce',
        description:
          'Facilitez la navigation des clients, la commande et le paiement sécurisé.',
      },
      {
        title: 'Entreprises et services locaux',
        description:
          'Présentez vos services clairement, inspirez confiance dès le départ et simplifiez la demande de devis ou le contact.',
      },
    ],
    storeCardLabel: 'Boutiques en ligne sur mesure',
    storeCardText: 'Découverte de produits structurée, prix clairs et paiement fluide.',
    industriesLabel: 'Secteurs',
    industries: [
      'Beauté et soins personnels',
      'Santé et bien-être',
      'E-commerce et commerce',
      'Entreprises locales',
    ],
    collabEyebrow: '04 / COMMENT SE PASSE LA COLLABORATION',
    collabTitleA: 'Travailler ensemble,',
    collabTitleB: 'de l’idée au lancement.',
    collabIntro:
      'Je travaille en étroite collaboration avec vous, de la planification initiale au lancement et au support continu, en vous tenant informé à chaque étape clé.',
    processLink: 'Voir le processus détaillé en cinq étapes',
    marioHandlesEyebrow: 'CE DONT MARIO S’OCCUPE',
    marioHandlesTitle: 'Stratégie, design et développement',
    marioHandles: [
      'Structure du projet, concept de mise en page et design visuel',
      'Développement front-end responsive et code propre',
      'Intégrations convenues de réservation, e-commerce ou flux de travail',
      'Tests, préparation du lancement et suivi convenu après lancement',
    ],
    youProvideEyebrow: 'CE QUE VOUS FOURNISSEZ',
    youProvideTitle: 'Contexte commercial et contenus',
    youProvide: [
      'Vos objectifs, services, prix et priorités pratiques',
      'Accès au site web, aux outils ou à l’hébergement existants si pertinent',
      'Textes, images et informations commerciales réelles à présenter',
      'Décisions et retours à chaque étape convenue',
    ],
    youReviewEyebrow: 'QUAND VOUS VALIDEZ',
    youReviewTitle: 'Des points de contrôle clairs avant chaque étape',
    youReview: [
      'Périmètre et calendrier convenus avant le début du design',
      'Concept de design validé avant le début du développement',
      'Retours intégrés via commentaires, appel ou liste partagée',
      'Aperçu fonctionnel vérifié et validé avant le lancement',
    ],
    contactSuffix: 'PARLONS DE VOTRE PROJET',
    contactIntro:
      'Partagez ce que vous souhaitez améliorer, et nous pourrons discuter de la manière dont je peux faire avancer votre entreprise.',
    contactMeta: 'Zurich · DE / FR / EN',
  },
  contact: {
    eyebrow: 'PRENEZ CONTACT',
    titleA: 'Prenons',
    titleB: 'contact.',
    intro:
      'Une question, besoin d’aide avec un site web existant, ou envie de discuter d’une collaboration ? Partagez un court message et dites-nous comment nous pouvons vous aider.',
    projectTitle: 'Vous planifiez un nouveau projet ?',
    projectBody:
      'Pour un nouveau site web, une boutique en ligne, un système de réservation ou une automatisation IA, la demande de projet dédiée couvre les détails qui nous aident à préparer une réponse utile.',
  },
  startProject: {
    eyebrow: 'DÉMARRER UN PROJET',
    titleA: 'Parlons de',
    titleB: 'votre projet.',
    intro:
      'Bonjour, je suis Mario, fondateur d’Agence 25. Partagez ce que vous souhaitez construire ou améliorer, et nous examinerons votre projet avant de vous répondre sur la prochaine étape.',
    howTitle: 'Comment se déroule la demande',
    steps: [
      {
        title: '1. Vous préparez votre demande',
        detail:
          'Partagez quelques détails sur votre projet, vos objectifs et vos besoins. Dans cet aperçu, le formulaire les vérifie localement.',
      },
      {
        title: '2. Nous discutons de vos objectifs',
        detail: 'Un court appel ou message pour comprendre vos besoins avant tout engagement.',
      },
      {
        title: '3. Vous recevez une proposition claire',
        detail: 'Un plan de projet, un calendrier estimé et des prix clairs lorsqu’une proposition est appropriée.',
      },
    ],
  },
  notFound: {
    eyebrow: '404 / PAGE INTROUVABLE',
    title: 'Cette page est introuvable.',
    bodyLead: 'Aucune page n’existe à l’adresse ',
    bodyTrail: 'Utilisez la navigation ci-dessous pour retourner à l’accueil ou explorer une autre section.',
    backHome: 'Retour à l’accueil',
    availablePages: 'Pages disponibles',
  },
};

const de: PagesCatalog = {
  shared: {
    startProject: 'Projekt starten',
    viewAllProjects: 'Alle Projekte ansehen',
    seeOurProcess: 'Unseren Prozess ansehen',
    getStarted: 'LOSLEGEN',
    talkTitleA: 'Sprechen wir über ',
    talkTitleB: 'Ihr Projekt.',
    enquiryPanelTitle: 'Beginnen Sie mit der Projektanfrage.',
    enquiryPanelBody:
      'Die Projektanfrage deckt Ziele, Umfang, Budget und Zeitplan ab — die Details, die uns helfen, vor dem ersten Gespräch eine nützliche Antwort vorzubereiten.',
    generalMessage: 'Oder senden Sie eine allgemeine Nachricht',
    locationBadge: 'Zürich, Schweiz',
    languagesBadge: 'Deutsch · Französisch · Englisch',
  },
  work: {
    eyebrow: 'AUSGEWÄHLTE ARBEITEN',
    titleA: 'Unterschiedliche Unternehmen.',
    titleB: 'Echte digitale Wirkung.',
    intro:
      'Von Geschäftswebsites über Online-Buchung bis zu persönlichen Plattformen. Entdecken Sie unsere ausgewählten Projekte und sehen Sie, wie Struktur, Klarheit und praktisches Design jedes Geschäft unterstützen.',
    gridAria: 'Ausgewählte Projekte',
    readCaseStudy: 'Fallstudie lesen',
    viewProjectOverview: 'Projektübersicht ansehen',
    delivered: 'Umgesetzt: ',
    ctaEyebrow: 'ÄHNLICHES PROJEKT BESPRECHEN',
    ctaTitle: 'Planen Sie eine ähnliche Website oder Buchungslösung?',
    ctaBody:
      'Erzählen Sie uns von Ihrem Geschäft, Ihren Zielen und Ihren Bedürfnissen. Wir melden uns mit einem klaren nächsten Schritt.',
  },
  projectDetail: {
    backToProjects: 'Zurück zu allen Projekten',
    clientLabel: 'Kunde',
    industryLabel: 'Branche',
    locationLabel: 'Ort',
    goalEyebrow: 'BELEGTES PROJEKTZIEL',
    goalTitle: 'Projektziel',
    solutionEyebrow: 'BESTÄTIGTER UMFANG UND BEOBACHTBARE FUNKTIONEN',
    solutionTitle: 'Gelieferte Lösung',
    scopeEyebrow: 'PROJEKTUMFANG UND MARIOS ROLLE',
    scopeTitle: 'Umfang und Lieferumfang',
    decisionEyebrow: 'DESIGN UND UMSETZUNG',
    decisionTitle: 'Design und Umsetzung',
    intendedBenefit: 'Beabsichtigter Nutzen: ',
    capabilitiesEyebrow: 'AUF DER FERTIGEN WEBSITE',
    capabilitiesTitle: 'Was Besucher tun können',
    fallbackEyebrow: 'FALLSTUDIE',
    servicesProvided: 'ERBRACHTE LEISTUNGEN',
    similarTitle: 'Interessiert an einem ähnlichen Projekt?',
    similarBody: 'Erzählen Sie uns von Ihren Zielen — wir besprechen die passende Struktur und den nächsten Schritt.',
    relatedTitle: 'Weitere Projekte entdecken',
    evidenceFraming: {
      retrospective:
        'Retrospektive Analyse — nach dem Projekt verfasst, kein ursprüngliches Artefakt.',
      intendedBenefit: 'Beabsichtigter Nutzen — ein Ziel, kein gemessenes Ergebnis.',
    },
    stageLabels: {
      problem: 'URSPRÜNGLICHES PROBLEM',
      evidence: 'VERFÜGBARE BELEGE',
      hypothesis: 'DESIGN-HYPOTHESE',
      exploration: 'EXPLORIERTE ANSÄTZE',
      decision: 'DESIGN-ENTSCHEIDUNG',
      testing: 'TESTING UND VALIDIERUNG',
      outcome: 'ERGEBNISMESSUNG',
    } as Record<string, string>,
  },
  process: {
    eyebrow: '04 / PROZESS',
    titleA: 'Ein klarer Prozess',
    titleB: 'von der Idee bis zur Wirkung.',
    intro:
      'Ein strukturierter, gemeinschaftlicher Ansatz, der Ihre Ziele in eine leistungsstarke digitale Lösung verwandelt — mit klaren Überprüfungspunkten, direktem Feedback und vereinbarter Betreuung nach dem Launch.',
    stagesAria: 'Fünf Projektphasen',
    stageLabel: 'Phase ',
    whatToExpect: 'Was Sie erwartet',
    togetherEyebrow: 'Zusammenarbeit',
    togetherTitle: 'Mein Ziel ist es, Sie über die nächsten Schritte informiert zu halten.',
    togetherBody:
      'Von der ersten Aufnahme über die Konzeptprüfung bis zur Launch-Freigabe und laufenden Betreuung ist Feedback in jede Phase eingebaut, bevor Entwicklung oder Änderungen weitergehen.',
    collaborationCta: 'So funktioniert die Zusammenarbeit',
    readyTitle: 'Bereit für Phase 01?',
    readyBody: 'Teilen Sie einige Details zu Ihren Zielen und was Sie aufbauen oder verbessern möchten.',
  },
  servicesPage: {
    eyebrow: 'LEISTUNGEN',
    titleLead: 'Webdesign, Online-Buchung und E‑Commerce für ',
    titleAccent: 'Schweizer Unternehmen.',
    intro:
      'Websites, mit denen Kunden Sie finden, buchen oder kaufen — mit Automatisierung, die Zeit spart, und laufender Betreuung, damit alles läuft.',
    outcomes: ['Kunden erreichen', 'Administrationsaufwand reduzieren', 'Laufende Betreuung'],
    exploreCta: 'Unsere Leistungen entdecken',
    seeWork: 'Unsere Arbeiten ansehen',
    chooseEyebrow: 'UNSERE LEISTUNGEN',
    chooseTitleA: 'Wählen Sie eine Leistung für ',
    chooseTitleB: 'Ihr Unternehmen.',
    chooseIntro:
      'Fünf Leistungen, um Kunden zu gewinnen, Ihr Geschäft zu entwickeln und online effizienter zu arbeiten.',
    connectedEyebrow: 'VERBUNDENE LEISTUNGEN',
    connectedTitleA: 'Eine Website. ',
    connectedTitleB: 'Mehrere verbundene Leistungen.',
    connectedIntro:
      'Eine zweisprachige Website und ein Online-Buchungssystem können zusammenwirken, damit Patienten Behandlungsinformationen finden und den nächsten Schritt tun.',
    connectedCaption: 'Webdesign und Redesign / Online-Buchung',
    viewFullProject: 'Das ganze Projekt ansehen',
    budgetEyebrow: 'RICHTPREISE',
    budgetTitleA: 'Ein klarer Leitfaden für ',
    budgetTitleB: 'Ihr Projektbudget.',
    budgetIntro:
      'Einmalige Projektrahmen und laufende monatliche Website-Betreuung sind unten klar getrennt. Kleinere Budgets können eine gezielte Einrichtung, eine Integration oder Verbesserungen an einer bestehenden Website abdecken statt eines kompletten Neubaus. Wir erstellen eine Offerte nach Ihren Bedürfnissen und dem vereinbarten Umfang.',
    oneOffTitle: 'Leitfaden einmaliger Projekte',
    priceLinks: [
      'Webdesign und Redesign',
      'Online-Buchung',
      'E-Commerce und KI-Automatisierung',
      'KI und Automatisierung',
    ],
    monthlyEyebrow: 'Laufende monatliche Betreuung',
    monthlyBody:
      'Laufende Wartung, Hosting, Updates und technischer Support — je nach vor dem Launch vereinbartem Betreuungsumfang.',
    exploreCare: 'Website-Betreuung entdecken',
    priceDisclaimer:
      'Nur Richtwerte, keine verbindliche Offerte. MwSt., Hosting, kostenpflichtige Plugins und Drittgebühren werden im Projektumfang geklärt.',
    helpEyebrow: 'HILFE BEI DER WAHL',
    helpTitleA: 'Nicht sicher, welche Leistung ',
    helpTitleB: 'Sie brauchen?',
    helpIntro:
      'Hier finden Sie Antworten auf häufige Fragen dazu, wie unsere Leistungen funktionieren, was möglich ist und wie Sie starten.',
    questionTitle: 'Noch eine Frage?',
    questionBody: 'Sagen Sie mir, was Sie vorhaben — ich empfehle Ihnen einen Ansatz.',
    askQuestion: 'Eine Frage stellen',
    contactEyebrow: 'LOSLEGEN',
    contactIntro:
      'Sie müssen vor der Kontaktaufnahme nicht wissen, welche Leistung die richtige ist. Erzählen Sie mir, was Sie vorhaben.',
    contactPoints: [
      'Direkte Kommunikation mit Mario',
      'Flexibler Projektumfang',
      'Unverbindlich',
    ],
  },
  serviceDetail: {
    backToServices: 'Zurück zu allen Leistungen',
    overviewSuffix: 'LEISTUNGSÜBERSICHT',
    problemsEyebrow: 'PROBLEME, DIE WIR LÖSEN',
    examplesEyebrow: 'PASSENDE BEISPIELE',
    examplesTitle: 'Dokumentierte Projektbeispiele',
    includedEyebrow: 'WAS ENTHALTEN IST',
    includedNote: 'Der genaue Lieferumfang wird vor Arbeitsbeginn im Projektumfang vereinbart.',
    stepsEyebrow: 'PROJEKTSCHRITTE',
    stepsTitle: 'Fünf Phasen vom ersten Gespräch bis zur Betreuung',
    fullProcess: 'Vollständige Prozessübersicht',
    faqEyebrow: 'HÄUFIGE FRAGEN',
    faqTitle: 'Häufige Fragen',
    relatedEyebrow: 'PASSENDE LEISTUNGEN',
    relatedTitle: 'Leistungen, die gut zusammenpassen',
    ctaEyebrow: 'LOSLEGEN',
    ctaTitleLead: 'Bereit, über ',
    ctaBody:
      'Teilen Sie, was Sie vorhaben. Wir prüfen Ihr Projekt und empfehlen den nächsten Schritt — unverbindlich.',
  },
  about: {
    heroEyebrow: '01 / ÜBER AGENCE 25',
    heroTitleLead: 'Lernen Sie Mario kennen, Gründer von ',
    heroTitleAccent: 'Agence 25.',
    heroCta: 'Erzählen Sie Mario von Ihrem Projekt',
    heroBodyA:
      'Hallo, ich bin Mario, Gründer von Agence 25 in Zürich. Ich helfe Unternehmen, Websites, Online-Shops, Buchungssysteme und KI-Automatisierung zu erstellen — persönlich und praxisnah.',
    heroBodyB: 'Ich habe Agence 25 im Jahr 2024 gegründet. Sie können mit mir auf Deutsch, Französisch oder Englisch sprechen.',
    locationLabel: 'Ort',
    foundedLabel: 'Gegründet',
    languagesLabel: 'Sprachen',
    storyEyebrow: '02 / MEINE GESCHICHTE',
    storyTitleA: 'Warum ich',
    storyTitleB: 'Agence 25 gegründet habe.',
    storyBodyA:
      'Viele Unternehmer koordinieren einzelne Freelancer oder warten auf langsame Agentur-Übergaben, nur um eine verlässliche Website online zu bringen. Ich habe Agence 25 im Jahr 2024 gestartet, damit Sie direkt mit der Person arbeiten, die Ihre Lösung plant, gestaltet und entwickelt.',
    storyBodyB:
      'Mein Fokus ist es, klares visuelles Design, sauberes Engineering und praktische Geschäftsprioritäten zusammenzubringen — Websites und Abläufe, die zuverlässig funktionieren und echten Alltagsnutzen liefern.',
    drivesTitle: 'Was treibt mich an?',
    drivesBody:
      'Direkt mit Unternehmern zu arbeiten, ihre Ziele zu verstehen und sie in klare, praktische digitale Lösungen zu verwandeln.',
    whoEyebrow: '03 / MIT WEM ICH ARBEITE',
    whoTitleA: 'Ich arbeite mit Unternehmen,',
    whoTitleB: 'die eine stärkere Online-Präsenz wollen.',
    whoIntro:
      'Unterschiedliche Unternehmen, ähnliche Prioritäten: leicht zu finden sein, Vertrauen aufbauen und den nächsten Schritt für Kunden einfach machen.',
    audiences: [
      {
        title: 'Praxen und Wellness',
        description:
          'Patienten finden die richtige Behandlung, lesen klare Praxisinformationen und buchen Termine online.',
      },
      {
        title: 'Shops und E-Commerce',
        description:
          'Kunden können unkompliziert Produkte durchsuchen, bestellen und sicher bezahlen.',
      },
      {
        title: 'Lokale Unternehmen und Dienstleistungen',
        description:
          'Präsentieren Sie Ihre Leistungen klar, schaffen Sie früh Vertrauen und machen Sie Offertanfragen oder Kontakt einfach.',
      },
    ],
    storeCardLabel: 'Massgeschneiderte Online-Shops',
    storeCardText: 'Strukturierte Produktentdeckung, klare Preise und reibungsloser Checkout.',
    industriesLabel: 'Branchen',
    industries: [
      'Beauty und Körperpflege',
      'Gesundheit und Wellness',
      'E-Commerce und Detailhandel',
      'Lokale Unternehmen',
    ],
    collabEyebrow: '04 / WIE DIE ZUSAMMENARBEIT ABLÄUFT',
    collabTitleA: 'Zusammenarbeiten,',
    collabTitleB: 'von der Idee bis zum Launch.',
    collabIntro:
      'Ich arbeite eng mit Ihnen zusammen — von der ersten Planung über den Launch bis zur laufenden Betreuung — und halte Sie bei jedem Meilenstein auf dem Laufenden.',
    processLink: 'Den detaillierten Fünf-Phasen-Prozess ansehen',
    marioHandlesEyebrow: 'WAS MARIO ÜBERNIMMT',
    marioHandlesTitle: 'Strategie, Design und Umsetzung',
    marioHandles: [
      'Projektstruktur, Layoutkonzept und visuelles Design',
      'Responsive Frontend-Entwicklung und sauberer Code',
      'Vereinbarte Buchungs-, E-Commerce- oder Workflow-Integrationen',
      'Testing, Launch-Vorbereitung und vereinbarte Nachbetreuung',
    ],
    youProvideEyebrow: 'WAS SIE BEISTEUERN',
    youProvideTitle: 'Geschäftskontext und Materialien',
    youProvide: [
      'Ihre Ziele, Leistungen, Preise und praktischen Prioritäten',
      'Zugang zu bestehender Website, Tools oder Hosting, wo relevant',
      'Texte, Bilder und echte Geschäftsinformationen',
      'Entscheidungen und Feedback an jedem vereinbarten Meilenstein',
    ],
    youReviewEyebrow: 'WANN SIE PRÜFEN',
    youReviewTitle: 'Klare Prüfpunkte vor jedem Schritt',
    youReview: [
      'Umfang und Zeitplan vor Designbeginn vereinbart',
      'Designkonzept vor Entwicklungsbeginn geprüft',
      'Feedback per Kommentar, Gespräch oder geteilter Liste eingearbeitet',
      'Funktionierende Vorschau vor dem Launch geprüft und freigegeben',
    ],
    contactSuffix: 'SPRECHEN WIR ÜBER IHR PROJEKT',
    contactIntro:
      'Teilen Sie, was Sie verbessern möchten — wir besprechen, wie ich Ihr Unternehmen voranbringen kann.',
    contactMeta: 'Zürich · DE / FR / EN',
  },
  contact: {
    eyebrow: 'KONTAKT AUFNEHMEN',
    titleA: 'Nehmen wir',
    titleB: 'Kontakt auf.',
    intro:
      'Haben Sie eine Frage, brauchen Sie Unterstützung mit einer bestehenden Website oder möchten Sie über eine Zusammenarbeit sprechen? Senden Sie eine kurze Nachricht und sagen Sie uns, wie wir helfen können.',
    projectTitle: 'Planen Sie ein neues Projekt?',
    projectBody:
      'Für eine neue Website, einen Online-Shop, ein Buchungssystem oder KI-Automatisierung deckt die Projektanfrage die Details ab, die uns helfen, eine nützliche Antwort vorzubereiten.',
  },
  startProject: {
    eyebrow: 'PROJEKT STARTEN',
    titleA: 'Sprechen wir über',
    titleB: 'Ihr Projekt.',
    intro:
      'Hallo, ich bin Mario, Gründer von Agence 25. Teilen Sie, was Sie aufbauen oder verbessern möchten — wir prüfen Ihr Projekt und melden uns zum nächsten Schritt.',
    howTitle: 'So läuft die Anfrage ab',
    steps: [
      {
        title: '1. Sie bereiten Ihre Anfrage vor',
        detail:
          'Teilen Sie einige Details zu Ihrem Projekt, Ihren Zielen und Ihren Bedürfnissen. In dieser Vorschau prüft das Formular sie lokal.',
      },
      {
        title: '2. Wir besprechen Ihre Ziele',
        detail: 'Ein kurzes Gespräch oder eine Nachricht, um Ihre Bedürfnisse zu verstehen — vor jeder Verpflichtung.',
      },
      {
        title: '3. Sie erhalten eine klare Offerte',
        detail: 'Ein Projektplan, ein geschätzter Zeitplan und klare Preise, wo eine Offerte angemessen ist.',
      },
    ],
  },
  notFound: {
    eyebrow: '404 / SEITE NICHT GEFUNDEN',
    title: 'Diese Seite wurde nicht gefunden.',
    bodyLead: 'Unter dieser Adresse existiert keine Seite: ',
    bodyTrail: 'Nutzen Sie die Navigation unten, um zur Startseite zurückzukehren oder einen anderen Bereich zu erkunden.',
    backHome: 'Zurück zur Startseite',
    availablePages: 'Verfügbare Seiten',
  },
};

export const pages = { en, fr, de };
