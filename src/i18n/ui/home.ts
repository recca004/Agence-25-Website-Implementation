/**
 * UI catalog — homepage sections. English master; French and Swiss Standard
 * German translations pending owner review.
 */

const en = {
  hero: {
    location: 'Zürich, Switzerland',
    aria: 'Hero introduction',
    titleLead: 'We build websites, e‑commerce, online booking ',
    titleAccent: 'and AI automation.',
    intro:
      'Digital solutions that attract, convert and automate your business, from stunning websites to smart, AI-powered workflows.',
    seeWork: 'See our work',
    startProject: 'Start a project',
    orbitWebsites: 'Websites',
    orbitEcommerce: 'E-commerce',
    orbitBooking: 'Online Booking',
    orbitAi: 'AI Automation',
    basedLabel: 'Based in Switzerland',
    foundedLabel: 'Founded',
    languagesLabel: 'Working languages',
    scrollCue: 'Scroll to explore',
    strategyMeta: 'Strategy / Design / Development / Automation',
    viewProject: 'View {title}',
  },
  work: {
    eyebrow: '02 / SELECTED WORK',
    titleA: 'Different businesses.',
    titleB: 'Real digital impact.',
    intro:
      'Explore our selected projects across health & wellness, emergency training, personal publishing, and showcase platforms.',
    viewAll: 'View all projects',
    aria: 'Selected work',
  },
  services: {
    eyebrow: '03 / SERVICES',
    titleA: 'From strategy to',
    titleB: 'launch and beyond.',
    intro: 'We design, build and grow digital solutions that create real business impact.',
    cta: 'Our services',
    goalsEyebrow: 'CHOOSE BY BUSINESS GOAL',
    goalsIntro: 'Find the right starting point for what your customers need to do.',
    goals: [
      {
        sector: 'Beauty & personal care',
        goal: 'Help customers compare services, see prices, and book with a stylist or practitioner.',
        cta: 'Online booking',
        href: '/services/online-booking/',
      },
      {
        sector: 'Health & wellness',
        goal: 'Help visitors understand a service, choose a practitioner, and find an appointment.',
        cta: 'Online booking',
        href: '/services/online-booking/',
      },
      {
        sector: 'Retail & e-commerce',
        goal: 'Help shoppers find products and complete a purchase, including on mobile.',
        cta: 'E-commerce',
        href: '/services/e-commerce/',
      },
      {
        sector: 'Local service businesses',
        goal: 'Help customers check services and coverage, review past work, and request a quote.',
        cta: 'Website design & redesign',
        href: '/services/web-design/',
      },
    ],
  },
  process: {
    eyebrow: '04 / PROCESS',
    titleA: 'A clear process',
    titleB: 'from idea to impact.',
    intro:
      'A structured and collaborative approach that turns your goals into a high-performing digital solution.',
    cta: 'Our process',
    yourInput: 'Your input',
  },
  about: {
    eyebrow: '05 / ABOUT US',
    titleA: 'Your digital partner',
    titleB: 'for ambitious projects.',
    bodyA:
      'Agence 25 is an independent digital agency based in Zürich. We help businesses design, build and grow modern websites, online booking systems, e-commerce stores and AI automations that deliver real results.',
    bodyB:
      'Founded in 2024, Agence 25 brings together design, technology and business understanding. We work closely with our clients, from the first conversation to long-term support.',
    values: [
      { title: 'Business-focused', description: 'Solutions that create measurable value.' },
      { title: 'Hands-on expertise', description: 'Design, development and automation in-house.' },
      { title: 'Long-term support', description: 'A reliable partner for your ongoing growth.' },
    ],
    startProject: 'Start a project',
    meetMario: 'Meet Mario, founder of Agence 25',
    founderRole: 'Founder & Director',
    founderMeta: 'Zürich · Est. 2024',
    founderNote:
      'You work directly with the person planning, designing, and building your website—in German, French, or English.',
    founderSkills: ['Web Design & Development', 'Digital Automation & AI', 'Business Growth'],
  },
  feedback: {
    eyebrow: 'A CLIENT’S VIEW',
    titleA: 'A client’s ',
    titleB: 'view.',
    viewProject: 'View the project',
  },
  faq: {
    eyebrow: '06 / FAQ',
    titleA: 'Frequently asked ',
    titleB: 'questions.',
    intro: 'Quick answers to the questions we hear most often.',
    contactEyebrow: 'GET IN TOUCH',
    contactTitleA: 'Let’s build',
    contactTitleB: 'your next project.',
    contactIntro:
      'Tell us about your idea, your goals and what you need. We’ll get back to you with a clear next step.',
    steps: [
      { title: '1. You send your enquiry', detail: 'Share a few details about your project.' },
      { title: '2. We discuss your goals', detail: 'A short call or message to understand your needs.' },
      {
        title: '3. You get a clear proposal',
        detail: 'A project plan, estimated timeline and clear pricing, where a proposal is appropriate.',
      },
    ],
    startProject: 'Start a project',
    note: 'The project enquiry covers goals, scope, budget and timing — we’ll review your project and get in touch about the next steps.',
  },
};

export type HomeCatalog = typeof en;

const fr: HomeCatalog = {
  hero: {
    location: 'Zurich, Suisse',
    aria: 'Introduction principale',
    titleLead: 'Nous créons des sites web, du e‑commerce, de la réservation en ligne ',
    titleAccent: 'et de l’automatisation IA.',
    intro:
      'Des solutions digitales qui attirent, convertissent et automatisent votre activité, des sites web remarquables aux flux de travail intelligents propulsés par l’IA.',
    seeWork: 'Voir nos réalisations',
    startProject: 'Démarrer un projet',
    orbitWebsites: 'Sites web',
    orbitEcommerce: 'E-commerce',
    orbitBooking: 'Réservation en ligne',
    orbitAi: 'Automatisation IA',
    basedLabel: 'Basée en Suisse',
    foundedLabel: 'Fondation',
    languagesLabel: 'Langues de travail',
    scrollCue: 'Faites défiler pour explorer',
    strategyMeta: 'Stratégie / Design / Développement / Automatisation',
    viewProject: 'Voir {title}',
  },
  work: {
    eyebrow: '02 / RÉALISATIONS',
    titleA: 'Des entreprises différentes.',
    titleB: 'Un impact digital réel.',
    intro:
      'Découvrez nos projets dans la santé et le bien-être, la formation aux premiers secours, l’édition personnelle et les plateformes vitrines.',
    viewAll: 'Voir tous les projets',
    aria: 'Réalisations sélectionnées',
  },
  services: {
    eyebrow: '03 / SERVICES',
    titleA: 'De la stratégie au',
    titleB: 'lancement et au-delà.',
    intro: 'Nous concevons, développons et faisons évoluer des solutions digitales qui créent un impact commercial réel.',
    cta: 'Nos services',
    goalsEyebrow: 'CHOISISSEZ SELON VOTRE OBJECTIF',
    goalsIntro: 'Trouvez le bon point de départ selon ce que vos clients doivent pouvoir faire.',
    goals: [
      {
        sector: 'Beauté et soins personnels',
        goal: 'Aidez vos clients à comparer les prestations, voir les prix et réserver avec un spécialiste ou un praticien.',
        cta: 'Réservation en ligne',
        href: '/services/online-booking/',
      },
      {
        sector: 'Santé et bien-être',
        goal: 'Aidez les visiteurs à comprendre une prestation, choisir un praticien et trouver un rendez-vous.',
        cta: 'Réservation en ligne',
        href: '/services/online-booking/',
      },
      {
        sector: 'Commerce et e-commerce',
        goal: 'Aidez les acheteurs à trouver des produits et à finaliser leur achat, y compris sur mobile.',
        cta: 'E-commerce',
        href: '/services/e-commerce/',
      },
      {
        sector: 'Entreprises de services locales',
        goal: 'Aidez vos clients à vérifier services et zone d’intervention, consulter vos réalisations et demander un devis.',
        cta: 'Conception et refonte de sites web',
        href: '/services/web-design/',
      },
    ],
  },
  process: {
    eyebrow: '04 / PROCESSUS',
    titleA: 'Un processus clair',
    titleB: 'de l’idée à l’impact.',
    intro:
      'Une approche structurée et collaborative qui transforme vos objectifs en une solution digitale performante.',
    cta: 'Notre processus',
    yourInput: 'Votre rôle',
  },
  about: {
    eyebrow: '05 / À PROPOS',
    titleA: 'Votre partenaire digital',
    titleB: 'pour des projets ambitieux.',
    bodyA:
      'Agence 25 est une agence digitale indépendante basée à Zurich. Nous aidons les entreprises à concevoir, développer et faire évoluer des sites web modernes, des systèmes de réservation en ligne, des boutiques e-commerce et des automatisations IA qui produisent des résultats réels.',
    bodyB:
      'Fondée en 2024, Agence 25 réunit design, technologie et compréhension du commerce. Nous travaillons en étroite collaboration avec nos clients, de la première conversation au support à long terme.',
    values: [
      { title: 'Orienté business', description: 'Des solutions qui créent une valeur mesurable.' },
      { title: 'Expertise pratique', description: 'Design, développement et automatisation en interne.' },
      { title: 'Support à long terme', description: 'Un partenaire fiable pour votre croissance continue.' },
    ],
    startProject: 'Démarrer un projet',
    meetMario: 'Rencontrez Mario, fondateur d’Agence 25',
    founderRole: 'Fondateur et directeur',
    founderMeta: 'Zurich · Fondée en 2024',
    founderNote:
      'Vous travaillez directement avec la personne qui planifie, conçoit et développe votre site web — en allemand, français ou anglais.',
    founderSkills: ['Conception et développement web', 'Automatisation digitale et IA', 'Croissance des entreprises'],
  },
  feedback: {
    eyebrow: 'LE REGARD D’UN CLIENT',
    titleA: 'Le regard ',
    titleB: 'd’un client.',
    viewProject: 'Voir le projet',
  },
  faq: {
    eyebrow: '06 / FAQ',
    titleA: 'Questions ',
    titleB: 'fréquentes.',
    intro: 'Des réponses rapides aux questions que nous entendons le plus souvent.',
    contactEyebrow: 'PRENEZ CONTACT',
    contactTitleA: 'Construisons',
    contactTitleB: 'votre prochain projet.',
    contactIntro:
      'Parlez-nous de votre idée, de vos objectifs et de vos besoins. Nous vous répondrons avec une prochaine étape claire.',
    steps: [
      { title: '1. Vous envoyez votre demande', detail: 'Partagez quelques détails sur votre projet.' },
      { title: '2. Nous discutons de vos objectifs', detail: 'Un court appel ou message pour comprendre vos besoins.' },
      {
        title: '3. Vous recevez une proposition claire',
        detail: 'Un plan de projet, un calendrier estimé et des prix clairs, lorsqu’une proposition est appropriée.',
      },
    ],
    startProject: 'Démarrer un projet',
    note: 'La demande de projet couvre objectifs, périmètre, budget et calendrier — nous examinerons votre projet et vous contacterons pour les prochaines étapes.',
  },
};

const de: HomeCatalog = {
  hero: {
    location: 'Zürich, Schweiz',
    aria: 'Einführung',
    titleLead: 'Wir bauen Websites, E‑Commerce, Online-Buchung ',
    titleAccent: 'und KI-Automatisierung.',
    intro:
      'Digitale Lösungen, die Ihr Geschäft sichtbar machen, Kunden gewinnen und Abläufe automatisieren — von eindrucksvollen Websites bis zu intelligenten, KI-gestützten Arbeitsabläufen.',
    seeWork: 'Unsere Arbeiten ansehen',
    startProject: 'Projekt starten',
    orbitWebsites: 'Websites',
    orbitEcommerce: 'E-Commerce',
    orbitBooking: 'Online-Buchung',
    orbitAi: 'KI-Automatisierung',
    basedLabel: 'In der Schweiz',
    foundedLabel: 'Gegründet',
    languagesLabel: 'Arbeitssprachen',
    scrollCue: 'Zum Entdecken scrollen',
    strategyMeta: 'Strategie / Design / Entwicklung / Automatisierung',
    viewProject: '{title} ansehen',
  },
  work: {
    eyebrow: '02 / AUSGEWÄHLTE ARBEITEN',
    titleA: 'Unterschiedliche Unternehmen.',
    titleB: 'Echte digitale Wirkung.',
    intro:
      'Entdecken Sie unsere ausgewählten Projekte aus Gesundheit und Wellness, Notfallausbildung, persönlichem Publizieren und Präsentationsplattformen.',
    viewAll: 'Alle Projekte ansehen',
    aria: 'Ausgewählte Arbeiten',
  },
  services: {
    eyebrow: '03 / LEISTUNGEN',
    titleA: 'Von der Strategie bis zum',
    titleB: 'Launch und darüber hinaus.',
    intro: 'Wir gestalten, entwickeln und betreuen digitale Lösungen mit echter geschäftlicher Wirkung.',
    cta: 'Unsere Leistungen',
    goalsEyebrow: 'NACH GESCHÄFTSZIEL WÄHLEN',
    goalsIntro: 'Finden Sie den richtigen Ausgangspunkt für das, was Ihre Kunden tun können müssen.',
    goals: [
      {
        sector: 'Beauty und Körperpflege',
        goal: 'Kunden können Leistungen vergleichen, Preise sehen und bei einer Fachperson buchen.',
        cta: 'Online-Buchung',
        href: '/services/online-booking/',
      },
      {
        sector: 'Gesundheit und Wellness',
        goal: 'Besucher verstehen die Leistung, wählen eine Fachperson und finden einen Termin.',
        cta: 'Online-Buchung',
        href: '/services/online-booking/',
      },
      {
        sector: 'Detailhandel und E-Commerce',
        goal: 'Käufer finden Produkte und schliessen den Kauf ab — auch auf dem Mobile.',
        cta: 'E-Commerce',
        href: '/services/e-commerce/',
      },
      {
        sector: 'Lokale Dienstleistungsbetriebe',
        goal: 'Kunden prüfen Leistungen und Einsatzgebiet, sehen bisherige Arbeiten und fragen eine Offerte an.',
        cta: 'Webdesign und Redesign',
        href: '/services/web-design/',
      },
    ],
  },
  process: {
    eyebrow: '04 / PROZESS',
    titleA: 'Ein klarer Prozess',
    titleB: 'von der Idee bis zur Wirkung.',
    intro:
      'Ein strukturierter, gemeinschaftlicher Ansatz, der Ihre Ziele in eine leistungsstarke digitale Lösung verwandelt.',
    cta: 'Unser Prozess',
    yourInput: 'Ihr Beitrag',
  },
  about: {
    eyebrow: '05 / ÜBER UNS',
    titleA: 'Ihr digitaler Partner',
    titleB: 'für ambitionierte Projekte.',
    bodyA:
      'Agence 25 ist eine unabhängige Digitalagentur in Zürich. Wir helfen Unternehmen, moderne Websites, Online-Buchungssysteme, E-Commerce-Shops und KI-Automatisierungen zu gestalten, zu entwickeln und weiterzuentwickeln — mit echten Ergebnissen.',
    bodyB:
      'Agence 25 wurde 2024 gegründet und vereint Design, Technologie und Geschäftsverständnis. Wir arbeiten eng mit unseren Kunden zusammen, vom ersten Gespräch bis zur langfristigen Betreuung.',
    values: [
      { title: 'Geschäftsorientiert', description: 'Lösungen mit messbarem Wert.' },
      { title: 'Praxisexpertise', description: 'Design, Entwicklung und Automatisierung im eigenen Haus.' },
      { title: 'Langfristige Betreuung', description: 'Ein verlässlicher Partner für Ihr weiteres Wachstum.' },
    ],
    startProject: 'Projekt starten',
    meetMario: 'Lernen Sie Mario kennen, Gründer von Agence 25',
    founderRole: 'Gründer und Geschäftsführer',
    founderMeta: 'Zürich · Gegründet 2024',
    founderNote:
      'Sie arbeiten direkt mit der Person, die Ihre Website plant, gestaltet und entwickelt — auf Deutsch, Französisch oder Englisch.',
    founderSkills: ['Webdesign und Entwicklung', 'Digitale Automatisierung und KI', 'Geschäftswachstum'],
  },
  feedback: {
    eyebrow: 'AUS KUNDENSICHT',
    titleA: 'Aus ',
    titleB: 'Kundensicht.',
    viewProject: 'Projekt ansehen',
  },
  faq: {
    eyebrow: '06 / FAQ',
    titleA: 'Häufige ',
    titleB: 'Fragen.',
    intro: 'Kurze Antworten auf die Fragen, die wir am häufigsten hören.',
    contactEyebrow: 'KONTAKT AUFNEHMEN',
    contactTitleA: 'Bauen wir',
    contactTitleB: 'Ihr nächstes Projekt.',
    contactIntro:
      'Erzählen Sie uns von Ihrer Idee, Ihren Zielen und Ihren Bedürfnissen. Wir melden uns mit einem klaren nächsten Schritt.',
    steps: [
      { title: '1. Sie senden Ihre Anfrage', detail: 'Teilen Sie einige Details zu Ihrem Projekt.' },
      { title: '2. Wir besprechen Ihre Ziele', detail: 'Ein kurzes Gespräch oder eine Nachricht, um Ihre Bedürfnisse zu verstehen.' },
      {
        title: '3. Sie erhalten eine klare Offerte',
        detail: 'Ein Projektplan, ein geschätzter Zeitplan und klare Preise, wo eine Offerte angemessen ist.',
      },
    ],
    startProject: 'Projekt starten',
    note: 'Die Projektanfrage deckt Ziele, Umfang, Budget und Zeitplan ab — wir prüfen Ihr Projekt und melden uns zu den nächsten Schritten.',
  },
};

export const home = { en, fr, de };
