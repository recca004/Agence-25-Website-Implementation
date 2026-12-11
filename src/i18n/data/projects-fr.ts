import { ProjectItem } from '../../data/projects';

/**
 * French translation of the case-study catalog — pending owner review.
 * Client names, facts and evidence statuses are identical to the English
 * master; only visible copy is translated. Internal missingNotes stay in
 * English because they are never rendered publicly.
 */
export const PROJECTS_FR: ProjectItem[] = [
  {
    id: 'tcm',
    slug: 'tcm-praxis-weissenberger-lu',
    route: '/work/tcm-praxis-weissenberger-lu/',
    title: 'TCM Praxis Weissenberger-Lu',
    subtitle: 'Santé et bien-être / Réservation en ligne',
    industry: 'Santé et bien-être',
    client: 'TCM Praxis Weissenberger-Lu',
    location: 'Zürich-Seebach',
    image: '/images/projects/tcm-praxis-weissenberger-lu.webp',
    imageAlt:
      'Page d’accueil du site de TCM Praxis Weissenberger-Lu présentant l’introduction des traitements en allemand, des boutons de réservation verts, un sélecteur de langue et une photo de la salle d’attente du cabinet.',
    scopeSummary:
      'Site de cabinet bilingue allemand et anglais avec informations structurées sur les traitements et un point d’entrée de réservation en ligne intégré.',
    roleSummary:
      'Conception du site, structure de pages bilingue allemand et anglais, et intégration du point d’entrée de réservation en ligne.',
    deliverables: [
      'Site de cabinet bilingue allemand et anglais',
      'Informations structurées sur les traitements et guide de première visite',
      'Actions de réservation en ligne directes dans la barre de navigation et le héros',
    ],
    businessChallenge:
      'Aider les patientes et patients de Zürich-Seebach à comprendre rapidement les traitements MTC disponibles en allemand ou en anglais et à accéder à la réservation de rendez-vous sans friction.',
    solutionProvided:
      'Un site de cabinet bilingue allemand et anglais dans lequel les informations sur les traitements, le guide de première visite et le point d’entrée de réservation en ligne forment un parcours connecté : les visiteurs peuvent lire la description d’un traitement et passer directement à la réservation depuis la barre de navigation ou le héros.',
    visitorCapabilities: [
      'Consulter les traitements MTC et le guide de première visite depuis la navigation principale',
      'Basculer entre l’allemand (DE) et l’anglais (EN) via le sélecteur de langue de l’en-tête',
      'Ouvrir le parcours de réservation de rendez-vous directement depuis la barre de navigation ou le héros',
    ],
    confirmedServices: ['web-design', 'online-booking'],
    missingNotes: [
      'Detailed case study narrative and approved patient booking-flow screenshots pending owner review.',
      'Measurement plan preserved internally in docs/V1.10-EVIDENCE-ACCESSIBILITY-AI-RESEARCH.md; no public measurement messaging.',
    ],
    designDecision: {
      context: 'TCM Praxis Weissenberger-Lu — Zurich',
      decision:
        'Les informations sur les traitements et l’action de réservation sont au centre du site fini, offrant aux patients une prochaine étape claire.',
      intendedBenefit:
        'Des informations de traitement plus claires et un accès direct à la réservation sans friction inutile.',
      points: [
        {
          title: 'Parcours de traitement plus clairs',
          detail: 'Les patients accèdent aux thérapies et au guide de première visite directement depuis l’en-tête.',
        },
        {
          title: 'Action de réservation directe',
          detail: 'Les boutons de réservation principaux restent visibles dans la barre de navigation et le héros.',
        },
        {
          title: 'Accès bilingue DE / EN',
          detail: 'Le sélecteur de langue se trouve clairement à côté de l’appel à l’action de réservation.',
        },
      ],
    },
  },
  {
    id: 'samaritains',
    slug: 'samaritains-fribourg',
    route: '/work/samaritains-fribourg/',
    title: 'Samaritains Fribourg',
    subtitle: 'Formation et services d’urgence / Site d’information',
    industry: 'Formation et services d’urgence',
    client: 'Samaritains Fribourg',
    location: 'Fribourg',
    image: '/images/projects/samaritains-fribourg.webp',
    imageAlt:
      'Capture d’écran du site des Samaritains Fribourg montrant une photo de formation aux premiers secours, le titre français Chacun·e peut sauver une vie et un bouton rouge d’inscription en ligne.',
    scopeSummary:
      'Site d’information et annuaire de cours mettant en avant la formation aux premiers secours, les ressources AED et l’inscription en ligne directe aux cours.',
    roleSummary:
      'Conception du site et architecture de l’information organisant les cours de premiers secours, les ressources AED et l’accès à l’inscription en ligne.',
    deliverables: [
      'Annuaire de cours structuré en français et site d’information',
      'Sections séparées pour les cours de premiers secours, les défibrillateurs et les services médico-sanitaires',
      'Point d’entrée d’inscription en ligne à contraste élevé dans le héros',
    ],
    businessChallenge:
      'Présenter clairement en français la formation aux premiers secours, les ressources AED et les services médico-sanitaires, et offrir aux futurs participants un accès direct à l’inscription en ligne.',
    solutionProvided:
      'Un site d’information structuré en français qui sépare les cours de premiers secours, les ressources de défibrillateurs et les services médico-sanitaires en sections distinctes, avec une action d’inscription en ligne à contraste élevé placée directement à côté de l’introduction de la page d’accueil.',
    visitorCapabilities: [
      'Parcourir les cours de premiers secours, les ressources défibrillateurs (AED) et les services médico-sanitaires en français',
      'Suivre l’action d’inscription en ligne directe associée à l’introduction de la page d’accueil',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Original business brief, challenge details, and confirmation of registration-system scope pending owner review.',
    ],
    designDecision: {
      context: 'Samaritains Fribourg — Premiers secours et formation',
      decision:
        'Les informations sur les cours et le point d’entrée d’inscription sont visibles directement depuis la page d’accueil du site fini, pour que les visiteurs trouvent la formation et sachent comment s’inscrire.',
      intendedBenefit:
        'Visibilité immédiate des cours de premiers secours et un point d’entrée d’inscription simple.',
      points: [
        {
          title: 'Navigation de cours structurée',
          detail: 'Cours de premiers secours, défibrillateurs et services médico-sanitaires clairement séparés.',
        },
        {
          title: 'Action d’inscription bien visible',
          detail: 'Bouton d’inscription à contraste élevé directement associé au message du héros.',
        },
        {
          title: 'Texte français accessible',
          detail: 'Texte d’introduction simple et clair guidant les futurs participants.',
        },
      ],
    },
  },
  {
    id: 'lia-noble',
    slug: 'lia-noble',
    route: '/work/lia-noble/',
    title: 'Lia Noble',
    subtitle: 'Blog et contenu créatif / Site personnel',
    industry: 'Blog et contenu créatif',
    client: 'Lia Noble',
    image: '/images/projects/lia-noble.webp',
    imageAlt:
      'Capture d’écran du site personnel de Lia Noble avec fond rose et cartes visuelles illustrées pour Ma bio, Blog, Librairie et Coffee.',
    scopeSummary:
      'Site de marque personnelle organisant biographie, articles de blog, vitrine de livres et points de contact lecteurs dans un menu visuel illustré.',
    roleSummary:
      'Conception et mise en page du site personnel organisant biographie, articles de blog, vitrine de livres et points de contact lecteurs.',
    deliverables: [
      'Site de marque personnelle avec navigation par cartes visuelles illustrées',
      'Parcours dédiés pour la biographie, le blog, la vitrine de livres et le soutien des lecteurs',
    ],
    businessChallenge:
      'Réunir biographie, articles de blog, vitrine de livres et points de contact lecteurs dans un seul site personnel que les visiteurs peuvent parcourir sans chercher.',
    solutionProvided:
      'Un site de marque personnelle organisé autour d’un menu de cartes visuelles illustrées, offrant à la biographie, au blog, à la vitrine de livres et au soutien des lecteurs leurs propres parcours clairs depuis un point d’entrée unique.',
    visitorCapabilities: [
      'Explorer les sections Ma bio, Blog, Librairie et Coffee directement depuis le menu de cartes visuelles',
    ],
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
    subtitle: 'Élevage animal / Site vitrine',
    industry: 'Élevage animal',
    client: 'Écrin du félin',
    image: '/images/projects/ecrin-du-felin.webp',
    imageAlt:
      'Site vitrine Écrin du félin présentant un chaton sur tissu sombre, un texte d’introduction en français, un menu de langues et un bouton vert Notre histoire.',
    scopeSummary:
      'Site vitrine multilingue présentant un élevage familial de Maine Coon et de Chats des forêts norvégiennes avec navigation par race et accès à l’histoire.',
    roleSummary:
      'Conception du site vitrine multilingue présentant l’introduction de l’élevage, la navigation par race et l’accès à l’histoire.',
    deliverables: [
      'Site vitrine multilingue avec menu de langues dans la barre supérieure',
      'Présentation des races Maine Coon et Chat des forêts norvégiennes et accès à l’histoire de l’élevage',
    ],
    businessChallenge:
      'Présenter un élevage familial et ses chats Maine Coon et Chats des forêts norvégiennes aux visiteurs dans plus d’une langue.',
    solutionProvided:
      'Un site vitrine multilingue avec menu de langues dans la barre supérieure, des présentations de races dédiées et un accès direct à l’histoire de l’élevage depuis l’introduction.',
    visitorCapabilities: [
      'Changer la langue du site depuis le menu de langues supérieur',
      'Lire l’introduction de l’élevage et naviguer vers Notre histoire et les pages des races',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Documented business challenge, design rationale, and full service breakdown pending owner input.',
      'No branding or e-commerce services claimed without confirmation.',
    ],
  },
];
