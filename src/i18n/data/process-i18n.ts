import { DetailedProcessStage, ProcessStep } from '../../data/process';

/**
 * French and Swiss Standard German translations of the process content —
 * pending owner review.
 */

export const HOME_PROCESS_STEPS_FR: ProcessStep[] = [
  {
    step: '01',
    title: 'Recherche',
    description:
      'Nous commençons par une première conversation pour comprendre vos objectifs, examiner les outils existants et définir le bon plan.',
    clientInput: 'Partagez vos objectifs et approuvez le périmètre et le calendrier.',
  },
  {
    step: '02',
    title: 'Conception',
    description:
      'Nous transformons vos objectifs en un design clair, moderne et centré sur l’utilisateur.',
    clientInput: 'Examinez le concept et donnez votre avis avant le développement.',
  },
  {
    step: '03',
    title: 'Développement',
    description:
      'Nous donnons vie au design avec un code propre, évolutif et performant.',
    clientInput: 'Testez la version de travail et vérifiez contenus et liens.',
  },
  {
    step: '04',
    title: 'Lancement',
    description:
      'Nous testons, affinons et lançons votre solution en toute confiance.',
    clientInput: 'Relecture finale et validation avant la mise en ligne.',
  },
  {
    step: '05',
    title: 'Croissance',
    description:
      'Nous assurons le bon fonctionnement de votre solution et l’accompagnons dans son évolution.',
    clientInput: 'Demandez des mises à jour et convenez des prochaines étapes selon votre plan de support.',
  },
];

export const ABOUT_COLLABORATION_STEPS_FR: ProcessStep[] = [
  {
    step: '01',
    title: 'Discutons',
    description:
      'Nous commençons par une conversation sur vos objectifs, idées et besoins. Je réponds à vos questions et vous aide à clarifier la meilleure voie à suivre.',
  },
  {
    step: '02',
    title: 'Examinez le concept',
    description:
      'Je crée un concept clair pour votre projet, incluant design, structure et approche. Vous l’examinez avant que je commence le développement.',
  },
  {
    step: '03',
    title: 'Donnez votre avis',
    description:
      'Partagez vos retours par commentaires, lors d’un appel ou dans une liste partagée. J’apporte les ajustements convenus avant de continuer.',
  },
  {
    step: '04',
    title: 'Développement et lancement',
    description:
      'Je donne vie au concept approuvé, je le teste et je lance le projet avec vous.',
  },
  {
    step: '05',
    title: 'Support continu',
    description:
      'Après le lancement, je reste disponible pour les questions, mises à jour et prochaines étapes selon les conditions de support convenues.',
  },
];

export const DETAILED_PROCESS_STAGES_FR: DetailedProcessStage[] = [
  {
    step: '01',
    title: 'Recherche et stratégie',
    summary:
      'Nous commençons par la réception du projet et la recherche pour comprendre votre entreprise, votre public, vos outils existants et vos objectifs avant de définir le plan.',
    clientExpectations: [
      'Conversation initiale sur vos objectifs, vos exigences et ce que les clients doivent pouvoir faire sur votre site',
      'Examen de tout site web, contenu, outil de réservation, paiement ou CRM existant',
      'Plan de projet clair, périmètre et calendrier convenus avant le début de la conception ou du développement',
    ],
    reviewAndApproval: 'Point de validation : vous examinez et approuvez le périmètre, la structure et le calendrier proposés.',
  },
  {
    step: '02',
    title: 'Conception et expérience',
    summary:
      'Nous traduisons vos objectifs et vos contenus en un concept de design clair, moderne et centré sur l’utilisateur, pour que vous voyiez la mise en page et le parcours utilisateur tôt.',
    clientExpectations: [
      'Hiérarchie de pages structurée et concept visuel centré sur l’utilisateur, adapté à votre entreprise',
      'Présentation claire de vos services, traitements ou produits avec des actions directes de passage à l’étape suivante',
      'Possibilité de donner votre avis par commentaires, lors d’un appel ou dans une liste partagée',
    ],
    reviewAndApproval: 'Point de relecture et validation : vous examinez le concept et approuvez les ajustements convenus avant le début du développement.',
  },
  {
    step: '03',
    title: 'Développement',
    summary:
      'Nous donnons vie au concept approuvé avec un code propre, évolutif et responsive, et nous intégrons les fonctionnalités convenues de réservation, e-commerce, CMS ou automatisation.',
    clientExpectations: [
      'Développement responsive testé sur mobile, tablette et ordinateur',
      'Intégration des fonctionnalités convenues comme la gestion de contenu, la réservation en ligne, les parcours de boutique ou les connexions de flux sécurisées',
      'Visibilité sur l’avancement pour que vous sachiez toujours ce qui suit',
    ],
    reviewAndApproval: 'Point de relecture : vous testez la version de travail et vérifiez contenus, liens et parcours interactifs.',
  },
  {
    step: '04',
    title: 'Tests et lancement',
    summary:
      'Nous effectuons des contrôles qualité sur les appareils, les formulaires et les états d’accessibilité, affinons les derniers détails et lançons votre solution en toute confiance.',
    clientExpectations: [
      'Assurance qualité sur les mises en page responsives, la navigation clavier et la validation des formulaires',
      'Formation CMS et passation optionnelles, convenues dans le périmètre de votre projet',
      'Lancement coordonné une fois les vérifications finales terminées',
    ],
    reviewAndApproval: 'Point de validation : validation finale avant la mise en ligne.',
  },
  {
    step: '05',
    title: 'Support et croissance',
    summary:
      'Après le lancement, nous restons disponibles pour les mises à jour, sauvegardes, le support technique et les améliorations futures au fil de l’évolution de votre entreprise.',
    clientExpectations: [
      'Maintenance continue, coordination avec l’hébergement, mises à jour et support technique selon les accords',
      'Mesure et examen des prochaines étapes lors de l’ajout de fonctionnalités (comme le e-commerce ou l’automatisation plus tard)',
      'Communication directe avec Mario selon les conditions de support convenues',
    ],
    reviewAndApproval: 'Examen continu : plan de support et améliorations futures convenus selon l’évolution de vos besoins.',
  },
];

export const HOME_PROCESS_STEPS_DE: ProcessStep[] = [
  {
    step: '01',
    title: 'Recherche',
    description:
      'Wir beginnen mit einem ersten Gespräch, um Ihre Ziele zu verstehen, bestehende Werkzeuge zu prüfen und den richtigen Plan zu definieren.',
    clientInput: 'Teilen Sie Ihre Ziele und genehmigen Sie Umfang und Zeitplan.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Wir übersetzen Ihre Ziele in ein klares, modernes und nutzerorientiertes Design.',
    clientInput: 'Prüfen Sie das Konzept und geben Sie Feedback, bevor die Entwicklung beginnt.',
  },
  {
    step: '03',
    title: 'Entwicklung',
    description:
      'Wir erwecken das Design mit sauberem, skalierbarem und leistungsstarkem Code zum Leben.',
    clientInput: 'Testen Sie die Arbeitsvorschau und prüfen Sie Inhalte und Links.',
  },
  {
    step: '04',
    title: 'Launch',
    description:
      'Wir testen, verfeinern und lancieren Ihre Lösung mit Zuversicht.',
    clientInput: 'Letzte Prüfung und Freigabe vor der Veröffentlichung.',
  },
  {
    step: '05',
    title: 'Wachstum',
    description:
      'Wir halten Ihre Lösung reibungslos am Laufen und helfen ihr, sich weiterzuentwickeln.',
    clientInput: 'Fordern Sie Aktualisierungen an und vereinbaren Sie nächste Schritte im Rahmen Ihres Betreuungsplans.',
  },
];

export const ABOUT_COLLABORATION_STEPS_DE: ProcessStep[] = [
  {
    step: '01',
    title: 'Sprechen wir',
    description:
      'Wir beginnen mit einem Gespräch über Ihre Ziele, Ideen und Bedürfnisse. Ich beantworte Ihre Fragen und helfe, den besten Weg zu klären.',
  },
  {
    step: '02',
    title: 'Konzept prüfen',
    description:
      'Ich erstelle ein klares Konzept für Ihr Projekt mit Design, Struktur und Ansatz. Sie prüfen es, bevor ich mit der Entwicklung beginne.',
  },
  {
    step: '03',
    title: 'Feedback geben',
    description:
      'Teilen Sie Feedback per Kommentar, in einem Gespräch oder in einer gemeinsamen Liste. Ich nehme die vereinbarten Anpassungen vor, bevor es weitergeht.',
  },
  {
    step: '04',
    title: 'Entwicklung und Launch',
    description:
      'Ich setze das genehmigte Konzept um, teste es und lanciere das Projekt mit Ihnen.',
  },
  {
    step: '05',
    title: 'Laufende Betreuung',
    description:
      'Nach dem Launch bin ich für Fragen, Aktualisierungen und nächste Schritte zu den vereinbarten Betreuungsbedingungen erreichbar.',
  },
];

export const DETAILED_PROCESS_STAGES_DE: DetailedProcessStage[] = [
  {
    step: '01',
    title: 'Recherche und Strategie',
    summary:
      'Wir beginnen mit der Projektaufnahme und Recherche, um Ihr Unternehmen, Ihr Publikum, bestehende Werkzeuge und Projektziele zu verstehen, bevor der Plan definiert wird.',
    clientExpectations: [
      'Erstgespräch über Ihre Ziele, Anforderungen und was Kunden auf Ihrer Website tun können müssen',
      'Überprüfung bestehender Website, Inhalte, Buchungs-, Zahlungs- oder CRM-Werkzeuge',
      'Klarer Projektplan, Umfang und vereinbarter Zeitplan vor Design oder Entwicklung',
    ],
    reviewAndApproval: 'Genehmigungspunkt: Sie prüfen und genehmigen den vorgeschlagenen Umfang, die Struktur und den Zeitplan.',
  },
  {
    step: '02',
    title: 'Design und Erlebnis',
    summary:
      'Wir übersetzen Ihre Ziele und Inhalte in ein klares, modernes, nutzerorientiertes Designkonzept, damit Sie Layout und Nutzerreise früh sehen.',
    clientExpectations: [
      'Strukturierte Seitenhierarchie und nutzerorientiertes visuelles Konzept, zugeschnitten auf Ihr Unternehmen',
      'Klare Präsentation Ihrer Leistungen, Behandlungen oder Produkte mit direkten Aktionen für den nächsten Schritt',
      'Möglichkeit, Feedback per Kommentar, Gespräch oder gemeinsamer Liste zu geben',
    ],
    reviewAndApproval: 'Prüfungs- und Genehmigungspunkt: Sie prüfen das Designkonzept und genehmigen die vereinbarten Anpassungen vor Beginn der Entwicklung.',
  },
  {
    step: '03',
    title: 'Entwicklung',
    summary:
      'Wir setzen das genehmigte Konzept mit sauberem, skalierbarem, responsivem Code um und integrieren die vereinbarten Buchungs-, E-Commerce-, CMS- oder Automatisierungsfunktionen.',
    clientExpectations: [
      'Responsive Umsetzung, getestet auf Mobile-, Tablet- und Desktop-Bildschirmgrössen',
      'Integration vereinbarter Funktionen wie Content-Management, Online-Buchung, Shop-Abläufe oder sichere Ablaufverbindungen',
      'Einblick in den Fortschritt, damit Sie immer wissen, was als Nächstes passiert',
    ],
    reviewAndApproval: 'Prüfungspunkt: Sie testen die Arbeitsvorschau und prüfen Inhalte, Links und interaktive Abläufe.',
  },
  {
    step: '04',
    title: 'Testing und Launch',
    summary:
      'Wir führen Qualitätsprüfungen über Geräte, Formulare und Barrierefreiheitszustände durch, verfeinern die letzten Details und lancieren Ihre Lösung mit Zuversicht.',
    clientExpectations: [
      'Qualitätssicherung über responsive Layouts, Tastaturnavigation und Formularvalidierung',
      'Optionale CMS-Schulung und Übergabe, wie im Projektumfang vereinbart',
      'Koordinierter Launch nach Abschluss der letzten Prüfungen',
    ],
    reviewAndApproval: 'Genehmigungspunkt: Letzte Freigabe vor der Veröffentlichung.',
  },
  {
    step: '05',
    title: 'Betreuung und Wachstum',
    summary:
      'Nach dem Launch bleiben wir für Aktualisierungen, Backups, technische Betreuung und künftige Verbesserungen erreichbar, während sich Ihr Unternehmen weiterentwickelt.',
    clientExpectations: [
      'Laufende Wartung, Hosting-Koordination, Aktualisierungen und technische Betreuung, soweit vereinbart',
      'Messung und Überprüfung der nächsten Schritte beim Ausbau von Funktionen (etwa späterer E-Commerce oder Automatisierung)',
      'Direkte Kommunikation mit Mario zu den vereinbarten Betreuungsbedingungen',
    ],
    reviewAndApproval: 'Laufende Überprüfung: Betreuungsplan und künftige Erweiterungen werden je nach Entwicklung Ihrer Bedürfnisse vereinbart.',
  },
];
