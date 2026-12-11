import { ServiceItem } from '../../data/services';

/**
 * French translation of the services catalog — pending owner review.
 * Identifiers, slugs, routes, prices and confirmed facts are identical to
 * the English master; only visible copy is translated.
 */
export const SERVICES_FR: ServiceItem[] = [
  {
    id: 'web-design',
    slug: 'web-design',
    route: '/services/web-design/',
    number: '01',
    homeTitle: 'Conception web',
    homeDescription:
      'Des sites performants qui présentent votre activité et convertissent les visiteurs.',
    overviewTitle: 'Conception et refonte de sites web',
    overviewDescription:
      'Aidez vos clients à comprendre votre offre et à passer à l’action, de la première visite à la prise de contact.',
    overviewCta: 'Découvrir la conception web',
    ctaLabel: 'Parler de votre site web',
    formOptionLabel: 'Conception web',
    tier: 'primary',
    heroSubtitle:
      'Une structure claire, un design moderne et des performances responsives pour les entreprises qui lancent un nouveau site ou améliorent un site existant.',
    whoItSuits: {
      eyebrow: 'NOUVEAU SITE OU REFONTE',
      heading: 'Conçu pour les entreprises qui ont besoin d’une présence en ligne claire et fiable.',
      summary:
        'Pour un lancement ou la refonte d’un site vieillissant, nous examinons votre site actuel, vos contenus et vos objectifs avant de décider ce qu’il faut conserver, améliorer ou remplacer.',
      audiences: [
        {
          title: 'Entreprises de services locales',
          detail:
            'Permettez à vos clients de vérifier vos services et votre zone d’intervention, de consulter vos réalisations et de demander un devis sans friction.',
        },
        {
          title: 'Cabinets et spécialistes indépendants',
          detail:
            'Présentez clairement vos traitements, services et informations multilingues pour que les visiteurs sachent quoi faire ensuite.',
        },
        {
          title: 'Sites existants prêts pour une refonte',
          detail:
            'Restructurez des pages vieillissantes, corrigez la lisibilité mobile et préparez l’ajout futur d’une réservation ou d’une boutique.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'PARCOURS VISITEUR',
        heading: 'Ce que les visiteurs doivent pouvoir faire sur le site',
        intro:
          'Chaque page est structurée autour des actions concrètes que vos clients effectuent avant de vous contacter, réserver ou demander un devis.',
        items: [
          {
            title: 'Comprendre votre offre rapidement',
            detail:
              'Voir ce que vous faites, qui vous aidez et où vous intervenez en quelques secondes, sur ordinateur comme sur mobile.',
          },
          {
            title: 'Vérifier services, zone d’intervention et réalisations',
            detail:
              'Comparer clairement les services, consulter des exemples réels et prendre confiance avant de vous contacter.',
          },
          {
            title: 'Passer à l’action facilement',
            detail:
              'Suivre des parcours clairs de demande, de devis ou de réservation sur les pages clés, sans chercher les coordonnées.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Présentation vieillissante ou peu claire',
        detail:
          'Restructurer les pages pour que les clients potentiels voient immédiatement votre offre et comment vous contacter ou réserver.',
      },
      {
        title: 'Lisibilité mobile insuffisante',
        detail:
          'Concevoir des mises en page responsives testées sur mobile, tablette et ordinateur, sans texte compressé ni navigation défectueuse.',
      },
      {
        title: 'Difficulté à mettre à jour les contenus',
        detail:
          'Fournir des options de gestion de contenu claires et une formation convenue pour que vous gériez les mises à jour courantes en autonomie.',
      },
    ],
    detailedDescription:
      'Pour un nouveau site ou une refonte, nous examinons vos objectifs, vos contenus et le parcours client avant de concevoir et de développer un site rapide et facile à maintenir.',
    whatsIncludedTitle: 'Ce que comprend le projet',
    whatsIncluded: [
      'Analyse de vos objectifs, de votre public et de votre site existant (pour les refontes)',
      'Hiérarchie de pages structurée et design visuel centré sur l’utilisateur',
      'Front-end responsive et code propre et évolutif',
      'Parcours de contact ou de passage à l’action clairs sur les pages clés',
      'Gestion de contenu optionnelle, formation convenue et prise en charge multilingue (DE / FR / EN) selon le périmètre convenu',
    ],
    priceAndTiming: {
      eyebrow: 'PRIX INDICATIFS ET DÉLAIS',
      heading: 'Prix indicatifs et facteurs de délai',
      rows: [
        {
          label: 'Petit site web',
          value: 'CHF 1,000–3,000',
          detail: 'Généralement 2 à 4 semaines selon la disponibilité des contenus et le périmètre.',
        },
        {
          label: 'Site vitrine (création complète ou refonte)',
          value: 'CHF 3,000–7,000',
          detail: 'Généralement 4 à 8 semaines, pages de services structurées et cycles de relecture inclus.',
        },
        {
          label: 'Intégrations complexes ou sur mesure',
          value: 'CHF 7,000–20,000',
          detail: 'Généralement 8 à 12 semaines ou plus pour les projets multiples de grande ampleur.',
        },
      ],
      timingNote:
        'Les améliorations ou ajouts ciblés sur un site existant sont évalués individuellement et peuvent se situer en dessous de ces fourchettes de projet complet. Le calendrier est convenu avant le début du développement. Il peut évoluer selon le périmètre, la disponibilité des contenus, les retours et les intégrations.',
      disclaimer:
        'Fourchettes indicatives uniquement, sans valeur de devis. La TVA, l’hébergement, les extensions payantes et les frais tiers sont clarifiés dans le périmètre de votre projet.',
    },
    showProcessOverview: true,
    relatedServices: ['online-booking', 'e-commerce', 'maintenance'],
    confirmedProjects: [
      'tcm-praxis-weissenberger-lu',
      'samaritains-fribourg',
      'lia-noble',
      'ecrin-du-felin',
    ],
    faqs: [
      {
        question: 'Pouvez-vous refaire mon site existant ?',
        answer:
          'Oui. Nous examinons votre site actuel, vos contenus et vos objectifs avant de planifier la refonte, et nous discutons des parties à conserver, améliorer ou remplacer.',
      },
      {
        question: 'Pourrai-je gérer mon site moi-même ?',
        answer:
          'Oui. Nous pouvons fournir un système de gestion de contenu et une formation pour que vous gériez votre site en autonomie, selon le périmètre convenu.',
      },
    ],
    draftNotes: [
      'Real mobile project screenshots pending from Mario alongside existing desktop examples.',
    ],
  },
  {
    id: 'online-booking',
    slug: 'online-booking',
    route: '/services/online-booking/',
    number: '02',
    homeTitle: 'Réservation en ligne',
    homeDescription:
      'Des solutions de réservation simples et efficaces qui font gagner du temps et fluidifient votre activité.',
    overviewTitle: 'Réservation en ligne',
    overviewDescription:
      'Permettez à vos clients de choisir une prestation et de réserver un créneau disponible depuis leur téléphone.',
    overviewCta: 'Découvrir la réservation en ligne',
    ctaLabel: 'Parler de votre système de réservation',
    formOptionLabel: 'Réservation en ligne',
    tier: 'primary',
    heroSubtitle:
      'Facilitez la comparaison des prestations, le choix d’un praticien ou d’un spécialiste si nécessaire, et la réservation en ligne depuis tout appareil.',
    whoItSuits: {
      eyebrow: 'À QUI ÇA CONVIENT',
      heading: 'Conçu pour les cabinets, salons et prestataires locaux travaillant sur rendez-vous.',
      summary:
        'Nous construisons des parcours de réservation pratiques pour les entreprises dont les clients ont besoin d’informations claires avant de choisir un créneau disponible.',
      audiences: [
        {
          title: 'Beauté et soins personnels',
          detail:
            'Aidez vos clients à comparer les soins, voir les prix et réserver directement avec un spécialiste ou un praticien.',
        },
        {
          title: 'Cabinets de santé et bien-être',
          detail:
            'Aidez les patients à comprendre une prestation, choisir un praticien et trouver un rendez-vous disponible en ligne.',
        },
        {
          title: 'Studios et prestataires de services locaux',
          detail:
            'Réduisez les échanges téléphoniques et les e-mails de coordination en reliant les pages de services directement aux disponibilités réelles.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'PARCOURS DE RÉSERVATION CLIENT',
        heading: 'Du choix d’une prestation à la confirmation',
        intro:
          'Chaque étape entre la lecture d’une prestation et la confirmation d’un créneau reste claire et adaptée au mobile pour éviter les abandons en cours de route.',
        items: [
          {
            title: '01 / Comparer prestations et prix',
            detail:
              'Les visiteurs examinent clairement les soins ou rendez-vous pour savoir quelle option convient avant d’ouvrir le calendrier.',
          },
          {
            title: '02 / Choisir un praticien et un horaire',
            detail:
              'Sélectionner un praticien ou un spécialiste (le cas échéant) et choisir un créneau disponible sur ordinateur ou mobile.',
          },
          {
            title: '03 / Saisir ses coordonnées et confirmer',
            detail:
              'Transmettre ses coordonnées dans une étape de réservation claire et recevoir la confirmation du rendez-vous.',
          },
        ],
      },
      {
        eyebrow: 'VUE PROPRIÉTAIRE ET ÉQUIPE',
        heading: 'Calendriers, équipe et rendez-vous alignés sur votre organisation',
        intro:
          'Avant de recommander une intégration, j’examine comment votre entreprise gère actuellement les rendez-vous, les disponibilités de l’équipe et les outils de calendrier existants.',
        items: [
          {
            title: 'Durées de prestation et règles de disponibilité',
            detail:
              'Configurer les types de rendez-vous et les plages horaires selon vos horaires d’ouverture et votre rythme de travail réels.',
          },
          {
            title: 'Calendriers d’équipe et de praticiens',
            detail:
              'Examiner comment les plannings individuels se connectent pour que les réservations soient correctement routées sans double réservation.',
          },
          {
            title: 'Intégration d’outils compatibles',
            detail:
              'Connecter proprement des outils de réservation compatibles à un site existant ou à un nouveau site de cabinet.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Échanges de coordination répétitifs',
        detail:
          'Réduire la coordination manuelle par téléphone et e-mail en offrant aux visiteurs un parcours de réservation autonome et clair.',
      },
      {
        title: 'Expérience de réservation fragmentée',
        detail:
          'Aligner directement les descriptions de prestations avec les actions de réservation pour que les clients ne se perdent pas avant de confirmer.',
      },
      {
        title: 'Compatibilité avec les outils existants',
        detail:
          'Examiner le fonctionnement de votre site et de vos outils de calendrier actuels avant de recommander une intégration.',
      },
    ],
    detailedDescription:
      'Nous concevons des pages de prestations claires associées à des parcours de réservation pratiques pour cabinets, studios, salons et prestataires locaux — en intégrant proprement des outils de réservation compatibles à votre site.',
    whatsIncludedTitle: 'Ce que comprend la mise en place',
    whatsIncluded: [
      'Examen de vos types de rendez-vous, calendriers d’équipe et processus de planification actuels',
      'Présentation claire des prestations directement liée aux actions de réservation',
      'Intégration de réservation adaptée au mobile et compatible avec votre site',
      'Révision du flux de confirmation et conseils pratiques de mise en place',
    ],
    priceAndTiming: {
      eyebrow: 'OPTIONS ET COÛTS',
      heading: 'Options de mise en place et prix indicatifs',
      rows: [
        {
          label: 'Option A — Ajouter la réservation à votre site actuel',
          value: 'Devis selon le périmètre',
          detail:
            'Les intégrations ciblées dans un site existant se situent généralement dans la partie basse de la fourchette indicative de CHF 500–7,000, sous réserve d’une vérification de compatibilité de votre site et de votre système de réservation.',
        },
        {
          label: 'Option B — Site vitrine + réservation en ligne (projet complet)',
          value: 'CHF 3,000–7,000',
          detail: 'Généralement 4 à 8 semaines lorsque le site est conçu ou refondu en même temps que la réservation.',
        },
        {
          label: 'Support continu et outils tiers',
          value: 'CHF 150–650 / mois (maintenance)',
          detail:
            'Plan de maintenance optionnel ; les éventuels abonnements à des logiciels de réservation tiers sont clarifiés dans le périmètre de votre projet.',
        },
      ],
      disclaimer:
        'Fourchettes indicatives uniquement, sans valeur de devis. La TVA, l’hébergement, les extensions payantes et les frais des outils de réservation tiers sont clarifiés dans le périmètre de votre projet.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: ['tcm-praxis-weissenberger-lu'],
    faqs: [
      {
        question: 'Pouvez-vous ajouter la réservation à mon site actuel ?',
        answer:
          'Oui, lorsque le site et le système de réservation sont compatibles. J’examine votre site et votre façon de prendre les réservations avant de recommander une intégration.',
      },
      {
        question: 'Combien de temps prend un site avec réservation ?',
        answer:
          'Un site vitrine avec réservation en ligne prend généralement 4 à 8 semaines, selon le périmètre, la disponibilité des contenus, les retours et les intégrations de calendrier.',
      },
      {
        question: 'Que se passe-t-il après ma prise de contact ?',
        answer:
          'Nous examinons votre demande, discutons de vos objectifs et recommandons les prochaines étapes avant tout engagement de votre part.',
      },
    ],
    draftNotes: [
      'Real booking-flow and owner calendar/staff screenshots pending from Mario.',
    ],
  },
  {
    id: 'e-commerce',
    slug: 'e-commerce',
    route: '/services/e-commerce/',
    number: '03',
    homeTitle: 'E-commerce',
    homeDescription:
      'Des boutiques en ligne sur mesure offrant une expérience fluide qui stimule les ventes.',
    overviewTitle: 'E-commerce',
    overviewDescription:
      'Offrez à vos clients un parcours clair, de la découverte du bon produit au paiement de leur commande.',
    overviewCta: 'Découvrir les boutiques en ligne',
    ctaLabel: 'Planifier votre boutique en ligne',
    formOptionLabel: 'E-commerce',
    tier: 'primary',
    heroSubtitle:
      'Des boutiques en ligne sur mesure, construites autour d’une découverte produit claire, d’un paiement mobile fluide et d’une gestion quotidienne des commandes pratique.',
    whoItSuits: {
      eyebrow: 'À QUI S’ADRESSE LA BOUTIQUE',
      heading: 'Pour les commerces qui vendent en ligne — ou se préparent à se développer.',
      summary:
        'Qu’il s’agisse de lancer une boutique dédiée ou de planifier une refonte en préparant l’ajout ultérieur d’une boutique, nous structurons la vitrine selon la façon dont vos clients achètent réellement.',
      audiences: [
        {
          title: 'Commerces et marques de produits',
          detail:
            'Aidez les clients à parcourir les catégories, comparer les produits et finaliser leurs achats facilement sur mobile comme sur ordinateur.',
        },
        {
          title: 'Entreprises évoluant par étapes',
          detail:
            'Commencez par une refonte claire préparée pour le e-commerce et ajoutez la boutique lorsque votre catalogue est prêt.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'EXPÉRIENCE EN MAGASIN EN LIGNE',
        heading: 'Page produit, panier et paiement',
        intro:
          'Chaque étape, de la navigation dans une catégorie au paiement, est conçue pour éviter les frictions mobiles et les distractions inutiles.',
        items: [
          {
            title: '01 / Pages produits claires',
            detail:
              'Organiser catégories, détails produits et prix pour que les clients confirment rapidement avoir trouvé le bon article.',
          },
          {
            title: '02 / Révision de panier simple',
            detail:
              'Permettre aux clients de vérifier quantités, options et détails de livraison sans perdre leur place.',
          },
          {
            title: '03 / Paiement adapté au mobile',
            detail:
              'Offrir un parcours ciblé du panier au paiement, conçu pour les petits écrans de téléphone comme pour l’ordinateur.',
          },
        ],
      },
      {
        eyebrow: 'GESTION DE LA BOUTIQUE',
        heading: 'Comment l’équipe gère produits et commandes',
        intro:
          'Votre boutique est configurée pour que vous et votre équipe gériez produits, prix et commandes entrantes sans dépendre d’un développeur pour les changements courants.',
        items: [
          {
            title: 'Gestion autonome des produits',
            detail:
              'Ajouter, mettre à jour ou archiver produits et descriptions via une interface de gestion structurée.',
          },
          {
            title: 'Flux de commandes et formation de passation',
            detail:
              'Examiner comment les commandes passent de la confirmation à l’expédition, avec une formation convenue pour que l’équipe gère les mises à jour en confiance.',
          },
        ],
      },
      {
        eyebrow: 'CONFIGURATION RÉGIONALE ET TECHNIQUE',
        heading: 'Paiement, livraison et langues',
        intro:
          'Les boutiques suisses et internationales nécessitent souvent des configurations de paiement, d’expédition et de langues clarifiées avant le développement.',
        items: [
          {
            title: 'Moyens de paiement pris en charge',
            detail:
              'Examiner et intégrer les configurations de paiement adaptées à vos clients et à votre région.',
          },
          {
            title: 'Règles de livraison et d’expédition',
            detail:
              'Configurer des zones d’expédition, tarifs ou options de retrait clairs, alignés sur votre traitement des commandes.',
          },
          {
            title: 'Options de boutique multilingue',
            detail:
              'Planifier proprement une structure de catalogue en allemand, français ou anglais lorsque la vente multilingue fait partie du périmètre.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Navigation produit confuse',
        detail:
          'Organiser catégories et détails produits pour que les clients trouvent ce qu’ils cherchent sans friction.',
      },
      {
        title: 'Abandons au paiement sur mobile',
        detail:
          'Créer un parcours clair et sans distraction, de la sélection du produit au panier puis au paiement.',
      },
      {
        title: 'Plans de croissance par étapes',
        detail:
          'Planifier une refonte en anticipant le e-commerce si vous préférez ajouter la boutique dans une phase ultérieure.',
      },
    ],
    detailedDescription:
      'Nous construisons des boutiques en ligne sur mesure adaptées à votre catalogue, vos moyens de paiement et votre organisation — ou préparons l’architecture de votre site pour qu’une boutique puisse être ajoutée proprement lorsque vous serez prêt.',
    whatsIncludedTitle: 'Périmètre e-commerce type',
    whatsIncluded: [
      'Structure de la boutique et planification des catégories de produits',
      'Pages produit, panier et paiement claires, conçues pour le mobile et l’ordinateur',
      'Intégration des configurations de paiement et d’expédition prises en charge',
      'Révision du flux de gestion des commandes et formation de passation convenue',
    ],
    priceAndTiming: {
      eyebrow: 'PÉRIMÈTRE ET PRIX INDICATIF',
      heading: 'Guide de budget pour un projet e-commerce',
      rows: [
        {
          label: 'E-commerce avancé / développement sur mesure (boutique complète)',
          value: 'CHF 7,000–12,000',
          detail: 'Généralement 8 à 12 semaines ou plus selon le catalogue, les langues et les règles de paiement/expédition.',
        },
        {
          label: 'Grande boutique / intégrations sur mesure',
          value: 'CHF 12,000–20,000',
          detail: 'Pour les catalogues plus importants ou les intégrations opérationnelles/CRM plus profondes.',
        },
      ],
      timingNote:
        'Les sites plus modestes préparés pour un e-commerce futur suivent les délais standards d’un site web (4 à 8 semaines). Les configurations e-commerce ciblées ou l’amélioration d’une boutique existante peuvent démarrer à partir de CHF 1,500 dans la fourchette indicative globale. Le calendrier exact est convenu avant le début du développement.',
      disclaimer:
        'Fourchettes indicatives uniquement, sans valeur de devis. La TVA, l’hébergement, les extensions payantes et les frais des prestataires de paiement/expédition sont clarifiés dans le périmètre de votre projet.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Puis-je commencer par une refonte et ajouter une boutique plus tard ?',
        answer:
          'Oui. Nous pouvons planifier la refonte en anticipant le e-commerce et ajouter la boutique lorsque vous êtes prêt. Je discute avec vous de la plateforme et de ce qu’il faut préparer.',
      },
      {
        question: 'Pourrai-je gérer mes produits moi-même ?',
        answer:
          'Oui. Nous pouvons fournir une interface de gestion de contenu et de produits avec une formation convenue pour que vous gériez les mises à jour en autonomie.',
      },
    ],
    draftNotes: [
      'Confirmed e-commerce portfolio screenshots and approved payment/shipping provider list pending from Mario.',
    ],
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    route: '/services/ai-automation/',
    number: '04',
    homeTitle: 'Automatisation IA',
    homeDescription:
      'Des flux de travail intelligents qui automatisent les tâches, améliorent l’efficacité et libèrent votre temps.',
    overviewTitle: 'IA et automatisation',
    overviewDescription:
      'Réduisez les tâches administratives répétitives en connectant votre site, vos formulaires et vos outils métier.',
    overviewCta: 'Découvrir l’automatisation',
    ctaLabel: 'Parlez à Mario d’une tâche que vous répétez',
    formOptionLabel: 'Automatisation IA',
    tier: 'secondary',
    heroSubtitle:
      'Connectez votre site web, vos formulaires de contact, vos outils de réservation et vos logiciels métier pour réduire en toute sécurité les tâches administratives répétitives.',
    whoItSuits: {
      eyebrow: 'TÂCHES RÉPÉTITIVES À SIMPLIFIER',
      heading: 'Une automatisation pratique, construite autour des tâches que votre équipe répète chaque semaine.',
      summary:
        'Nous examinons d’abord votre site, vos formulaires et vos outils métier actuels afin de ne proposer que des automatisations fiables et pratiques.',
      audiences: [
        {
          title: 'Gestion des demandes et des prospects',
          detail:
            'Transférez proprement les soumissions de formulaires vers votre boîte mail, votre CRM ou votre tableau de suivi au lieu de copier-coller manuellement.',
        },
        {
          title: 'Suivis de réservations et de paiements',
          detail:
            'Connectez les outils existants de réservation, de paiement et de notification pour que les mises à jour courantes restent synchronisées.',
        },
        {
          title: 'Étapes administratives répétitives',
          detail:
            'Identifiez les tâches manuelles récurrentes où des connexions sûres ou une préparation assistée par IA font gagner du temps sans retirer le contrôle humain.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'OUTILS ET VÉRIFICATION HUMAINE',
        heading: 'Outils examinés et points de contrôle humain',
        intro:
          'Chaque flux de travail commence par un examen technique de vos logiciels existants et définit clairement où le contrôle humain reste décisionnaire.',
        items: [
          {
            title: 'Les outils existants évalués d’abord',
            detail:
              'Nous examinons votre site, vos formulaires, vos outils de réservation, votre configuration de paiement, votre CRM et vos logiciels d’e-mail pour identifier ce qui peut être connecté en toute sécurité.',
          },
          {
            title: 'Contrôles humains intégrés au flux',
            detail:
              'Avant toute mise en production — et sur les résultats destinés aux clients — nous vérifions le comportement ensemble et convenons des points de relecture ou d’approbation humaine.',
          },
          {
            title: 'Documentation claire des flux',
            detail:
              'Vous recevez une documentation simple expliquant le fonctionnement des étapes connectées et comment les suspendre ou les ajuster.',
          },
        ],
      },
      {
        eyebrow: 'SUPPORT CONTINU',
        heading: 'Garder des flux connectés fiables après le lancement',
        intro:
          'Les outils et les API évoluant, un support technique continu aide à maintenir des intégrations fiables au fil de l’évolution de votre activité.',
        items: [
          {
            title: 'Surveillance et mises à jour après lancement',
            detail:
              'La maintenance continue optionnelle (CHF 150–650 / mois, selon le niveau de support convenu) couvre mises à jour, vérifications et dépannage.',
          },
          {
            title: 'Extension étape par étape',
            detail:
              'Commencez par un flux fiable et examinez des automatisations supplémentaires une fois la première connexion validée.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Copier-coller manuel entre outils',
        detail:
          'Transférer proprement les demandes, notifications et enregistrements entre votre site et vos logiciels métier existants.',
      },
      {
        title: 'Incertitude sur la pertinence de l’automatisation',
        detail:
          'Évaluer d’abord les outils existants de réservation, paiement, CRM et e-mail pour ne proposer que des flux pratiques et fiables.',
      },
      {
        title: 'Temps perdu en tâches administratives répétitives',
        detail:
          'Libérer le temps consacré aux étapes administratives routinières sans compliquer votre quotidien.',
      },
    ],
    detailedDescription:
      'Nous examinons votre site, vos formulaires et vos outils métier actuels pour identifier les tâches répétitives pouvant être connectées et automatisées en toute sécurité — en proposant des intégrations pratiques adaptées à votre façon de travailler.',
    whatsIncludedTitle: 'Ce qui est inclus',
    whatsIncluded: [
      'Audit technique de vos formulaires, outils de réservation, paiement, CRM et logiciels métier actuels',
      'Proposition de connexions sûres et pratiques et d’étapes assistées par IA',
      'Mise en œuvre et vérification des automatisations convenues',
      'Documentation claire du comportement des flux connectés et des points de contrôle humain',
    ],
    priceAndTiming: {
      eyebrow: 'COÛTS DE MISE EN PLACE ET DE FONCTIONNEMENT',
      heading: 'Guide de mise en place et coûts récurrents',
      rows: [
        {
          label: 'Développement sur mesure et automatisation IA',
          value: 'CHF 7,000–12,000',
          detail: 'Fourchette indicative pour les développements de flux sur mesure et les intégrations connectées.',
        },
        {
          label: 'Grand projet / intégrations complexes',
          value: 'CHF 12,000–20,000',
          detail: 'Pour les intégrations multi-systèmes entre site web, CRM, réservation et outils internes.',
        },
        {
          label: 'Support continu et frais d’outils tiers',
          value: 'CHF 150–650 / mois (support)',
          detail:
            'Plan de support optionnel ; les licences de logiciels tiers et les coûts d’utilisation d’API sont clarifiés dans le périmètre de votre projet.',
        },
      ],
      timingNote:
        'Les intégrations ciblées plus modestes sont évaluées individuellement après examen de vos outils actuels et peuvent démarrer à partir de CHF 1,500 dans la fourchette indicative globale.',
      disclaimer:
        'Fourchettes indicatives uniquement, sans valeur de devis. La TVA, les extensions payantes, les licences logicielles et les frais d’API tiers sont clarifiés dans le périmètre de votre projet.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'online-booking', 'maintenance'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Pouvez-vous aider avec l’automatisation IA et les intégrations ?',
        answer:
          'Oui. Nous pouvons examiner vos outils existants de réservation, paiement, CRM et gestion, puis proposer des intégrations et automatisations adaptées aux tâches que vous souhaitez améliorer.',
      },
      {
        question: 'Pouvez-vous automatiser des tâches pour mon entreprise ?',
        answer:
          'Oui. Je peux examiner votre site, vos formulaires et vos outils métier et proposer des moyens de réduire les tâches administratives répétitives, selon ce qui peut être connecté en toute sécurité.',
      },
    ],
    draftNotes: [
      'One approved worked start-to-finish automation example and confirmed tool/platform list pending from Mario.',
    ],
  },
  {
    id: 'maintenance',
    slug: 'website-care',
    route: '/services/website-care/',
    number: '05',
    homeTitle: 'Maintenance de site web',
    homeDescription:
      'Gardez votre site sécurisé, à jour et fiable grâce à un support technique continu.',
    overviewTitle: 'Maintenance et soin de site web',
    overviewDescription:
      'Obtenez de l’aide pour les mises à jour, sauvegardes, corrections et le support continu après le lancement.',
    overviewCta: 'Découvrir la maintenance',
    ctaLabel: 'Demander la maintenance',
    formOptionLabel: 'Maintenance de site web',
    tier: 'secondary',
    heroSubtitle:
      'Mises à jour continues, sauvegardes, vérifications techniques et support fiable pour que votre site reste sécurisé et performant — qu’il soit construit par Agence 25 ou repris après un examen initial.',
    whoItSuits: {
      eyebrow: 'À QUI CONVIENT LE PLAN',
      heading: 'Pour les sites que nous avons construits — et les sites existants construits ailleurs.',
      summary:
        'Il n’est pas nécessaire que votre site ait été construit par Agence 25 pour bénéficier d’un suivi technique continu. Pour les sites existants, nous commençons par une vérification technique rapide avant de convenir du support.',
      audiences: [
        {
          title: 'Sites Agence 25 après le lancement',
          detail:
            'Gardez votre nouveau site, votre intégration de réservation ou votre boutique à jour, sauvegardé et accompagné selon les conditions convenues.',
        },
        {
          title: 'Propriétaires de sites existants',
          detail:
            'Sous réserve d’un examen technique initial de la plateforme, des accès, des mises à jour et des sauvegardes, nous pouvons reprendre la maintenance de sites construits ailleurs.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'DOMAINES DE MAINTENANCE ESSENTIELS',
        heading: 'Mises à jour, sauvegardes, vérifications et corrections',
        intro:
          'Une maintenance technique régulière empêche que de petits conflits de logiciels ou d’extensions ne se transforment en interruption de service.',
        items: [
          {
            title: 'Mises à jour',
            detail:
              'Maintenir le cœur du site, les thèmes et les extensions à jour systématiquement avec des vérifications de compatibilité.',
          },
          {
            title: 'Sauvegardes',
            detail:
              'Superviser des sauvegardes régulières pour que votre site et vos contenus disposent d’un point de restauration fiable.',
          },
          {
            title: 'Vérifications techniques',
            detail:
              'Examiner la santé du site, la coordination avec l’hébergement et les parcours interactifs clés comme les formulaires et les liens de réservation.',
          },
          {
            title: 'Corrections et dépannage',
            detail:
              'Disposer d’un contact technique direct qui connaît déjà votre configuration lorsque quelque chose tombe en panne ou doit être ajusté.',
          },
        ],
      },
      {
        eyebrow: 'PROCESSUS DE SUPPORT',
        heading: 'Comment demander de l’aide',
        intro:
          'Pour une correction, une mise à jour ou une vérification technique, vous travaillez directement avec Mario plutôt qu’avec une file d’assistance anonyme.',
        items: [
          {
            title: '1. Examen technique initial (sites existants)',
            detail:
              'Si votre site a été construit ailleurs, nous inspectons d’abord la plateforme, l’accès à l’hébergement, les mises à jour et les sauvegardes pour ne rien négliger.',
          },
          {
            title: '2. Demande directe selon les conditions convenues',
            detail:
              'Envoyez votre mise à jour ou votre problème directement via notre canal de contact ; le périmètre et le traitement suivent le plan de support convenu avant le lancement ou la reprise.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Mises à jour logicielles et d’extensions négligées',
        detail:
          'Maintenir le cœur du site, les thèmes et les extensions systématiquement plutôt que d’attendre les pannes.',
      },
      {
        title: 'Incertitude lorsque quelque chose tombe en panne',
        detail:
          'Disposer d’un interlocuteur direct qui comprend votre site et peut investiguer les corrections proprement.',
      },
      {
        title: 'Reprise d’un site existant',
        detail:
          'Commencer par un examen technique de la plateforme, des accès et des sauvegardes, même si votre site a été construit ailleurs.',
      },
    ],
    detailedDescription:
      'Nous assurons la maintenance technique continue, les sauvegardes, la coordination avec l’hébergement, les mises à jour et le support — pour les sites construits par Agence 25 comme pour les sites existants examinés en vue d’une reprise.',
    whatsIncludedTitle: 'Ce que comprend la maintenance',
    whatsIncluded: [
      'Examen technique initial de la plateforme, de l’hébergement, des accès et des sauvegardes',
      'Mises à jour logicielles régulières et vérifications de compatibilité',
      'Supervision régulière des sauvegardes et dépannage technique',
      'Support continu direct aligné sur les conditions convenues',
    ],
    priceAndTiming: {
      eyebrow: 'PRIX MENSUEL ET PÉRIMÈTRE',
      heading: 'Guide mensuel et périmètre',
      rows: [
        {
          label: 'Forfaits mensuels de maintenance et support',
          value: 'CHF 150–650 / mois',
          detail:
            'Couvre la maintenance continue, la coordination avec l’hébergement, les mises à jour et le support technique selon le niveau convenu.',
        },
        {
          label: 'Examen initial (sites existants)',
          value: 'Confirmé avant le début',
          detail:
            'La plateforme, les accès, l’état des sauvegardes et la santé des mises à jour sont examinés avant de convenir des conditions de maintenance continue.',
        },
      ],
      disclaimer:
        'Fourchette indicative uniquement, sans valeur de devis. Les inclusions exactes, les délais de réponse, la TVA, l’hébergement et les frais d’extensions/licences payantes sont convenus par écrit avant le début du support.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'e-commerce', 'online-booking'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Pouvez-vous maintenir un site construit par quelqu’un d’autre ?',
        answer:
          'Oui, sous réserve d’un examen technique initial. Je vérifie la plateforme, les accès, les mises à jour et les sauvegardes avant de convenir du support nécessaire.',
      },
      {
        question: 'Proposez-vous un support après le lancement ?',
        answer:
          'Oui. Nous proposons maintenance continue, hébergement, mises à jour et support technique. Nous discutons et convenons du bon plan de support avant le lancement.',
      },
    ],
    draftNotes: [
      'Sample monthly report format and confirmed response-time SLAs pending from Mario.',
    ],
  },
];
