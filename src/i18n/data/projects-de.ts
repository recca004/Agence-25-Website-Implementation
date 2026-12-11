import { ProjectItem } from '../../data/projects';

/**
 * Swiss Standard German translation of the case-study catalog — pending
 * owner review. Client names, facts and evidence statuses are identical to
 * the English master; only visible copy is translated.
 */
export const PROJECTS_DE: ProjectItem[] = [
  {
    id: 'tcm',
    slug: 'tcm-praxis-weissenberger-lu',
    route: '/work/tcm-praxis-weissenberger-lu/',
    title: 'TCM Praxis Weissenberger-Lu',
    subtitle: 'Gesundheit und Wellness / Online-Buchung',
    industry: 'Gesundheit und Wellness',
    client: 'TCM Praxis Weissenberger-Lu',
    location: 'Zürich-Seebach',
    image: '/images/projects/tcm-praxis-weissenberger-lu.webp',
    imageAlt:
      'Startseite der Website von TCM Praxis Weissenberger-Lu mit deutscher Behandlungseinführung, grünen Buchungsschaltflächen, Sprachumschalter und Foto des Wartezimmers der Praxis.',
    scopeSummary:
      'Zweisprachige Praxis-Website auf Deutsch und Englisch mit strukturierten Behandlungsinformationen und integriertem Online-Buchungseinstieg.',
    roleSummary:
      'Website-Gestaltung, zweisprachige Seitenstruktur auf Deutsch und Englisch und Integration des Online-Buchungseinstiegs.',
    deliverables: [
      'Zweisprachige Praxis-Website auf Deutsch und Englisch',
      'Strukturierte Behandlungsinformationen und Erstbesuchsanleitung',
      'Direkte Online-Buchungsaktionen in Navigationsleiste und Hero',
    ],
    businessChallenge:
      'Patientinnen und Patienten in Zürich-Seebach sollen die verfügbaren TCM-Behandlungen auf Deutsch oder Englisch schnell verstehen und ohne Reibung zur Terminbuchung gelangen.',
    solutionProvided:
      'Eine zweisprachige Praxis-Website auf Deutsch und Englisch, in der Behandlungsinformationen, Erstbesuchsanleitung und der Online-Buchungseinstieg einen verbundenen Weg bilden: Besucher können sich über eine Behandlung informieren und direkt von der Navigationsleiste oder dem Hero aus zur Terminbuchung übergehen.',
    visitorCapabilities: [
      'TCM-Behandlungen und Erstbesuchsanleitung über die Hauptnavigation einsehen',
      'Über den Sprachumschalter in der Kopfzeile zwischen Deutsch (DE) und Englisch (EN) wechseln',
      'Den Online-Terminbuchungsablauf direkt von der Navigationsleiste oder dem Hero aus öffnen',
    ],
    confirmedServices: ['web-design', 'online-booking'],
    missingNotes: [
      'Detailed case study narrative and approved patient booking-flow screenshots pending owner review.',
      'Measurement plan preserved internally in docs/V1.10-EVIDENCE-ACCESSIBILITY-AI-RESEARCH.md; no public measurement messaging.',
    ],
    designDecision: {
      context: 'TCM Praxis Weissenberger-Lu — Zürich',
      decision:
        'Behandlungsinformationen und die Buchungsaktion stehen im Zentrum der fertigen Website und geben Patienten einen klaren nächsten Schritt.',
      intendedBenefit:
        'Klarere Behandlungsinformationen und ein direkter Weg zur Buchung ohne unnötige Reibung.',
      points: [
        {
          title: 'Klarere Behandlungswege',
          detail: 'Patienten erreichen Therapien und Erstbesuchsanleitung direkt über die Kopfzeile.',
        },
        {
          title: 'Direkte Buchungsaktion',
          detail: 'Die wichtigsten Buchungsschaltflächen bleiben in Navigationsleiste und Hero sichtbar.',
        },
        {
          title: 'Zweisprachiger Zugang DE / EN',
          detail: 'Der Sprachwechsel sitzt klar neben dem Hauptaufruf zur Buchung.',
        },
      ],
    },
  },
  {
    id: 'samaritains',
    slug: 'samaritains-fribourg',
    route: '/work/samaritains-fribourg/',
    title: 'Samaritains Fribourg',
    subtitle: 'Ausbildung und Notfalldienste / Informationswebsite',
    industry: 'Ausbildung und Notfalldienste',
    client: 'Samaritains Fribourg',
    location: 'Fribourg',
    image: '/images/projects/samaritains-fribourg.webp',
    imageAlt:
      'Screenshot der Website der Samaritains Fribourg mit Foto einer Erste-Hilfe-Ausbildung, französischer Schlagzeile Chacun·e peut sauver une vie und roter Online-Anmeldeschaltfläche.',
    scopeSummary:
      'Informations- und Kursverzeichnis-Website mit Erste-Hilfe-Ausbildung, AED-Ressourcen und direkter Online-Kursanmeldung.',
    roleSummary:
      'Website-Gestaltung und Informationsarchitektur für Erste-Hilfe-Kurse, AED-Ressourcen und Zugang zur Online-Anmeldung.',
    deliverables: [
      'Strukturiertes französischsprachiges Kursverzeichnis und Informationswebsite',
      'Getrennte Bereiche für Erste-Hilfe-Kurse, Defibrillatoren und medizinisch-sanitäre Dienste',
      'Kontraststarker Einstieg zur Online-Kursanmeldung im Hero',
    ],
    businessChallenge:
      'Erste-Hilfe-Ausbildung, AED-Ressourcen und medizinisch-sanitäre Dienste klar auf Französisch präsentieren und interessierten Teilnehmenden einen direkten Weg zur Online-Kursanmeldung bieten.',
    solutionProvided:
      'Eine strukturierte französischsprachige Informationswebsite, die Erste-Hilfe-Kurse, Defibrillator-Ressourcen und medizinisch-sanitäre Dienste in getrennte Bereiche gliedert — mit einer kontraststarken Online-Anmeldeaktion direkt neben der Einführung auf der Startseite.',
    visitorCapabilities: [
      'Erste-Hilfe-Kurse, Defibrillator-Ressourcen (AED) und medizinisch-sanitäre Dienste auf Französisch durchsehen',
      'Der direkten Online-Anmeldeaktion folgen, die der Einführung auf der Startseite zugeordnet ist',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Original business brief, challenge details, and confirmation of registration-system scope pending owner review.',
    ],
    designDecision: {
      context: 'Samaritains Fribourg — Erste Hilfe und Ausbildung',
      decision:
        'Kursinformationen und der Anmeldeeinstieg sind auf der fertigen Website direkt von der Startseite aus sichtbar, damit Besucher die Ausbildung finden und wissen, wie sie sich anmelden.',
      intendedBenefit:
        'Sofortige Sichtbarkeit der Erste-Hilfe-Kurse und ein unkomplizierter Anmeldeeinstieg.',
      points: [
        {
          title: 'Strukturierte Kursnavigation',
          detail: 'Erste-Hilfe-Kurse, Defibrillatoren und medizinisch-sanitäre Dienste sauber getrennt.',
        },
        {
          title: 'Gut sichtbare Anmeldeaktion',
          detail: 'Kontraststarke Anmeldeschaltfläche direkt der Hero-Botschaft zugeordnet.',
        },
        {
          title: 'Zugänglicher französischer Text',
          detail: 'Klare, einfache Einführungstexte für interessierte Teilnehmende.',
        },
      ],
    },
  },
  {
    id: 'lia-noble',
    slug: 'lia-noble',
    route: '/work/lia-noble/',
    title: 'Lia Noble',
    subtitle: 'Blog und kreative Inhalte / Persönliche Website',
    industry: 'Blog und kreative Inhalte',
    client: 'Lia Noble',
    image: '/images/projects/lia-noble.webp',
    imageAlt:
      'Screenshot der persönlichen Website von Lia Noble mit rosa Hintergrund und illustrierten visuellen Karten für Ma bio, Blog, Librairie und Coffee.',
    scopeSummary:
      'Personal-Brand-Website, die Biografie, Blogtexte, Buchpräsentation und Leserkontaktpunkte in einem illustrierten visuellen Menü organisiert.',
    roleSummary:
      'Gestaltung und Layout der persönlichen Website für Biografie, Blogtexte, Buchpräsentation und Leserkontaktpunkte.',
    deliverables: [
      'Personal-Brand-Website mit illustrierter visueller Kartennavigation',
      'Eigene Wege für Biografie, Blog, Buchpräsentation und Leserunterstützung',
    ],
    businessChallenge:
      'Biografie, Blogtexte, Buchpräsentation und Leserkontaktpunkte in einer persönlichen Website vereinen, die Besucher ohne Suchen nutzen können.',
    solutionProvided:
      'Eine Personal-Brand-Website rund um ein illustriertes visuales Kartenmenü, das Biografie, Blog, Buchpräsentation und Leserunterstützung von einem einzigen Einstiegspunkt aus eigene klare Wege gibt.',
    visitorCapabilities: [
      'Die Bereiche Ma bio, Blog, Librairie und Coffee direkt über das visuelle Kartenmenü erkunden',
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
    subtitle: 'Tierzucht / Präsentationswebsite',
    industry: 'Tierzucht',
    client: 'Écrin du félin',
    image: '/images/projects/ecrin-du-felin.webp',
    imageAlt:
      'Präsentationswebsite Écrin du félin mit einem Kätzchen auf dunklem Stoff, französischem Einführungstext, Sprachmenü und grüner Schaltfläche Notre histoire.',
    scopeSummary:
      'Mehrsprachige Präsentationswebsite für eine familiäre Maine-Coon- und Norwegische-Waldkatzen-Zucht mit Rassennavigation und Zugang zur Geschichte.',
    roleSummary:
      'Gestaltung der mehrsprachigen Präsentationswebsite mit Einführung der Zucht, Rassennavigation und Zugang zur Geschichte.',
    deliverables: [
      'Mehrsprachige Präsentationswebsite mit Sprachmenü in der oberen Leiste',
      'Rassepräsentation für Maine Coon und Norwegische Waldkatzen sowie Zugang zur Geschichte der Zucht',
    ],
    businessChallenge:
      'Eine Familienzucht und ihre Maine-Coon- und Norwegischen Waldkatzen Besuchern in mehr als einer Sprache vorstellen.',
    solutionProvided:
      'Eine mehrsprachige Präsentationswebsite mit Sprachmenü in der oberen Leiste, eigenen Rassepräsentationen und direktem Zugang zur Geschichte der Zucht ab der Einführung.',
    visitorCapabilities: [
      'Die Sprache der Website über das obere Sprachmenü wechseln',
      'Die Einführung der Zucht lesen und zu Notre histoire und den Rassenseiten navigieren',
    ],
    confirmedServices: ['web-design'],
    missingNotes: [
      'Documented business challenge, design rationale, and full service breakdown pending owner input.',
      'No branding or e-commerce services claimed without confirmation.',
    ],
  },
];
