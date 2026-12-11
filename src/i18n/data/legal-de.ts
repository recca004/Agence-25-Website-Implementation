import { LegalDocs } from './legal-i18n';

/**
 * Swiss Standard German translation of the legal documents — same draft
 * status as the English master. Owner-dependent facts stay honest
 * placeholders. Pending owner review.
 */

export const legalDocsDe: LegalDocs = {
  legalNotice: {
    eyebrow: 'IMPRESSUM UND RECHTLICHE INFORMATIONEN',
    title: 'Impressum',
    intro:
      'Herausgeber- und Rechtsinformationen für die Website von Agence 25 gemäss den schweizerischen Offenlegungspflichten.',
    draftLead: 'Vorschau- und Entwurfsstatus:',
    draftNote:
      'Die offizielle Rechtsform, die eingetragene Adresse, die verifizierte Kontakt-E-Mail sowie allfällige Register- oder MwSt-Nummern müssen vor der öffentlichen Lancierung vom Inhaber bestätigt werden. Auf dieser Seite werden keine unbestätigten Geschäftsangaben erfunden.',
    contentsLabel: 'Inhalt',
    backHome: 'Zurück zur Startseite',
    tocAria: 'Inhaltsverzeichnis des Impressums',
    readPrivacy: 'Datenschutzerklärung lesen',
    readLegal: 'Impressum lesen',
    goContact: 'Zur Kontaktseite',
    sections: [
      {
        id: 'operator',
        tocLabel: '01. Angaben zum Websitebetreiber',
        title: '1. Angaben zum Websitebetreiber',
        blocks: [
          {
            type: 'rows',
            rows: [
              { label: 'Websitebetreiber', value: 'Agence 25', strong: true },
              { label: 'Rechtsform', value: 'Vor Veröffentlichung vom Inhaber zu bestätigen' },
              { label: 'Verantwortliche Person', value: 'Mario (Gründer)' },
              { label: 'Ort und Land', value: 'Zürich, Schweiz' },
              { label: 'Eingetragene Adresse', value: 'Vor Veröffentlichung vom Inhaber zu bestätigen' },
              {
                label: 'Direkter Kontakt',
                value: 'Verifizierte E-Mail-Adresse und Telefonnummer vor Veröffentlichung zu bestätigen',
              },
            ],
          },
        ],
      },
      {
        id: 'registration',
        tocLabel: '02. Handelsregister und Steuerinformationen',
        title: '2. Handelsregister und Steuerinformationen',
        blocks: [
          {
            type: 'rows',
            rows: [
              { label: 'Handelsregister / UID', value: 'Gegebenenfalls vor Veröffentlichung zu bestätigen' },
              { label: 'MwSt-Nummer', value: 'Gegebenenfalls vor Veröffentlichung zu bestätigen' },
            ],
          },
        ],
      },
      {
        id: 'copyright',
        tocLabel: '03. Urheberrecht und geistiges Eigentum',
        title: '3. Urheberrecht und geistiges Eigentum',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sofern nicht anders angegeben, sind Texte, visuelles Design, massgeschneiderte interaktive Grafiken und Quellmaterialien auf dieser Website Eigentum von Agence 25 oder werden mit den entsprechenden Rechten verwendet. Vervielfältigung oder Weiterverbreitung über die gesetzlich erlaubte Nutzung hinaus erfordert eine vorherige schriftliche Genehmigung.',
          },
        ],
      },
      {
        id: 'liability',
        tocLabel: '04. Inhaltliche Richtigkeit',
        title: '4. Inhaltliche Richtigkeit',
        blocks: [
          {
            type: 'paragraph',
            text: 'Die Inhalte dieser Website-Vorschau werden sorgfältig für die Prüfung von Layout, Navigation und Texten bereitgestellt. Leistungsbeschreibungen sind informativ und stellen keine verbindliche Offerte dar; Projektumfang, Preise und Zeitpläne werden individuell schriftlich vereinbart.',
          },
        ],
      },
      {
        id: 'applicable-law',
        tocLabel: '05. Anwendbares Recht und Datenschutz',
        title: '5. Anwendbares Recht und Datenschutz',
        blocks: [
          {
            type: 'paragraph',
            text: 'Informationen zur Bearbeitung von Personendaten finden sich in der Datenschutzerklärung von Agence 25. Dieses Impressum im Entwurfsstadium ist über noindex, nofollow von der Suchmaschinenindexierung ausgeschlossen, bis die finale Prüfung durch den Inhaber abgeschlossen ist.',
          },
          { type: 'links' },
        ],
      },
    ],
  },
  privacy: {
    eyebrow: 'RECHT UND DATENSCHUTZ',
    title: 'Datenschutzerklärung',
    intro:
      'Wie Personendaten auf dieser Website bearbeitet werden — verfasst in Übereinstimmung mit dem Schweizer Bundesgesetz über den Datenschutz (DSG) und abgestimmt auf das tatsächliche Verhalten dieser Website-Vorschau.',
    draftLead: 'Vorschau- und Entwurfsstatus:',
    draftNote:
      'Diese Website ist derzeit als statische Vorschau veröffentlicht. Verifizierte Kontaktangaben der verantwortlichen Stelle, die finale Hosting-Konfiguration und ein aktiver Anfragen-Handler werden vor der öffentlichen Lancierung bestätigt. Die Formulare dieser Vorschau validieren Eingaben nur in Ihrem Browser und übermitteln keine Daten.',
    contentsLabel: 'Inhalt',
    backHome: 'Zurück zur Startseite',
    tocAria: 'Inhaltsverzeichnis der Datenschutzerklärung',
    readPrivacy: 'Datenschutzerklärung lesen',
    readLegal: 'Impressum lesen',
    goContact: 'Zur Kontaktseite',
    sections: [
      {
        id: 'controller',
        tocLabel: '01. Verantwortliche Stelle und Kontaktangaben',
        title: '1. Verantwortliche Stelle und Kontaktangaben',
        blocks: [
          { type: 'paragraph', text: 'Verantwortlich für die Datenbearbeitung auf dieser Website ist:' },
          {
            type: 'rows',
            rows: [
              { label: 'Agentur', value: 'Agence 25', strong: true },
              { label: 'Verantwortliche Person', value: 'Mario (Gründer)' },
              { label: 'Ort', value: 'Zürich, Schweiz' },
              {
                label: 'Adresse und E-Mail',
                value: 'Vollständige Postadresse und direkte Datenschutz-E-Mail werden vor der Lancierung bestätigt.',
              },
            ],
          },
        ],
      },
      {
        id: 'scope-and-law',
        tocLabel: '02. Geltungsbereich und anwendbares Schweizer Datenschutzrecht',
        title: '2. Geltungsbereich und anwendbares Schweizer Datenschutzrecht',
        blocks: [
          {
            type: 'paragraph',
            text: 'Diese Datenschutzerklärung gilt für Besucher der Website von Agence 25. Personendaten werden in Übereinstimmung mit dem Bundesgesetz über den Datenschutz (DSG) und der Verordnung zum Bundesgesetz über den Datenschutz (DSV) bearbeitet.',
          },
        ],
      },
      {
        id: 'gdpr-note',
        tocLabel: '03. Besucher aus EU/EWR und DSGVO-Hinweis',
        title: '3. Besucher aus EU/EWR und DSGVO-Hinweis',
        blocks: [
          {
            type: 'paragraph',
            text: 'Soweit Agence 25 Personen in der Europäischen Union oder im Europäischen Wirtschaftsraum Leistungen anbietet oder mit ihnen kommuniziert, kann neben dem Schweizer Recht die europäische Datenschutz-Grundverordnung (DSGVO) anwendbar sein. Falls die Kundengewinnung in der EU/im EWR in der Produktion formell betrieben wird, sollten die anwendbaren Rechtsgrundlagen der DSGVO, Vertreterpflichten (Artikel 27 DSGVO, falls zutreffend) und Angaben zur Aufsichtsbehörde vor der Lancierung rechtlich geprüft werden.',
          },
        ],
      },
      {
        id: 'data-collected',
        tocLabel: '04. Beim Besuch der Website erhobene Daten',
        title: '4. Beim Besuch der Website erhobene Daten',
        blocks: [
          {
            type: 'paragraph',
            text: 'Beim Besuch dieser statischen Vorschau-Website empfängt die Hosting-Infrastruktur automatisch die üblichen HTTP-Anfragedaten, die zur Auslieferung der Seite an Ihren Browser nötig sind — etwa Ihre IP-Adresse, den angefragten URL-Pfad, Datum und Uhrzeit des Zugriffs, den HTTP-Statuscode, die Referrer-URL und die User-Agent-Kennung des Browsers.',
          },
          {
            type: 'paragraph',
            text: 'Der Website-Code von Agence 25 selbst betreibt keine Analysewerkzeuge Dritter, keine Werbetracker, keine Session-Recording-Skripte und keine Verhaltensprofilierung.',
          },
          {
            type: 'paragraph-lead',
            lead: 'Vorbereitung der Reichweitenmessung:',
            text: 'Ein datenschutzfreundliches Messsystem ist vorbereitet, aber deaktiviert. Es ist darauf ausgelegt, nur Seitenaufrufe, Besuche von Leistungen und Fallstudien sowie angenommene Anfragen zu zählen — niemals den Inhalt von Formularfeldern oder persönliche Angaben. Es wird erst nach Genehmigung durch die Inhaberin oder den Inhaber auf der Produktivdomain aktiviert, bleibt in Vorschau- und Testumgebungen inaktiv und erhebt, wo eine Einwilligung erforderlich ist, nichts, bevor die erforderliche Wahl getroffen wurde.',
          },
        ],
      },
      {
        id: 'enquiry-form',
        tocLabel: '05. Formulare im Vorschaumodus',
        title: '5. Formulare im Vorschaumodus',
        blocks: [
          {
            type: 'paragraph',
            text: 'Das Projektanfrage-Formular auf der Seite «Projekt starten» fragt Ihren Namen, Ihre E-Mail-Adresse, optional den Firmen- oder Geschäftsnamen, optional Ihre aktuelle Website, optional die gewünschte Leistung, optional das geschätzte Budget, optional das Zieldatum sowie Projektziel und Beschreibung. Das allgemeine Kontaktformular auf der Kontaktseite fragt Ihren Namen, Ihre E-Mail-Adresse, optional den Firmen- oder Geschäftsnamen, einen Grund der Kontaktaufnahme, einen Betreff und eine Nachricht.',
          },
          {
            type: 'paragraph-lead',
            lead: 'Aktuelles Verhalten der Vorschau:',
            text: 'Diese Website ist derzeit als Vorschau veröffentlicht. In dieser Vorschau werden Anfragen weder gesendet, in einer Datenbank gespeichert, per E-Mail übermittelt noch mit einem externen Formulardienst geteilt. Eingegebener Text verbleibt nur im Browser-Speicher, bis Sie die Seite verlassen oder neu laden.',
          },
          {
            type: 'paragraph-lead',
            lead: 'Verhalten im Produktivbetrieb bei Lancierung:',
            text: 'Bei der produktiven Lancierung werden gesendete Anfragen über HTTPS an einen kleinen Endpunkt übertragen, der auf demselben Hosting-Konto wie die Website selbst betrieben wird — es ist kein externer Formulardienst beteiligt. Ihre Eingabe wird validiert, erhält eine Anfragen-Referenz und wird in einer Datenbank gespeichert, die ausserhalb des öffentlichen Zugriffs auf diesem Hosting-Konto liegt. Die Agentur wird per E-Mail über Ihre Anfrage informiert, und Sie erhalten eine E-Mail-Eingangsbestätigung mit Ihrer Referenz; keine der beiden Nachrichten verspricht eine Antwortzeit.',
          },
          {
            type: 'paragraph',
            text: 'Der Spamschutz verarbeitet nur Übermittlungs-Metadaten (Ausfüllzeit des Formulars, ein verstecktes Feld, das legitime Besucher nie ausfüllen, sowie eine Ratenbegrenzung pro Client). Netzwerkadressen von Clients werden nie direkt gespeichert: die Begrenzung verwendet einen Einweg-Hash. Sie können die Korrektur oder Löschung Ihrer Anfrage jederzeit über die obigen Kontaktangaben unter Angabe Ihrer Referenz verlangen.',
          },
        ],
      },
      {
        id: 'cookies-and-storage',
        tocLabel: '06. Cookies, Schriften und Browser-Speicher',
        title: '6. Cookies, Schriften und Browser-Speicher',
        blocks: [
          {
            type: 'paragraph',
            text: 'Diese Website setzt keine eigenen oder fremden Tracking-Cookies, keine Werbe- oder Analyse-Cookies und schreibt keine Tracking-Kennungen in den Browser-Speicher.',
          },
          {
            type: 'paragraph',
            text: 'Sie nutzt den lokalen Browser-Speicher (agence25-theme) ausschliesslich, um Ihren gewählten Anzeigemodus (dunkles oder helles Theme) zu merken. Es werden keine persönlichen Informationen gespeichert.',
          },
          {
            type: 'paragraph',
            text: 'Die Schriftarten (Inter Variable und Geist Mono Variable) und Projektbilder werden mit der Website selbst gehostet. Es erfolgen keine Anfragen an externe Google-Fonts-Server oder Dritt-CDNs für Stockmedien.',
          },
        ],
      },
      {
        id: 'hosting-and-processors',
        tocLabel: '07. Hosting und technische Infrastruktur',
        title: '7. Hosting und technische Infrastruktur',
        blocks: [
          {
            type: 'paragraph',
            text: 'Im Vorschaumodus können statische Dateien über GitHub Pages (GitHub, Inc. / Microsoft) oder einen lokalen Entwicklungsserver ausgeliefert werden. Technische Verbindungsmetadaten (einschliesslich IP-Adressen in Server-Zugriffslogs) werden vom Hosting-Anbieter ausschliesslich zur Inhaltsauslieferung und Betriebssicherheit bearbeitet.',
          },
          {
            type: 'paragraph',
            text: 'Die finalen Angaben zum Produktions-Hostinganbieter und allfällige Auftragsbearbeitungsverträge (DPAs) werden vor der öffentlichen Lancierung bestätigt.',
          },
        ],
      },
      {
        id: 'purpose-and-basis',
        tocLabel: '08. Zwecke der Bearbeitung',
        title: '8. Zwecke der Bearbeitung',
        blocks: [
          {
            type: 'paragraph',
            text: 'Technische Server-Logs dienen ausschliesslich der zuverlässigen Auslieferung angefragter Webseiten und dem Schutz der Infrastruktur. Sobald echte Anfragen in der Produktion aktiviert sind, werden übermittelte Projektdaten ausschliesslich verwendet, um Ihre Anfrage zu prüfen, eine Beratung oder Offerte vorzubereiten und mit Ihnen zu kommunizieren.',
          },
        ],
      },
      {
        id: 'retention',
        tocLabel: '09. Aufbewahrungsdauer',
        title: '9. Aufbewahrungsdauer',
        blocks: [
          {
            type: 'paragraph',
            text: 'Da das Absenden von Formularen in dieser Vorschau deaktiviert ist, bewahrt Agence 25 keine Formulareinträge von Vorschau-Besuchern auf. Im Produktivbetrieb werden Anfragen in der oben beschriebenen Datenbank auf dem Hosting-Konto gespeichert. Die genaue Aufbewahrungsdauer ist eine vor der Lancierung bestätigte Entscheidung der Inhaberin oder des Inhabers; Anfragen können über den authentifizierten Prüfmechanismus korrigiert, exportiert oder gelöscht werden, und Sie können jederzeit eine Löschung verlangen. Hosting-Zugriffslogs folgen dem üblichen Aufbewahrungszyklus des Hosting-Anbieters.',
          },
        ],
      },
      {
        id: 'international-transfers',
        tocLabel: '10. Grenzüberschreitende Datenübertragungen',
        title: '10. Grenzüberschreitende Datenübertragungen',
        blocks: [
          {
            type: 'paragraph',
            text: 'Soweit das Vorschau-Hosting auf GitHub Pages beruht, können technische Anfragemetadaten ausserhalb der Schweiz, einschliesslich in den USA, bearbeitet werden — vorbehaltlich der anwendbaren Übertragungsgarantien des Hosting-Anbieters. Produktions-Hostingstandorte und internationale Übertragungsgarantien nach den Artikeln 16–17 DSG werden vor der Lancierung geprüft.',
          },
        ],
      },
      {
        id: 'security',
        tocLabel: '11. Technische und organisatorische Sicherheit',
        title: '11. Technische und organisatorische Sicherheit',
        blocks: [
          {
            type: 'paragraph',
            text: 'Diese Website wird bei HTTPS-Hosts über verschlüsselte HTTPS-Verbindungen ausgeliefert, minimiert Drittskripte und setzt Nutzerdaten keinen clientseitigen Tracking-Netzwerken aus.',
          },
        ],
      },
      {
        id: 'rights',
        tocLabel: '12. Ihre Rechte nach dem Schweizer DSG',
        title: '12. Ihre Rechte nach dem Schweizer DSG',
        blocks: [
          {
            type: 'paragraph',
            text: 'Nach dem Bundesgesetz über den Datenschutz haben Sie grundsätzlich das Recht, Auskunft darüber zu verlangen, ob Personendaten über Sie bearbeitet werden, Zugang zu diesen Daten zu verlangen, die Berichtigung unrichtiger Daten zu verlangen, gegebenenfalls Löschung oder Einschränkung zu verlangen sowie Datenübertragbarkeit nach den gesetzlichen Bedingungen.',
          },
          {
            type: 'paragraph',
            text: 'Sobald die verifizierte direkte E-Mail-Adresse für die Produktion publiziert ist, können Sie jede Datenschutzanfrage direkt an Agence 25 richten. Sie haben zudem das Recht, sich an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) zu wenden, wenn Sie Ihre Rechte verletzt sehen.',
          },
        ],
      },
      {
        id: 'external-links',
        tocLabel: '13. Externe Websites',
        title: '13. Externe Websites',
        blocks: [
          {
            type: 'paragraph',
            text: 'Wenn diese Website auf Kundenprojekte verweist, beziehen sich die jeweiligen Screenshots und Beschreibungen auf unabhängige Drittorganisationen mit eigener Website und eigenen Datenschutzpraktiken, sobald diese extern besucht werden.',
          },
        ],
      },
      {
        id: 'updates',
        tocLabel: '14. Änderungen und Sprachversionen',
        title: '14. Änderungen und Sprachversionen',
        blocks: [
          {
            type: 'paragraph',
            text: 'Diese Datenschutzerklärung wird vor der Lancierung aktualisiert und enthält dann die bestätigten Kontaktangaben, Angaben zum Produktions-Hosting und die finalen Informationen zur Anfragenbearbeitung. Die französische und deutsche Version werden im Rahmen der mehrsprachigen Auslieferung bereitgestellt und tragen denselben Entwurfsstatus, bis die zugrunde liegenden Angaben vom Inhaber bestätigt sind.',
          },
        ],
      },
      {
        id: 'effective-date',
        tocLabel: '15. Dokumentenstatus und Datum',
        title: '15. Dokumentenstatus und Datum',
        blocks: [
          {
            type: 'paragraph',
            text: 'Status: Entwurf zur Vorschau-Prüfung (über noindex, nofollow von der Suchmaschinenindexierung ausgeschlossen, bis die Bestätigung durch den Inhaber und die finalen Publikationsangaben abgeschlossen sind).',
          },
          { type: 'links' },
        ],
      },
    ],
  },
};
