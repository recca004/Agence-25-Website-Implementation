/**
 * Legal document content — Legal Notice and Privacy Policy — in English
 * (master), French and Swiss Standard German.
 *
 * Draft status: owner-dependent facts (legal entity form, registered address,
 * verified contact details, UID/VAT, hosting and processor details) are
 * honest placeholders in every language and must be confirmed before public
 * launch — they are launch blockers, not final legal content. Translations
 * pending owner review; final translation only after the underlying facts
 * are established.
 */

export interface LegalRow {
  label: string;
  value: string;
  strong?: boolean;
}

export type LegalBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'paragraph-lead'; lead: string; text: string }
  | { type: 'rows'; rows: LegalRow[] }
  | { type: 'links' };

export interface LegalSection {
  id: string;
  tocLabel: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  eyebrow: string;
  title: string;
  intro: string;
  draftLead: string;
  draftNote: string;
  contentsLabel: string;
  backHome: string;
  tocAria: string;
  sections: LegalSection[];
  readPrivacy: string;
  readLegal: string;
  goContact: string;
}

/* ------------------------------------------------------------------ */
/* English master                                                      */
/* ------------------------------------------------------------------ */

const legalNoticeEn: LegalDoc = {
  eyebrow: 'IMPRINT & LEGAL INFORMATION',
  title: 'Legal notice',
  intro:
    'Publisher and legal information for the Agence 25 website in accordance with Swiss disclosure requirements.',
  draftLead: 'Preview and draft status:',
  draftNote:
    'Official legal entity form, registered street address, verified contact email, and any applicable register or VAT numbers must be confirmed by the business owner prior to live public launch. No unverified business details are invented on this page.',
  contentsLabel: 'Contents',
  backHome: 'Back to home',
  tocAria: 'Legal notice table of contents',
  readPrivacy: 'Read Privacy policy',
  readLegal: 'Read Legal notice',
  goContact: 'Go to contact page',
  sections: [
    {
      id: 'operator',
      tocLabel: '01. Website operator details',
      title: '1. Website operator details',
      blocks: [
        {
          type: 'rows',
          rows: [
            { label: 'Website operator', value: 'Agence 25', strong: true },
            { label: 'Legal form', value: 'To be confirmed by owner prior to publication' },
            { label: 'Responsible person', value: 'Mario (Founder)' },
            { label: 'City & country', value: 'Zürich, Switzerland' },
            { label: 'Registered address', value: 'To be confirmed by owner prior to publication' },
            {
              label: 'Direct contact',
              value: 'Verified email address and telephone number to be confirmed prior to publication',
            },
          ],
        },
      ],
    },
    {
      id: 'registration',
      tocLabel: '02. Commercial register and tax information',
      title: '2. Commercial register and tax information',
      blocks: [
        {
          type: 'rows',
          rows: [
            { label: 'Commercial register / UID', value: 'To be confirmed where applicable prior to publication' },
            { label: 'VAT number', value: 'To be confirmed where applicable prior to publication' },
          ],
        },
      ],
    },
    {
      id: 'copyright',
      tocLabel: '03. Copyright and intellectual property',
      title: '3. Copyright and intellectual property',
      blocks: [
        {
          type: 'paragraph',
          text: 'Unless stated otherwise, text, visual design, custom interactive graphics, and source materials presented on this website are the property of Agence 25 or used with appropriate rights. Reproduction or redistribution beyond statutory fair use requires prior written permission.',
        },
      ],
    },
    {
      id: 'liability',
      tocLabel: '04. Content accuracy',
      title: '4. Content accuracy',
      blocks: [
        {
          type: 'paragraph',
          text: 'Content on this website preview is presented with care for layout, navigation, and copy review. Service descriptions are informational and do not constitute a binding offer; individual project scope, pricing, and timelines are agreed separately in writing.',
        },
      ],
    },
    {
      id: 'applicable-law',
      tocLabel: '05. Applicable law and privacy',
      title: '5. Applicable law and privacy',
      blocks: [
        {
          type: 'paragraph',
          text: 'Information regarding personal data processing is set out in the Agence 25 Privacy policy. This draft legal notice is excluded from search engine indexing via noindex, nofollow until final owner verification is completed.',
        },
        { type: 'links' },
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  eyebrow: 'LEGAL & DATA PROTECTION',
  title: 'Privacy policy',
  intro:
    'How personal data is handled on this website, written in accordance with the Swiss Federal Act on Data Protection (FADP) and aligned with the actual behaviour of this preview website.',
  draftLead: 'Preview and draft status:',
  draftNote:
    'This website is currently published as a static website preview. Verified controller contact details, final hosting configuration, and a live enquiry handler will be confirmed before public launch. Enquiry forms on this preview validate input in your browser only and do not transmit data.',
  contentsLabel: 'Contents',
  backHome: 'Back to home',
  tocAria: 'Privacy policy table of contents',
  readPrivacy: 'Read Privacy policy',
  readLegal: 'Read Legal notice',
  goContact: 'Go to contact page',
  sections: [
    {
      id: 'controller',
      tocLabel: '01. Controller and contact details',
      title: '1. Controller and contact details',
      blocks: [
        { type: 'paragraph', text: 'The entity responsible for data processing on this website is:' },
        {
          type: 'rows',
          rows: [
            { label: 'Agency', value: 'Agence 25', strong: true },
            { label: 'Responsible person', value: 'Mario (Founder)' },
            { label: 'Location', value: 'Zürich, Switzerland' },
            {
              label: 'Street address & email',
              value: 'Full postal address and direct privacy contact email to be confirmed prior to live launch.',
            },
          ],
        },
      ],
    },
    {
      id: 'scope-and-law',
      tocLabel: '02. Scope and applicable Swiss data protection law',
      title: '2. Scope and applicable Swiss data protection law',
      blocks: [
        {
          type: 'paragraph',
          text: 'This privacy policy applies to visitors accessing the Agence 25 website. Personal data is processed in accordance with the Swiss Federal Act on Data Protection (FADP) and the Ordinance to the Federal Act on Data Protection (FADP Ordinance).',
        },
      ],
    },
    {
      id: 'gdpr-note',
      tocLabel: '03. EU/EEA visitors and GDPR note',
      title: '3. EU/EEA visitors and GDPR note',
      blocks: [
        {
          type: 'paragraph',
          text: 'Where Agence 25 offers services to or communicates with individuals located in the European Union or the European Economic Area, the European General Data Protection Regulation (GDPR) may apply alongside Swiss law. If EU/EEA client acquisition is formally conducted in production, applicable GDPR lawful bases, representative requirements (Article 27 GDPR if applicable), and supervisory authority details should be confirmed by legal review before launch.',
        },
      ],
    },
    {
      id: 'data-collected',
      tocLabel: '04. Data collected when browsing this website',
      title: '4. Data collected when browsing this website',
      blocks: [
        {
          type: 'paragraph',
          text: 'When you visit this static preview website, the hosting infrastructure automatically receives standard HTTP request data necessary to deliver the page to your browser, such as your IP address, requested URL path, date and time of access, HTTP status code, referrer URL, and browser user-agent string.',
        },
        {
          type: 'paragraph',
          text: 'The Agence 25 website code itself does not run third-party analytics, advertising trackers, session replay scripts, or behavioural profiling tools.',
        },
        {
          type: 'paragraph-lead',
          lead: 'Analytics preparation:',
          text: 'A privacy-respecting measurement system is prepared but disabled. It is designed to count page views, service and case-study visits, and accepted enquiry submissions only — never the content of form fields or any personal information. It will be activated only after owner approval on the production domain, will remain inactive on preview and test deployments, and where consent is required it will not collect anything before the required choice has been made.',
        },
      ],
    },
    {
      id: 'enquiry-form',
      tocLabel: '05. Enquiry forms in website preview mode',
      title: '5. Enquiry forms in website preview mode',
      blocks: [
        {
          type: 'paragraph',
          text: 'The project enquiry form on the Start a project page asks for your name, email address, optional company or business name, optional current website, optional service of interest, optional estimated budget, optional target date, and a project goal and description. The general contact form on the Contact page asks for your name, email address, optional company or business name, a reason for contacting us, a subject, and a message.',
        },
        {
          type: 'paragraph-lead',
          lead: 'Current preview behaviour:',
          text: 'This website is currently published as a preview. On this preview, enquiries are not sent, stored in a database, emailed, or shared with any external form service. Entered text remains only in browser memory until you leave or refresh the page.',
        },
        {
          type: 'paragraph-lead',
          lead: 'Production behaviour at launch:',
          text: 'When this website launches in production, submitted enquiries are transmitted over HTTPS to a small request endpoint operated on the same hosting account as the website itself — no external form service is involved. Your input is validated, assigned a request reference, and stored in a database file that sits outside public access on that hosting account. The agency is notified of your enquiry by email, and you receive an email receipt carrying your request reference; neither message promises a response time.',
        },
        {
          type: 'paragraph',
          text: 'Spam protection processes only submission metadata (form completion timing, a hidden field that legitimate visitors never fill in, and per-client submission rate limiting). Client network addresses are never stored directly: rate limiting uses a one-way keyed hash. You may request correction or deletion of your enquiry at any time using the contact details above, quoting your request reference.',
        },
      ],
    },
    {
      id: 'cookies-and-storage',
      tocLabel: '06. Cookies, fonts, and browser storage',
      title: '6. Cookies, fonts, and browser storage',
      blocks: [
        {
          type: 'paragraph',
          text: 'This website does not set first-party or third-party tracking cookies, advertising cookies, or analytics cookies, and does not write tracking identifiers to browser storage.',
        },
        {
          type: 'paragraph',
          text: 'It uses browser local storage (agence25-theme) solely to remember your selected display mode (dark or light theme). No personal information is stored.',
        },
        {
          type: 'paragraph',
          text: 'Typography assets (Inter Variable and Geist Mono Variable) and project images are self-hosted with the website bundle. No requests are made to external Google Fonts servers or third-party stock media CDNs.',
        },
      ],
    },
    {
      id: 'hosting-and-processors',
      tocLabel: '07. Hosting and technical infrastructure',
      title: '7. Hosting and technical infrastructure',
      blocks: [
        {
          type: 'paragraph',
          text: 'In preview mode, static files may be served via GitHub Pages (GitHub, Inc. / Microsoft) or a local development server. Technical connection metadata (including IP addresses in server access logs) is processed by the hosting provider strictly for content delivery and operational security.',
        },
        {
          type: 'paragraph',
          text: 'Final production hosting provider details and any data processing agreements (DPAs) will be confirmed prior to public launch.',
        },
      ],
    },
    {
      id: 'purpose-and-basis',
      tocLabel: '08. Purposes of processing',
      title: '8. Purposes of processing',
      blocks: [
        {
          type: 'paragraph',
          text: 'Technical server logs are used solely to deliver requested web pages reliably and protect infrastructure integrity. When live enquiries are enabled for production, submitted project details will be used solely to review your request, prepare a consultation or proposal, and communicate with you.',
        },
      ],
    },
    {
      id: 'retention',
      tocLabel: '09. Retention periods',
      title: '9. Retention periods',
      blocks: [
        {
          type: 'paragraph',
          text: 'Because enquiry submission is disabled in this website preview, Agence 25 does not retain any form entries from preview visitors. In production, enquiries are stored in the hosting-account database described above. The exact retention period is an owner decision confirmed before launch; enquiries can be corrected, exported, or deleted through the authenticated review mechanism, and you may request deletion at any time. Hosting access logs follow the standard retention cycle of the hosting provider.',
        },
      ],
    },
    {
      id: 'international-transfers',
      tocLabel: '10. Cross-border data transfers',
      title: '10. Cross-border data transfers',
      blocks: [
        {
          type: 'paragraph',
          text: 'Where preview hosting relies on GitHub Pages, technical request metadata may be processed outside Switzerland, including in the United States, subject to the hosting provider’s applicable transfer safeguards. Production hosting locations and international transfer safeguards under Articles 16–17 FADP will be verified before live launch.',
        },
      ],
    },
    {
      id: 'security',
      tocLabel: '11. Technical and organisational security',
      title: '11. Technical and organisational security',
      blocks: [
        {
          type: 'paragraph',
          text: 'This website is served over encrypted HTTPS connections when deployed on HTTPS hosts, minimises third-party scripts, and does not expose user data to client-side tracking networks.',
        },
      ],
    },
    {
      id: 'rights',
      tocLabel: '12. Your rights under the Swiss FADP',
      title: '12. Your rights under the Swiss FADP',
      blocks: [
        {
          type: 'paragraph',
          text: 'Under the Swiss Federal Act on Data Protection, you generally have the right to request information about whether personal data concerning you is being processed, to request access to that data, to request correction of inaccurate data, to request deletion or restriction where applicable, and to request data portability in accordance with statutory conditions.',
        },
        {
          type: 'paragraph',
          text: 'Once the verified direct email address is published for production, you can address any data protection request directly to Agence 25. You also have the right to contact the Swiss Federal Data Protection and Information Commissioner (FDPIC) if you believe your rights have been infringed.',
        },
      ],
    },
    {
      id: 'external-links',
      tocLabel: '13. External websites',
      title: '13. External websites',
      blocks: [
        {
          type: 'paragraph',
          text: 'When this website references client projects, each project screenshot and description relates to an independent third-party organisation with its own website and privacy practices once visited externally.',
        },
      ],
    },
    {
      id: 'updates',
      tocLabel: '14. Changes and language versions',
      title: '14. Changes and language versions',
      blocks: [
        {
          type: 'paragraph',
          text: 'This privacy policy will be updated prior to live launch to include confirmed contact details, production hosting disclosures, and final enquiry handling information. French and German versions are provided alongside the multilingual rollout and carry the same draft status pending owner confirmation of the underlying facts.',
        },
      ],
    },
    {
      id: 'effective-date',
      tocLabel: '15. Document status and date',
      title: '15. Document status and date',
      blocks: [
        {
          type: 'paragraph',
          text: 'Status: Draft for preview review (excluded from search engine indexing via noindex, nofollow until owner confirmation and final publication details are completed).',
        },
        { type: 'links' },
      ],
    },
  ],
};

export const legalDocsEn = { legalNotice: legalNoticeEn, privacy: privacyEn };

export type LegalDocs = typeof legalDocsEn;

import { legalDocsFr } from './legal-fr';
import { legalDocsDe } from './legal-de';
import { Locale } from '../locale';

export function getLegalDocs(locale: Locale): LegalDocs {
  if (locale === 'fr') return legalDocsFr;
  if (locale === 'de') return legalDocsDe;
  return legalDocsEn;
}
