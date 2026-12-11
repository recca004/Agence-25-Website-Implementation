/**
 * Email flows (v1.11): owner notification + customer receipt.
 *
 * Composition is pure and testable; delivery goes through the Mailer
 * interface so the approved provider (SMTP/API) plugs in without touching
 * the flow logic. Single-line validation in the contract already strips
 * CR/LF from header-bound fields; safeSubject is defence in depth.
 *
 * Rules honoured here:
 * - Sender is always the verified agency address; the visitor address only
 *   ever appears as Reply-To.
 * - Receipts confirm receipt without promising an unapproved response time.
 * - No secrets in composition; providers receive credentials server-side only.
 */

import { RequestEnvelope } from '../src/lib/requests/contract';
import { MailMessage } from './request-handler';

function safeSingleLine(value: string, max = 200): string {
  return value.replace(/[\r\n]+/g, ' ').slice(0, max);
}

const TYPE_LABELS: Record<string, string> = {
  'general-contact': 'General contact',
  'technical-support': 'Technical support',
  partnership: 'Partnership or collaboration',
  billing: 'Billing or administration',
  'project-enquiry': 'Project enquiry',
  other: 'Other request',
};

function payloadSummary(envelope: RequestEnvelope): string {
  const p = envelope.payload;
  const lines: string[] = [
    `Reference: ${envelope.reference}`,
    `Type: ${TYPE_LABELS[envelope.type] ?? envelope.type}`,
    `Received: ${envelope.createdAt}`,
    '',
    `Name: ${p.name}`,
    `Email: ${p.email}`,
  ];
  if (p.company) lines.push(`Company: ${p.company}`);
  if (p.kind === 'contact') {
    lines.push(`Reason: ${p.reason}`, `Subject: ${p.subject}`, '', 'Message:', p.message);
  } else {
    if (p.currentWebsite) lines.push(`Current website: ${p.currentWebsite}`);
    if (p.service) lines.push(`Service: ${p.service}`);
    if (p.budget) lines.push(`Estimated budget: ${p.budget}`);
    if (p.targetDate) lines.push(`Target date: ${p.targetDate}`);
    lines.push('', 'Project description:', p.description);
  }
  return lines.join('\n');
}

export function composeOwnerNotification(
  envelope: RequestEnvelope,
  ownerAddress: string,
  senderAddress: string,
): MailMessage {
  const label = TYPE_LABELS[envelope.type] ?? envelope.type;
  const subjectBase =
    envelope.payload.kind === 'contact'
      ? envelope.payload.subject
      : `${envelope.payload.service ?? 'Project'} enquiry`;
  return {
    to: ownerAddress,
    from: senderAddress,
    replyTo: envelope.payload.email,
    subject: safeSingleLine(`[${envelope.reference}] ${label}: ${subjectBase}`, 180),
    text: payloadSummary(envelope),
  };
}

export function composeCustomerReceipt(envelope: RequestEnvelope, senderAddress: string): MailMessage {
  const isEnquiry = envelope.payload.kind === 'enquiry';
  return {
    to: envelope.payload.email,
    from: senderAddress,
    subject: safeSingleLine(`Your message to Agence 25 — reference ${envelope.reference}`, 180),
    text: [
      `Hello ${safeSingleLine(envelope.payload.name, 120)},`,
      '',
      isEnquiry
        ? 'thank you for your project enquiry. We have received it and will review the details you shared.'
        : 'thank you for your message. We have received it and will review what you shared.',
      '',
      `Your reference: ${envelope.reference}`,
      'Please keep this reference if you contact us about this request.',
      '',
      '— Agence 25',
    ].join('\n'),
  };
}

/** Test/demo mailer capturing messages in memory. */
export class MockMailer {
  readonly sent: MailMessage[] = [];
  failuresBeforeSuccess = 0;
  private attempts = 0;

  async send(message: MailMessage): Promise<void> {
    this.attempts += 1;
    if (this.attempts <= this.failuresBeforeSuccess) {
      throw new Error('mock delivery failure');
    }
    this.sent.push(message);
  }
}
