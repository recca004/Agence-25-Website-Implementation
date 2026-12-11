import { FaqItem, PriceGuideRow } from '../../data/faq';

/**
 * French and Swiss Standard German translations of the FAQ and price-guide
 * content — pending owner review. Price ranges are identical across
 * languages; only the copy is translated.
 */

export const GUIDE_PRICES_FR: PriceGuideRow[] = [
  { type: 'Petit site web', range: 'CHF 1,000–3,000' },
  { type: 'Site vitrine / réservation en ligne', range: 'CHF 500–7,000' },
  { type: 'E-commerce avancé / sur mesure / IA', range: 'CHF 1,500–12,000' },
  { type: 'Grand projet / intégrations', range: 'CHF 5,000–20,000' },
  { type: 'Maintenance mensuelle continue', range: 'CHF 150–650 / month' },
];

export const HOME_FAQ_FR: FaqItem[] = [
  {
    id: 'cost',
    question: 'Combien coûte un site web ?',
    icon: 'layers',
    answer:
      'À titre indicatif, les petits sites web se situent entre CHF 1,000–3,000. Les sites vitrines et systèmes de réservation entre CHF 500–7,000. L’e-commerce avancé, le développement sur mesure et les projets IA entre CHF 1,500–12,000. Les grands projets et intégrations complexes entre CHF 5,000–20,000. Les budgets plus modestes peuvent couvrir une configuration ciblée, une intégration ou l’amélioration d’un site existant plutôt qu’une création complète. Nous établissons un devis selon vos besoins et le périmètre convenu.',
    priceGuide: GUIDE_PRICES_FR,
    note: 'Fourchettes indicatives uniquement, sans valeur de devis. La TVA, l’hébergement, les extensions payantes et les frais tiers sont clarifiés dans le périmètre de votre projet.',
  },
  {
    id: 'timeline',
    question: 'Combien de temps prend un projet ?',
    icon: 'clock',
    answer:
      'Un petit site web peut prendre 2 à 4 semaines, un site vitrine 4 à 8 semaines et un projet complexe 8 à 12 semaines ou plus. Nous convenons du calendrier avant le début du développement. Le délai peut évoluer selon le périmètre, la disponibilité des contenus, les retours et les intégrations.',
  },
  {
    id: 'support',
    question: 'Proposez-vous un support après le lancement ?',
    icon: 'headset',
    answer:
      'Oui. Nous proposons maintenance continue, hébergement, mises à jour et support technique. Les forfaits mensuels peuvent se situer entre CHF 150 et 650 selon le niveau de support. Nous discutons du bon plan de support avant le lancement.',
  },
  {
    id: 'redesign',
    question: 'Pouvez-vous refaire mon site existant ?',
    icon: 'refresh',
    answer:
      'Oui. Nous examinons votre site actuel, vos contenus et vos objectifs avant de planifier la refonte. Nous discutons des parties à conserver, améliorer ou remplacer.',
  },
  {
    id: 'business-size',
    question: 'Travaillez-vous avec des petites entreprises ou seulement de grands clients ?',
    icon: 'building',
    answer:
      'Nous travaillons avec des petites et moyennes entreprises et pouvons également prendre en charge de plus grands projets lorsque le périmètre et les exigences correspondent bien.',
  },
  {
    id: 'ai-automation',
    question: 'Pouvez-vous aider avec l’automatisation IA et les intégrations ?',
    icon: 'sparkles',
    answer:
      'Oui. Nous pouvons examiner vos outils existants de réservation, paiement, CRM et gestion, puis proposer des intégrations et automatisations adaptées aux tâches que vous souhaitez améliorer.',
  },
  {
    id: 'self-manage',
    question: 'Pourrai-je gérer mon site moi-même ?',
    icon: 'settings',
    answer:
      'Oui. Nous pouvons fournir un système de gestion de contenu et une formation pour que vous gériez votre site en autonomie. Le niveau de formation et d’accès est convenu dans le cadre de votre projet.',
  },
  {
    id: 'next-steps',
    question: 'Que se passe-t-il après ma prise de contact ?',
    icon: 'send',
    answer:
      'Nous examinons votre demande, discutons de vos objectifs et recommandons les prochaines étapes avant tout engagement de votre part.',
  },
];

export const SERVICES_HELP_FAQ_FR: FaqItem[] = [
  {
    id: 'add-booking',
    question: 'Pouvez-vous ajouter la réservation à mon site actuel ?',
    icon: 'calendar',
    answer:
      'Oui, lorsque le site et le système de réservation sont compatibles. J’examine votre site et votre façon de prendre les réservations avant de recommander une intégration.',
  },
  {
    id: 'redesign-then-shop',
    question: 'Puis-je commencer par une refonte et ajouter une boutique plus tard ?',
    icon: 'layers',
    answer:
      'Oui. Nous pouvons planifier la refonte en anticipant le e-commerce et ajouter la boutique lorsque vous êtes prêt. Je discute avec vous de la plateforme et de ce qu’il faut préparer.',
  },
  {
    id: 'maintain-existing',
    question: 'Pouvez-vous maintenir un site construit par quelqu’un d’autre ?',
    icon: 'laptop',
    answer:
      'Oui, sous réserve d’un examen technique initial. Je vérifie la plateforme, les accès, les mises à jour et les sauvegardes avant de convenir du support nécessaire.',
  },
  {
    id: 'automate-tasks',
    question: 'Pouvez-vous automatiser des tâches pour mon entreprise ?',
    icon: 'sparkles',
    answer:
      'Oui. Je peux examiner votre site, vos formulaires et vos outils métier et proposer des moyens de réduire les tâches administratives répétitives, selon ce qui peut être connecté en toute sécurité.',
  },
];

export const GUIDE_PRICES_DE: PriceGuideRow[] = [
  { type: 'Kleine Website', range: 'CHF 1,000–3,000' },
  { type: 'Business-Website / Online-Buchung', range: 'CHF 500–7,000' },
  { type: 'Fortgeschrittener E-Commerce / individuell / KI', range: 'CHF 1,500–12,000' },
  { type: 'Grosses Projekt / Integrationen', range: 'CHF 5,000–20,000' },
  { type: 'Laufende monatliche Betreuung', range: 'CHF 150–650 / month' },
];

export const HOME_FAQ_DE: FaqItem[] = [
  {
    id: 'cost',
    question: 'Was kostet eine Website?',
    icon: 'layers',
    answer:
      'Als Orientierung: Kleinere Websites liegen bei CHF 1,000–3,000. Business-Websites und Buchungssysteme bei CHF 500–7,000. Fortgeschrittener E-Commerce, individuelle Entwicklung und KI-Projekte bei CHF 1,500–12,000. Grössere Projekte und komplexe Integrationen bei CHF 5,000–20,000. Kleinere Budgets können eine gezielte Einrichtung, eine Integration oder Verbesserungen einer bestehenden Website abdecken statt einer kompletten Neuerstellung. Wir erstellen eine Projektofferte auf Grundlage Ihrer Bedürfnisse und des vereinbarten Umfangs.',
    priceGuide: GUIDE_PRICES_DE,
    note: 'Nur Richtwerte, keine verbindliche Offerte. MwSt., Hosting, kostenpflichtige Plugins und Drittanbietergebühren werden im Projektumfang geklärt.',
  },
  {
    id: 'timeline',
    question: 'Wie lange dauert ein Projekt?',
    icon: 'clock',
    answer:
      'Eine kleinere Website kann 2–4 Wochen dauern, eine Business-Website 4–8 Wochen und ein komplexes Projekt 8–12 Wochen oder mehr. Wir vereinbaren den Zeitplan vor Beginn der Entwicklung. Die Dauer kann sich mit Umfang, Verfügbarkeit der Inhalte, Feedback und Integrationen ändern.',
  },
  {
    id: 'support',
    question: 'Bieten Sie Betreuung nach dem Launch an?',
    icon: 'headset',
    answer:
      'Ja. Wir bieten laufende Wartung, Hosting, Aktualisierungen und technische Betreuung. Monatliche Betreuungspakete können zwischen CHF 150 und 650 liegen, je nach Betreuungsniveau. Wir besprechen den passenden Betreuungsplan vor dem Launch.',
  },
  {
    id: 'redesign',
    question: 'Können Sie meine bestehende Website neu gestalten?',
    icon: 'refresh',
    answer:
      'Ja. Wir prüfen Ihre aktuelle Website, Ihre Inhalte und Geschäftsziele, bevor wir das Redesign planen. Wir besprechen, welche Teile behalten, verbessert oder ersetzt werden sollen.',
  },
  {
    id: 'business-size',
    question: 'Arbeiten Sie mit kleinen Unternehmen oder nur mit grösseren Kunden?',
    icon: 'building',
    answer:
      'Wir arbeiten mit kleinen und mittleren Unternehmen und können auch grössere Projekte übernehmen, wenn Umfang und Anforderungen gut passen.',
  },
  {
    id: 'ai-automation',
    question: 'Können Sie bei KI-Automatisierung und Integrationen helfen?',
    icon: 'sparkles',
    answer:
      'Ja. Wir können Ihre bestehenden Buchungs-, Zahlungs-, CRM- und Geschäftswerkzeuge prüfen und passende Integrationen und Automatisierungen für die Aufgaben vorschlagen, die Sie verbessern möchten.',
  },
  {
    id: 'self-manage',
    question: 'Kann ich meine Website selbst verwalten?',
    icon: 'settings',
    answer:
      'Ja. Wir können ein Content-Management-System und eine Schulung bereitstellen, damit Sie Ihre Website selbständig verwalten können. Umfang der Schulung und Zugänge werden im Rahmen Ihres Projekts vereinbart.',
  },
  {
    id: 'next-steps',
    question: 'Was passiert nach meiner Kontaktaufnahme?',
    icon: 'send',
    answer:
      'Wir prüfen Ihre Anfrage, besprechen Ihre Ziele und empfehlen die nächsten Schritte, bevor Sie eine Verpflichtung eingehen.',
  },
];

export const SERVICES_HELP_FAQ_DE: FaqItem[] = [
  {
    id: 'add-booking',
    question: 'Können Sie Buchung in meine bestehende Website einbinden?',
    icon: 'calendar',
    answer:
      'Ja, sofern Website und Buchungssystem kompatibel sind. Ich prüfe Ihre Website und Ihre Art der Terminvergabe, bevor ich eine Integration empfehle.',
  },
  {
    id: 'redesign-then-shop',
    question: 'Kann ich mit einem Redesign starten und den Shop später ergänzen?',
    icon: 'layers',
    answer:
      'Ja. Wir können das Redesign mit Blick auf künftigen E-Commerce planen und den Shop ergänzen, wenn Sie bereit sind. Ich bespreche mit Ihnen die Plattform und was zuerst vorbereitet werden muss.',
  },
  {
    id: 'maintain-existing',
    question: 'Können Sie eine Website warten, die jemand anders gebaut hat?',
    icon: 'laptop',
    answer:
      'Ja, vorbehaltlich einer ersten technischen Prüfung. Ich prüfe Plattform, Zugänge, Aktualisierungen und Backups, bevor die nötige Betreuung vereinbart wird.',
  },
  {
    id: 'automate-tasks',
    question: 'Können Sie Aufgaben für mein Unternehmen automatisieren?',
    icon: 'sparkles',
    answer:
      'Ja. Ich kann Ihre Website, Formulare und Geschäftswerkzeuge prüfen und Wege vorschlagen, wiederkehrende Administrationsaufgaben zu reduzieren — je nachdem, was sicher verbunden werden kann.',
  },
];
