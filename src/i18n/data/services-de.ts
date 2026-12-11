import { ServiceItem } from '../../data/services';

/**
 * Swiss Standard German translation of the services catalog — pending owner
 * review. Identifiers, slugs, routes, prices and confirmed facts are
 * identical to the English master; only visible copy is translated.
 */
export const SERVICES_DE: ServiceItem[] = [
  {
    id: 'web-design',
    slug: 'web-design',
    route: '/services/web-design/',
    number: '01',
    homeTitle: 'Webdesign',
    homeDescription:
      'Leistungsstarke Websites, die Ihr Unternehmen präsentieren und Besucher überzeugen.',
    overviewTitle: 'Webdesign und Redesign',
    overviewDescription:
      'Helfen Sie Kunden zu verstehen, was Sie anbieten, und den nächsten Schritt zu machen — vom ersten Besuch bis zur Anfrage.',
    overviewCta: 'Webdesign entdecken',
    ctaLabel: 'Über Ihre Website sprechen',
    formOptionLabel: 'Webdesign',
    tier: 'primary',
    heroSubtitle:
      'Klare Struktur, modernes Design und responsive Leistung für Unternehmen, die eine neue Website lancieren oder eine bestehende verbessern.',
    whoItSuits: {
      eyebrow: 'NEUE WEBSITE ODER REDESIGN',
      heading: 'Gebaut für Unternehmen, die eine klare, verlässliche Online-Präsenz brauchen.',
      summary:
        'Ob erster Auftritt oder Redesign einer veralteten Website: Wir prüfen Ihre aktuelle Website, Ihre Inhalte und Ihre Geschäftsziele, bevor wir entscheiden, was behalten, verbessert oder ersetzt wird.',
      audiences: [
        {
          title: 'Lokale Dienstleistungsbetriebe',
          detail:
            'Kunden können Leistungen und Einsatzgebiet prüfen, bisherige Arbeiten ansehen und unkompliziert eine Offerte anfragen.',
        },
        {
          title: 'Praxen und unabhängige Spezialisten',
          detail:
            'Präsentieren Sie Behandlungen, Leistungen und mehrsprachige Informationen klar, damit Besucher wissen, was der nächste Schritt ist.',
        },
        {
          title: 'Bestehende Websites, bereit für ein Redesign',
          detail:
            'Veraltete Seiten neu strukturieren, mobile Lesbarkeit verbessern und künftige Buchungs- oder E-Commerce-Erweiterungen vorbereiten.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'BESUCHERREISE',
        heading: 'Was Besucher auf der Website tun können müssen',
        intro:
          'Jede Seite ist um die praktischen Schritte aufgebaut, die Ihre Kunden unternehmen, wenn sie Kontakt aufnehmen, buchen oder eine Offerte anfragen möchten.',
        items: [
          {
            title: 'Ihr Angebot schnell verstehen',
            detail:
              'In wenigen Sekunden sehen, was Sie tun, wem Sie helfen und wo Sie tätig sind — auf Desktop und Mobile.',
          },
          {
            title: 'Leistungen, Einsatzgebiet und Referenzen prüfen',
            detail:
              'Leistungen klar vergleichen, echte Beispiele ansehen und vor der Kontaktaufnahme Vertrauen aufbauen.',
          },
          {
            title: 'Den nächsten Schritt einfach machen',
            detail:
              'Klare Wege für Anfrage, Offerte oder Buchung auf den zentralen Seiten — ohne nach Kontaktdaten suchen zu müssen.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Veraltete oder unklare Präsentation',
        detail:
          'Seiten so strukturieren, dass potenzielle Kunden sofort sehen, was Sie anbieten und wie sie Sie kontaktieren oder buchen können.',
      },
      {
        title: 'Mangelhafte mobile Lesbarkeit',
        detail:
          'Responsive Layouts entwerfen, die auf Mobile, Tablet und Desktop getestet sind — ohne gequetschten Text oder defekte Navigation.',
      },
      {
        title: 'Schwierige Pflege der Inhalte',
        detail:
          'Übersichtliche Content-Management-Optionen und vereinbarte Schulung, damit Sie Routineaktualisierungen selbständig vornehmen können.',
      },
    ],
    detailedDescription:
      'Ob neue Unternehmenspräsenz oder Redesign einer bestehenden Website: Wir prüfen Ziele, Inhalte und Kundenreise, bevor wir eine schnelle, wartbare Website gestalten und entwickeln.',
    whatsIncludedTitle: 'Was das Projekt umfasst',
    whatsIncluded: [
      'Analyse Ihrer Ziele, Zielgruppe und bestehenden Website (bei Redesigns)',
      'Strukturierte Seitenhierarchie und nutzerorientiertes visuelles Design',
      'Responsives Front-End und sauberer, skalierbarer Code',
      'Klare Wege für Anfragen oder nächste Schritte auf zentralen Seiten',
      'Optionales Content-Management, vereinbarte Schulung und mehrsprachige Umsetzung (DE / FR / EN) je nach Umfang',
    ],
    priceAndTiming: {
      eyebrow: 'PREISORIENTIERUNG UND DAUER',
      heading: 'Richtpreise und zeitliche Faktoren',
      rows: [
        {
          label: 'Kleine Website',
          value: 'CHF 1,000–3,000',
          detail: 'In der Regel 2–4 Wochen, abhängig von Verfügbarkeit der Inhalte und Umfang.',
        },
        {
          label: 'Business-Website (komplette Erstellung oder Redesign)',
          value: 'CHF 3,000–7,000',
          detail: 'In der Regel 4–8 Wochen inklusive strukturierter Leistungsseiten und Korrekturrunden.',
        },
        {
          label: 'Komplexe oder individuelle Integrationen',
          value: 'CHF 7,000–20,000',
          detail: 'In der Regel 8–12 Wochen oder mehr bei grösseren Projekten mit mehreren Teilen.',
        },
      ],
      timingNote:
        'Gezielte Verbesserungen oder Ergänzungen einer bestehenden Website werden individuell bewertet und können unterhalb dieser Richtwerte für komplette Projekte liegen. Der Zeitplan wird vor Beginn der Entwicklung vereinbart und kann sich mit Umfang, Verfügbarkeit der Inhalte, Feedback und Integrationen ändern.',
      disclaimer:
        'Nur Richtwerte, keine verbindliche Offerte. MwSt., Hosting, kostenpflichtige Plugins und Drittanbietergebühren werden im Projektumfang geklärt.',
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
        question: 'Können Sie meine bestehende Website neu gestalten?',
        answer:
          'Ja. Wir prüfen Ihre aktuelle Website, Ihre Inhalte und Geschäftsziele, bevor wir das Redesign planen, und besprechen, welche Teile behalten, verbessert oder ersetzt werden sollen.',
      },
      {
        question: 'Kann ich meine Website selbst verwalten?',
        answer:
          'Ja. Wir können ein Content-Management-System und eine Schulung bereitstellen, damit Sie Ihre Website selbständig verwalten können — wie im Projektumfang vereinbart.',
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
    homeTitle: 'Online-Buchung',
    homeDescription:
      'Einfache und effiziente Buchungslösungen, die Zeit sparen und Ihren Betrieb entlasten.',
    overviewTitle: 'Online-Buchung',
    overviewDescription:
      'Kunden wählen eine Leistung und buchen einen verfügbaren Termin direkt vom Telefon aus.',
    overviewCta: 'Online-Buchung entdecken',
    ctaLabel: 'Über Ihre Buchungslösung sprechen',
    formOptionLabel: 'Online-Buchung',
    tier: 'primary',
    heroSubtitle:
      'Machen Sie es Kunden und Patienten einfach, Leistungen zu vergleichen, falls nötig eine Fachperson zu wählen und von jedem Gerät aus online zu buchen.',
    whoItSuits: {
      eyebrow: 'FÜR WEN ES PASST',
      heading: 'Entwickelt für Praxen, Salons und lokale Anbieter mit Terminbetrieb.',
      summary:
        'Wir bauen praktische Online-Buchungsabläufe für Unternehmen, deren Kunden klare Informationen zur Behandlung oder Leistung brauchen, bevor sie einen freien Termin wählen.',
      audiences: [
        {
          title: 'Beauty und Körperpflege',
          detail:
            'Kunden können Behandlungen vergleichen, Preise sehen und direkt bei einer Fachperson buchen.',
        },
        {
          title: 'Gesundheits- und Wellnesspraxen',
          detail:
            'Patienten verstehen die Leistung, wählen eine Fachperson und finden online einen verfügbaren Termin.',
        },
        {
          title: 'Studios und lokale Dienstleister',
          detail:
            'Weniger Hin und Her per Telefon und E-Mail: Leistungsseiten verlinken direkt auf die reale Verfügbarkeit.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'BUCHUNGSABLAUF FÜR KUNDEN',
        heading: 'Von der Leistungswahl bis zur Bestätigung',
        intro:
          'Jeder Schritt zwischen dem Lesen einer Leistung und der Bestätigung eines Termins bleibt klar und mobilfreundlich, damit Besucher nicht abbrechen.',
        items: [
          {
            title: '01 / Leistungen und Preise vergleichen',
            detail:
              'Besucher prüfen Behandlungen oder Termine übersichtlich, damit sie vor dem Öffnen des Kalenders wissen, welche Option passt.',
          },
          {
            title: '02 / Fachperson und Zeit wählen',
            detail:
              'Fachperson wählen (wo zutreffend) und einen verfügbaren Termin auf Desktop oder Mobile auswählen.',
          },
          {
            title: '03 / Angaben eingeben und bestätigen',
            detail:
              'Kontaktdaten in einem klaren Buchungsschritt übermitteln und die Terminbestätigung erhalten.',
          },
        ],
      },
      {
        eyebrow: 'SICHT FÜR INHABER UND TEAM',
        heading: 'Kalender, Team und Termine im Einklang mit Ihrem Arbeitsalltag',
        intro:
          'Bevor ich eine Integration empfehle, prüfe ich, wie Ihr Betrieb Termine, Teamverfügbarkeit und bestehende Kalenderwerkzeuge heute verwaltet.',
        items: [
          {
            title: 'Leistungsdauern und Verfügbarkeitsregeln',
            detail:
              'Terminarten und Zeitfenster passend zu Ihren tatsächlichen Öffnungszeiten und Ihrem Arbeitsrhythmus konfigurieren.',
          },
          {
            title: 'Team- und Fachpersonenkalender',
            detail:
              'Prüfen, wie individuelle Teampläne und Kalender verbunden werden, damit Buchungen sauber und ohne Doppelbuchungen eingehen.',
          },
          {
            title: 'Integration kompatibler Werkzeuge',
            detail:
              'Kompatible Buchungswerkzeuge sauber in eine bestehende oder eine neu gestaltete Praxis-Website einbinden.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Hin und Her bei der Terminplanung',
        detail:
          'Manuelle Koordination per Telefon und E-Mail reduzieren, indem Besucher einen klaren Selbstbedienungs-Buchungsweg erhalten.',
      },
      {
        title: 'Zerrissenes Buchungserlebnis',
        detail:
          'Leistungsbeschreibungen direkt mit Buchungsaktionen verknüpfen, damit Kunden vor der Bestätigung nicht verloren gehen.',
      },
      {
        title: 'Kompatibilität mit bestehenden Werkzeugen',
        detail:
          'Zuerst prüfen, wie Ihre aktuelle Website und Ihre Kalenderwerkzeuge funktionieren, bevor eine Integration empfohlen wird.',
      },
    ],
    detailedDescription:
      'Wir gestalten klare Leistungsseiten mit praktischen Online-Buchungsabläufen für Praxen, Studios, Salons und lokale Dienstleister — und binden kompatible Buchungswerkzeuge sauber in Ihre Website ein.',
    whatsIncludedTitle: 'Was die Einrichtung umfasst',
    whatsIncluded: [
      'Überprüfung Ihrer aktuellen Terminarten, Teamkalender und Planungsabläufe',
      'Klare Leistungsdarstellung, direkt mit Buchungsaktionen verknüpft',
      'Mobilfreundliche Buchungsintegration, kompatibel mit Ihrer Website',
      'Überprüfung des Bestätigungsablaufs und praktische Einrichtungsbegleitung',
    ],
    priceAndTiming: {
      eyebrow: 'OPTIONEN UND KOSTEN',
      heading: 'Einrichtungsoptionen und Richtpreise',
      rows: [
        {
          label: 'Option A — Buchung in Ihre bestehende Website einbinden',
          value: 'Offerte nach Umfang',
          detail:
            'Gezielte Buchungseinrichtungen oder Integrationen in eine bestehende Website liegen typischerweise im unteren Bereich der Richtwerte von CHF 500–7,000, vorbehaltlich einer Kompatibilitätsprüfung Ihrer Website und Ihres Buchungssystems.',
        },
        {
          label: 'Option B — Business-Website + Online-Buchung (komplettes Projekt)',
          value: 'CHF 3,000–7,000',
          detail: 'In der Regel 4–8 Wochen, wenn die Website zusammen mit der Buchung gestaltet oder neu gestaltet wird.',
        },
        {
          label: 'Laufende Betreuung und Drittwerkzeuge',
          value: 'CHF 150–650 / Monat (Betreuung)',
          detail:
            'Optionaler Betreuungsplan; allfällige Abonnements für externe Buchungssoftware werden im Projektumfang geklärt.',
        },
      ],
      disclaimer:
        'Nur Richtwerte, keine verbindliche Offerte. MwSt., Hosting, kostenpflichtige Plugins und Gebühren externer Buchungswerkzeuge werden im Projektumfang geklärt.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: ['tcm-praxis-weissenberger-lu'],
    faqs: [
      {
        question: 'Können Sie Buchung in meine bestehende Website einbinden?',
        answer:
          'Ja, sofern Website und Buchungssystem kompatibel sind. Ich prüfe Ihre Website und Ihre Art der Terminvergabe, bevor ich eine Integration empfehle.',
      },
      {
        question: 'Wie lange dauert eine Website mit Buchung?',
        answer:
          'Eine Business-Website mit Online-Buchung dauert in der Regel 4–8 Wochen, abhängig von Umfang, Verfügbarkeit der Inhalte, Feedback und Kalenderintegrationen.',
      },
      {
        question: 'Was passiert nach meiner Kontaktaufnahme?',
        answer:
          'Wir prüfen Ihre Anfrage, besprechen Ihre Ziele und empfehlen die nächsten Schritte, bevor Sie eine Verpflichtung eingehen.',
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
    homeTitle: 'E-Commerce',
    homeDescription:
      'Massgeschneiderte Online-Shops mit nahtlosem Erlebnis, die den Verkauf fördern.',
    overviewTitle: 'E-Commerce',
    overviewDescription:
      'Geben Sie Käufern einen klaren Weg vom richtigen Produkt bis zur Bezahlung ihrer Bestellung.',
    overviewCta: 'Online-Shops entdecken',
    ctaLabel: 'Ihren Online-Shop planen',
    formOptionLabel: 'E-Commerce',
    tier: 'primary',
    heroSubtitle:
      'Massgeschneiderte Online-Shops — aufgebaut um klare Produktfindung, reibungslosen mobilen Checkout und praktische tägliche Auftragsverwaltung.',
    whoItSuits: {
      eyebrow: 'FÜR WEN DER SHOP IST',
      heading: 'Für Handelsbetriebe, die online verkaufen — oder sich auf Wachstum vorbereiten.',
      summary:
        'Ob dedizierter Online-Shop oder zunächst ein Redesign mit späterer Shop-Erweiterung: Wir strukturieren die Verkaufsfläche danach, wie Ihre Kunden tatsächlich einkaufen.',
      audiences: [
        {
          title: 'Detailhandel und Produktmarken',
          detail:
            'Käufer können Kategorien durchstöbern, Produkte vergleichen und Käufe auf Mobile und Desktop sauber abschliessen.',
        },
        {
          title: 'Unternehmen mit schrittweisem Ausbau',
          detail:
            'Starten Sie mit einem klaren Redesign, das für künftigen E-Commerce vorbereitet ist, und fügen Sie den Shop hinzu, wenn Ihr Katalog bereit ist.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'ERLEBNIS IM SHOP',
        heading: 'Produktseite, Warenkorb und Checkout',
        intro:
          'Jeder Schritt vom Stöbern in einer Kategorie bis zur Bezahlung ist so gestaltet, dass mobile Reibung und unnötige Ablenkung vermieden werden.',
        items: [
          {
            title: '01 / Klare Produktseiten',
            detail:
              'Kategorien, Produktdetails und Preise so organisieren, dass Käufer schnell bestätigen können, das richtige Produkt gefunden zu haben.',
          },
          {
            title: '02 / Übersichtliche Warenkorbprüfung',
            detail:
              'Kunden können Mengen, Optionen und Lieferdetails prüfen, ohne ihren Platz zu verlieren.',
          },
          {
            title: '03 / Mobilfreundlicher Checkout',
            detail:
              'Ein fokussierter Weg vom Warenkorb zur Bezahlung — gezielt für kleine Telefonbildschirme ebenso wie für Desktop gestaltet.',
          },
        ],
      },
      {
        eyebrow: 'SHOP-BETRIEB',
        heading: 'Wie das Team Produkte und Bestellungen verwaltet',
        intro:
          'Ihr Shop wird so eingerichtet, dass Sie und Ihr Team Produkte, Preise und eingehende Bestellungen organisiert halten können, ohne für Routineänderungen auf eine Entwicklerin oder einen Entwickler angewiesen zu sein.',
        items: [
          {
            title: 'Selbständige Produktverwaltung',
            detail:
              'Produkte und Beschreibungen über eine strukturierte Verwaltung hinzufügen, aktualisieren oder archivieren.',
          },
          {
            title: 'Bestellablauf und Übergabeschulung',
            detail:
              'Prüfen, wie Bestellungen von der Bestätigung zur Auslieferung gelangen, inklusive vereinbarter Schulung, damit das Team Aktualisierungen sicher verwaltet.',
          },
        ],
      },
      {
        eyebrow: 'REGIONALE UND TECHNISCHE KONFIGURATION',
        heading: 'Zahlung, Lieferung und Sprachen',
        intro:
          'Schweizer und internationale Shops benötigen oft spezifische Zahlungs-, Versand- und Sprachkonfigurationen, die vor Baubeginn geklärt werden.',
        items: [
          {
            title: 'Unterstützte Zahlungsmethoden',
            detail:
              'Zahlungskonfigurationen passend zu Ihren Kunden und Ihrer Region prüfen und integrieren.',
          },
          {
            title: 'Liefer- und Versandregeln',
            detail:
              'Klare Versandzonen, Tarife oder Abholoptionen konfigurieren — abgestimmt auf Ihre Auftragsabwicklung.',
          },
          {
            title: 'Mehrsprachige Shop-Optionen',
            detail:
              'Katalogstrukturen auf Deutsch, Französisch oder Englisch sauber planen, wenn mehrsprachiger Verkauf zum Umfang gehört.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Verwirrende Produktnavigation',
        detail:
          'Kategorien und Produktdetails so organisieren, dass Käufer ohne Reibung finden, was sie brauchen.',
      },
      {
        title: 'Abbrüche im mobilen Checkout',
        detail:
          'Einen klaren, ablenkungsfreien Weg von der Produktauswahl über den Warenkorb bis zur Zahlung schaffen.',
      },
      {
        title: 'Wachstumspläne in Etappen',
        detail:
          'Ein Redesign mit Blick auf künftigen E-Commerce planen, wenn Sie den Shop lieber in einer späteren Etappe ergänzen.',
      },
    ],
    detailedDescription:
      'Wir bauen massgeschneiderte Online-Shops, abgestimmt auf Ihren Katalog, Ihre Zahlungsmethoden und Ihre Abläufe — oder bereiten Ihre Website-Architektur so vor, dass ein Online-Shop sauber ergänzt werden kann, sobald Sie bereit sind.',
    whatsIncludedTitle: 'Typischer E-Commerce-Umfang',
    whatsIncluded: [
      'Shop-Struktur und Planung der Produktkategorien',
      'Klare Produkt-, Warenkorb- und Checkout-Seiten für Mobile und Desktop',
      'Integration unterstützter Zahlungs- und Versandkonfigurationen',
      'Überprüfung der Auftragsverwaltung und vereinbarte Übergabeschulung für das Team',
    ],
    priceAndTiming: {
      eyebrow: 'UMFANG UND RICHTPREIS',
      heading: 'Budgetorientierung für E-Commerce-Projekte',
      rows: [
        {
          label: 'Fortgeschrittener E-Commerce / individuelle Entwicklung (kompletter Shop)',
          value: 'CHF 7,000–12,000',
          detail: 'In der Regel 8–12 Wochen oder mehr, abhängig von Katalog, Sprachen und Zahlungs-/Versandregeln.',
        },
        {
          label: 'Grosser Shop / individuelle Integrationen',
          value: 'CHF 12,000–20,000',
          detail: 'Für grössere Kataloge oder tiefere operative/CRM-Integrationen.',
        },
      ],
      timingNote:
        'Kleinere Etappen-Websites mit Vorbereitung auf künftigen E-Commerce folgen den üblichen Website-Zeitplänen (4–8 Wochen). Gezielte E-Commerce-Einrichtungen oder Verbesserungen eines bestehenden Shops können ab CHF 1,500 innerhalb der Gesamtrichtwerte beginnen. Der genaue Zeitplan wird vor Baubeginn vereinbart.',
      disclaimer:
        'Nur Richtwerte, keine verbindliche Offerte. MwSt., Hosting, kostenpflichtige Plugins und Gebühren der Zahlungs-/Versandanbieter werden im Projektumfang geklärt.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'ai-automation', 'maintenance'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Kann ich mit einem Redesign starten und den Shop später ergänzen?',
        answer:
          'Ja. Wir können das Redesign mit Blick auf künftigen E-Commerce planen und den Shop ergänzen, wenn Sie bereit sind. Ich bespreche mit Ihnen die Plattform und was zuerst vorbereitet werden muss.',
      },
      {
        question: 'Kann ich Produkte selbst verwalten?',
        answer:
          'Ja. Wir können eine Inhalts- und Produktverwaltung mit vereinbarter Schulung bereitstellen, damit Sie Aktualisierungen selbständig vornehmen können.',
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
    homeTitle: 'KI-Automatisierung',
    homeDescription:
      'Intelligente Abläufe, die Aufgaben automatisieren, die Effizienz steigern und Ihre Zeit freigeben.',
    overviewTitle: 'KI und Automatisierung',
    overviewDescription:
      'Reduzieren Sie wiederkehrende Administrationsarbeit, indem Sie Website, Formulare und Geschäftswerkzeuge verbinden.',
    overviewCta: 'Automatisierung entdecken',
    ctaLabel: 'Erzählen Sie Mario von einer Aufgabe, die Sie wiederholen',
    formOptionLabel: 'KI-Automatisierung',
    tier: 'secondary',
    heroSubtitle:
      'Verbinden Sie Ihre Website, Anfrageformulare, Buchungswerkzeuge und Geschäftssoftware, um wiederkehrende manuelle Administration sicher zu reduzieren.',
    whoItSuits: {
      eyebrow: 'WIEDERKEHRENDE AUFGABEN VEREINFACHEN',
      heading: 'Praktische Automatisierung rund um Aufgaben, die Ihr Team jede Woche wiederholt.',
      summary:
        'Wir prüfen zuerst Ihre aktuelle Website, Formulare und Geschäftswerkzeuge, damit nur verlässliche, praktische Automatisierungen vorgeschlagen werden.',
      audiences: [
        {
          title: 'Umgang mit Anfragen und Interessenten',
          detail:
            'Formularübermittlungen sauber in Posteingang, CRM oder Übersichtstabelle leiten — statt manuellem Kopieren und Einfügen.',
        },
        {
          title: 'Nachverfolgung von Buchungen und Zahlungen',
          detail:
            'Bestehende Buchungs-, Zahlungs- und Benachrichtigungswerkzeuge verbinden, damit Routineaktualisierungen synchron bleiben.',
        },
        {
          title: 'Wiederkehrende Administrationsschritte',
          detail:
            'Manuelle Routineaufgaben identifizieren, bei denen sichere Verbindungen oder KI-gestützte Vorbereitung Zeit sparen, ohne menschliche Kontrolle zu entfernen.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'WERKZEUGE UND MENSCHLICHE PRÜFUNG',
        heading: 'Geprüfte Werkzeuge und wo ein Mensch die Arbeit kontrolliert',
        intro:
          'Jeder Ablauf beginnt mit einer technischen Prüfung Ihrer bestehenden Software und definiert klar, wo menschliche Kontrolle bestehen bleibt.',
        items: [
          {
            title: 'Bestehende Werkzeuge zuerst bewertet',
            detail:
              'Wir prüfen Ihre Website, Anfrageformulare, Buchungswerkzeuge, Zahlungskonfiguration, CRM und E-Mail-Software, um zu sehen, was sicher verbunden werden kann.',
          },
          {
            title: 'Menschliche Prüfung im Ablauf verankert',
            detail:
              'Vor jeder Inbetriebnahme — und bei kundenseitigen Ergebnissen — prüfen wir das Verhalten gemeinsam und vereinbaren, wo eine Person Ergebnisse kontrolliert oder freigibt.',
          },
          {
            title: 'Klare Ablaufdokumentation',
            detail:
              'Sie erhalten eine verständliche Dokumentation, die erklärt, wie verbundene Schritte laufen und wie sie pausiert oder angepasst werden.',
          },
        ],
      },
      {
        eyebrow: 'LAUFENDE BETREUUNG',
        heading: 'Verbundene Abläufe nach dem Launch verlässlich halten',
        intro:
          'Weil sich Werkzeuge und APIs weiterentwickeln, hilft laufende technische Betreuung, Integrationen verlässlich zu halten, während sich Ihr Geschäft ändert.',
        items: [
          {
            title: 'Überwachung und Aktualisierungen nach dem Launch',
            detail:
              'Optionale laufende Wartung (CHF 150–650 / Monat, je nach vereinbartem Betreuungsniveau) deckt Aktualisierungen, Prüfungen und Fehlerbehebung ab.',
          },
          {
            title: 'Schrittweiser Ausbau',
            detail:
              'Beginnen Sie mit einem verlässlichen Ablauf und prüfen Sie weitere Automatisierungen später, sobald sich die erste Verbindung bewährt hat.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Manuelles Kopieren und Einfügen zwischen Werkzeugen',
        detail:
          'Anfragedetails, Benachrichtigungen und Einträge sauber zwischen Ihrer Website und bestehender Geschäftssoftware übertragen.',
      },
      {
        title: 'Unsicherheit über den Nutzen von Automatisierung',
        detail:
          'Zuerst bestehende Buchungs-, Zahlungs-, CRM- und E-Mail-Werkzeuge bewerten, damit nur praktische, verlässliche Abläufe vorgeschlagen werden.',
      },
      {
        title: 'Zeitverlust durch wiederkehrende Administration',
        detail:
          'Zeit freigeben, die für administrative Routine draufgeht — ohne Ihren Arbeitsalltag zu verkomplizieren.',
      },
    ],
    detailedDescription:
      'Wir prüfen Ihre aktuelle Website, Formulare und Geschäftswerkzeuge, um wiederkehrende Aufgaben zu identifizieren, die sicher verbunden und automatisiert werden können — und schlagen praktische Integrationen passend zu Ihrem tatsächlichen Arbeitsablauf vor.',
    whatsIncludedTitle: 'Was enthalten ist',
    whatsIncluded: [
      'Technische Prüfung Ihrer aktuellen Formulare, Buchungs-, Zahlungs-, CRM- und Geschäftswerkzeuge',
      'Vorschlag sicherer, praktischer Ablaufverbindungen und KI-gestützter Schritte',
      'Umsetzung und Überprüfung der vereinbarten Automatisierungen',
      'Klare Dokumentation, wie verbundene Abläufe funktionieren und wo menschliche Prüfung sitzt',
    ],
    priceAndTiming: {
      eyebrow: 'EINRICHTUNGS- UND LAUFENDE KOSTEN',
      heading: 'Einrichtungsrichtwerte und laufende Kosten',
      rows: [
        {
          label: 'Individuelle Entwicklung und KI-Automatisierung',
          value: 'CHF 7,000–12,000',
          detail: 'Richtwerte für individuelle Ablaufentwicklung und verbundene Integrationen.',
        },
        {
          label: 'Grosses Projekt / komplexe Integrationen',
          value: 'CHF 12,000–20,000',
          detail: 'Für systemübergreifende Integrationen zwischen Website, CRM, Buchung und internen Werkzeugen.',
        },
        {
          label: 'Laufende Betreuung und Gebühren externer Werkzeuge',
          value: 'CHF 150–650 / Monat (Betreuung)',
          detail:
            'Optionaler Betreuungsplan; Lizenzen externer Software und API-Nutzungskosten werden im Projektumfang geklärt.',
        },
      ],
      timingNote:
        'Kleinere gezielte Integrationen werden nach Prüfung Ihrer aktuellen Werkzeuge individuell bewertet und können ab CHF 1,500 innerhalb der Gesamtrichtwerte beginnen.',
      disclaimer:
        'Nur Richtwerte, keine verbindliche Offerte. MwSt., kostenpflichtige Plugins, Softwarelizenzen und API-Gebühren von Drittanbietern werden im Projektumfang geklärt.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'online-booking', 'maintenance'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Können Sie bei KI-Automatisierung und Integrationen helfen?',
        answer:
          'Ja. Wir können Ihre bestehenden Buchungs-, Zahlungs-, CRM- und Geschäftswerkzeuge prüfen und passende Integrationen und Automatisierungen für die Aufgaben vorschlagen, die Sie verbessern möchten.',
      },
      {
        question: 'Können Sie Aufgaben für mein Unternehmen automatisieren?',
        answer:
          'Ja. Ich kann Ihre Website, Formulare und Geschäftswerkzeuge prüfen und Wege vorschlagen, wiederkehrende Administrationsaufgaben zu reduzieren — je nachdem, was sicher verbunden werden kann.',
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
    homeTitle: 'Website-Wartung',
    homeDescription:
      'Halten Sie Ihre Website sicher, aktuell und verlässlich — mit laufender technischer Betreuung.',
    overviewTitle: 'Website-Pflege und Wartung',
    overviewDescription:
      'Hilfe bei Aktualisierungen, Backups, Korrekturen und laufender Betreuung nach dem Launch.',
    overviewCta: 'Website-Pflege entdecken',
    ctaLabel: 'Nach Website-Pflege fragen',
    formOptionLabel: 'Website-Wartung',
    tier: 'secondary',
    heroSubtitle:
      'Laufende Aktualisierungen, Backups, technische Prüfungen und verlässliche Betreuung, damit Ihre Website sicher und verlässlich bleibt — ob von Agence 25 gebaut oder nach einer ersten Prüfung übernommen.',
    whoItSuits: {
      eyebrow: 'FÜR WEN DER PLAN PASST',
      heading: 'Für Websites, die wir gebaut haben — und bestehende Websites von anderswo.',
      summary:
        'Ihre Website muss nicht von Agence 25 gebaut worden sein, um laufende technische Betreuung zu erhalten. Bei bestehenden Websites beginnen wir mit einer kurzen technischen Prüfung, bevor die Betreuung vereinbart wird.',
      audiences: [
        {
          title: 'Agence-25-Websites nach dem Launch',
          detail:
            'Halten Sie Ihre neue Website, Buchungsintegration oder Ihren Online-Shop aktuell, gesichert und betreut — zu den vereinbarten Bedingungen.',
        },
        {
          title: 'Inhaber bestehender Websites',
          detail:
            'Vorbehaltlich einer ersten technischen Prüfung von Plattform, Zugängen, Aktualisierungen und Backups können wir die Wartung von anderswo gebauten Websites übernehmen.',
        },
      ],
    },
    detailSections: [
      {
        eyebrow: 'ZENTRALE PFLEGEBEREICHE',
        heading: 'Aktualisierungen, Backups, Prüfungen und Korrekturen',
        intro:
          'Regelmässige technische Pflege verhindert, dass kleine Software- oder Plugin-Konflikte zu Ausfallzeiten werden.',
        items: [
          {
            title: 'Aktualisierungen',
            detail:
              'Website-Kern, Themes und Erweiterungen systematisch aktualisieren — mit Kompatibilitätsprüfungen.',
          },
          {
            title: 'Backups',
            detail:
              'Regelmässige Backup-Überwachung, damit Website und Inhalte einen verlässlichen Wiederherstellungspunkt haben.',
          },
          {
            title: 'Technische Prüfungen',
            detail:
              'Zustand der Website, Hosting-Koordination und zentrale interaktive Wege wie Formulare und Buchungslinks überprüfen.',
          },
          {
            title: 'Korrekturen und Fehlerbehebung',
            detail:
              'Ein direkter technischer Ansprechpartner, der Ihre Konfiguration bereits kennt, wenn etwas ausfällt oder angepasst werden muss.',
          },
        ],
      },
      {
        eyebrow: 'BETREUUNGSABLAUF',
        heading: 'Wie Sie Hilfe anfragen',
        intro:
          'Wenn Sie eine Korrektur, Aktualisierung oder technische Prüfung brauchen, arbeiten Sie direkt mit Mario statt mit einer wechselnden Support-Warteschlange.',
        items: [
          {
            title: '1. Erste technische Prüfung (bestehende Websites)',
            detail:
              'Wenn Ihre Website anderswo gebaut wurde, prüfen wir zuerst Plattform, Hosting-Zugang, Aktualisierungen und Backups, damit nichts übersehen wird.',
          },
          {
            title: '2. Direkte Anfrage zu vereinbarten Bedingungen',
            detail:
              'Senden Sie Ihre Aktualisierung oder Ihr Problem direkt über unseren Kontaktweg; Umfang und Bearbeitung folgen dem vor Launch oder Übergabe vereinbarten Betreuungsplan.',
          },
        ],
      },
    ],
    problemsAndGoals: [
      {
        title: 'Vernachlässigte Software- und Plugin-Aktualisierungen',
        detail:
          'Website-Kern, Themes und Erweiterungen systematisch pflegen, statt auf Probleme zu warten.',
      },
      {
        title: 'Unsicherheit, wenn etwas ausfällt',
        detail:
          'Ein direkter Ansprechpartner, der Ihre Website versteht und Korrekturen sauber untersuchen kann.',
      },
      {
        title: 'Übernahme einer bestehenden Website',
        detail:
          'Mit einer technischen Prüfung von Plattform, Zugängen und Backups beginnen, auch wenn Ihre Website anderswo gebaut wurde.',
      },
    ],
    detailedDescription:
      'Wir bieten laufende technische Wartung, Backups, Hosting-Koordination, Aktualisierungen und Betreuung — sowohl für von Agence 25 gebaute Websites als auch für bestehende Websites nach Prüfung zur Übergabe.',
    whatsIncludedTitle: 'Was Website-Pflege umfasst',
    whatsIncluded: [
      'Erste technische Prüfung von Plattform, Hosting, Zugängen und Backup-Konfiguration',
      'Regelmässige Softwareaktualisierungen und Kompatibilitätsprüfungen',
      'Regelmässige Backup-Überwachung und technische Fehlerbehebung',
      'Direkte laufende Betreuung gemäss den vereinbarten Bedingungen',
    ],
    priceAndTiming: {
      eyebrow: 'MONATSPREIS UND UMFANG',
      heading: 'Monatliche Betreuungsrichtwerte und Umfang',
      rows: [
        {
          label: 'Monatliche Pflege- und Betreuungspakete',
          value: 'CHF 150–650 / Monat',
          detail:
            'Deckt laufende Wartung, Hosting-Koordination, Aktualisierungen und technische Betreuung je nach vereinbartem Betreuungsniveau ab.',
        },
        {
          label: 'Erste Prüfung (bestehende Websites)',
          value: 'Vor Beginn bestätigt',
          detail:
            'Plattform, Zugänge, Backup-Stand und Aktualisierungszustand werden geprüft, bevor die laufenden Betreuungsbedingungen vereinbart werden.',
        },
      ],
      disclaimer:
        'Nur Richtwerte, keine verbindliche Offerte. Genaue Leistungen, Reaktionszeiten, MwSt., Hosting und kostenpflichtige Plugin-/Lizenzgebühren werden vor Beginn der Betreuung schriftlich vereinbart.',
    },
    showProcessOverview: false,
    relatedServices: ['web-design', 'e-commerce', 'online-booking'],
    confirmedProjects: [],
    faqs: [
      {
        question: 'Können Sie eine Website warten, die jemand anders gebaut hat?',
        answer:
          'Ja, vorbehaltlich einer ersten technischen Prüfung. Ich prüfe Plattform, Zugänge, Aktualisierungen und Backups, bevor die nötige Betreuung vereinbart wird.',
      },
      {
        question: 'Bieten Sie Betreuung nach dem Launch an?',
        answer:
          'Ja. Wir bieten laufende Wartung, Hosting, Aktualisierungen und technische Betreuung. Wir besprechen und vereinbaren den passenden Betreuungsplan vor dem Launch.',
      },
    ],
    draftNotes: [
      'Sample monthly report format and confirmed response-time SLAs pending from Mario.',
    ],
  },
];
