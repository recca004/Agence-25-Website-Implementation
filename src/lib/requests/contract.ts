/**
 * Shared request-handling contract (v1.11).
 *
 * One contract, two distinct request types: general contact messages and
 * detailed project enquiries. The same validation rules run in the browser
 * (fast feedback) and on the server (authoritative), so the logic lives here
 * exactly once — pure TypeScript with no browser or Node dependencies.
 */

export const CONTACT_REASONS = [
  'General question',
  'Existing client / technical support',
  'Partnership or collaboration',
  'Billing or administration',
  'New project',
  'Other request',
] as const;

export type ContactReason = (typeof CONTACT_REASONS)[number];

/** Internal request types used for routing, notification and management. */
export type RequestType =
  | 'general-contact'
  | 'technical-support'
  | 'partnership'
  | 'billing'
  | 'project-enquiry'
  | 'other';

export const REQUEST_STATUSES = [
  'new',
  'in-review',
  'awaiting-response',
  'in-progress',
  'closed',
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export function requestTypeForReason(reason: ContactReason): RequestType {
  switch (reason) {
    case 'Existing client / technical support':
      return 'technical-support';
    case 'Partnership or collaboration':
      return 'partnership';
    case 'Billing or administration':
      return 'billing';
    case 'Other request':
      return 'other';
    case 'General question':
    case 'New project':
    default:
      return 'general-contact';
  }
}

export interface ContactPayload {
  kind: 'contact';
  name: string;
  email: string;
  company?: string;
  reason: ContactReason;
  subject: string;
  message: string;
}

export interface EnquiryPayload {
  kind: 'enquiry';
  name: string;
  email: string;
  company?: string;
  currentWebsite?: string;
  service?: string;
  budget?: string;
  targetDate?: string;
  description: string;
}

export type RequestPayload = ContactPayload | EnquiryPayload;

/** Envelope wrapping every accepted submission. */
export interface RequestEnvelope {
  reference: string;
  type: RequestType;
  createdAt: string;
  status: RequestStatus;
  payload: RequestPayload;
  meta: {
    locale?: string;
    page?: string;
    userAgent?: string;
    /** Honeypot value — must stay empty for genuine submissions. */
    homepage?: string;
    /** Milliseconds the form was visible before submission (spam timing). */
    elapsedMs?: number;
    /**
     * Client-generated idempotency key: one per form-fill session, reused on
     * retries so a network retry can never create a second request or send
     * duplicate notifications. Never exposed across visitors.
     */
    idempotencyKey?: string;
  };
}

/* ------------------------------------------------------------------ */
/* Limits                                                              */
/* ------------------------------------------------------------------ */

export const LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  subject: 200,
  message: 5000,
  currentWebsite: 300,
  targetDate: 120,
  description: 8000,
  budget: 80,
  service: 80,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

export interface ValidationIssue {
  field: string;
  message: string;
}

function containsHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

function checkLength(
  issues: ValidationIssue[],
  field: string,
  value: string,
  max: number,
): boolean {
  if (value.length > max) {
    issues.push({ field, message: `Must be ${max} characters or fewer.` });
    return false;
  }
  return true;
}

/** Single-line fields must never carry CR/LF (email header injection). */
function checkSingleLine(issues: ValidationIssue[], field: string, value: string): boolean {
  if (containsHeaderInjection(value)) {
    issues.push({ field, message: 'Must be a single line of text.' });
    return false;
  }
  return true;
}

function validateIdentity(issues: ValidationIssue[], p: { name: string; email: string; company?: string }) {
  if (!p.name.trim()) {
    issues.push({ field: 'name', message: 'Please enter your name.' });
  } else {
    checkLength(issues, 'name', p.name, LIMITS.name) && checkSingleLine(issues, 'name', p.name);
  }
  const email = p.email.trim();
  if (!email || !EMAIL_PATTERN.test(email)) {
    issues.push({ field: 'email', message: 'Please enter a valid email address.' });
  } else {
    checkLength(issues, 'email', email, LIMITS.email) && checkSingleLine(issues, 'email', email);
  }
  if (p.company) {
    checkLength(issues, 'company', p.company, LIMITS.company) && checkSingleLine(issues, 'company', p.company);
  }
}

export function validateContactPayload(payload: ContactPayload, allowedReasons: readonly string[] = CONTACT_REASONS): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  validateIdentity(issues, payload);
  if (!allowedReasons.includes(payload.reason)) {
    issues.push({ field: 'reason', message: 'Please choose a valid reason.' });
  }
  if (!payload.subject.trim()) {
    issues.push({ field: 'subject', message: 'Please enter a subject.' });
  } else {
    checkLength(issues, 'subject', payload.subject, LIMITS.subject) && checkSingleLine(issues, 'subject', payload.subject);
  }
  if (!payload.message.trim()) {
    issues.push({ field: 'message', message: 'Please write a short message.' });
  } else {
    checkLength(issues, 'message', payload.message, LIMITS.message);
  }
  return issues;
}

export function validateEnquiryPayload(payload: EnquiryPayload, allowedServices: readonly string[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  validateIdentity(issues, payload);
  if (payload.service && !allowedServices.includes(payload.service)) {
    issues.push({ field: 'service', message: 'Please choose a valid service.' });
  }
  if (payload.currentWebsite) {
    checkLength(issues, 'currentWebsite', payload.currentWebsite, LIMITS.currentWebsite) &&
      checkSingleLine(issues, 'currentWebsite', payload.currentWebsite);
  }
  if (payload.budget) {
    checkLength(issues, 'budget', payload.budget, LIMITS.budget) && checkSingleLine(issues, 'budget', payload.budget);
  }
  if (payload.targetDate) {
    checkLength(issues, 'targetDate', payload.targetDate, LIMITS.targetDate) &&
      checkSingleLine(issues, 'targetDate', payload.targetDate);
  }
  if (!payload.description.trim()) {
    issues.push({ field: 'description', message: 'Please describe your project.' });
  } else {
    checkLength(issues, 'description', payload.description, LIMITS.description);
  }
  return issues;
}

export function validatePayload(payload: RequestPayload, allowedServices: readonly string[]): ValidationIssue[] {
  return payload.kind === 'contact'
    ? validateContactPayload(payload)
    : validateEnquiryPayload(payload, allowedServices);
}

/* ------------------------------------------------------------------ */
/* References, duplicates and spam signals                             */
/* ------------------------------------------------------------------ */

/** Reference format: type prefix + date + random suffix, e.g. GC-20250512-8F3K. */
export function createReference(type: RequestType, now: Date, random: () => number = Math.random): string {
  const prefix: Record<RequestType, string> = {
    'general-contact': 'GC',
    'technical-support': 'TS',
    partnership: 'PA',
    billing: 'BI',
    'project-enquiry': 'PE',
    other: 'OT',
  };
  const ymd = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}`;
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) suffix += alphabet[Math.floor(random() * alphabet.length)];
  return `${prefix[type]}-${ymd}-${suffix}`;
}

/** Stable content fingerprint used for duplicate detection. */
export function contentFingerprint(payload: RequestPayload): string {
  const base =
    payload.kind === 'contact'
      ? [payload.email, payload.subject, payload.message]
      : [payload.email, payload.service ?? '', payload.description];
  return base.map((v) => v.trim().toLowerCase().replace(/\s+/g, ' ')).join('|');
}

export interface SpamAssessment {
  spam: boolean;
  reasons: string[];
}

/** Honeypot + timing heuristics. Never the only barrier — rate limiting applies too. */
export function assessSpam(meta: RequestEnvelope['meta'], minElapsedMs = 2500): SpamAssessment {
  const reasons: string[] = [];
  if (meta.homepage && meta.homepage.trim().length > 0) reasons.push('honeypot-filled');
  if (typeof meta.elapsedMs === 'number' && meta.elapsedMs >= 0 && meta.elapsedMs < minElapsedMs) {
    reasons.push('submitted-too-fast');
  }
  return { spam: reasons.length > 0, reasons };
}

/* ------------------------------------------------------------------ */
/* Runtime type guards — incoming HTTP data is untrusted               */
/* ------------------------------------------------------------------ */

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function optionalString(value: unknown): boolean {
  return value === undefined || typeof value === 'string';
}

const CONTACT_FIELDS = ['kind', 'name', 'email', 'company', 'reason', 'subject', 'message'];
const ENQUIRY_FIELDS = ['kind', 'name', 'email', 'company', 'currentWebsite', 'service', 'budget', 'targetDate', 'description'];
const META_FIELDS = ['locale', 'page', 'userAgent', 'homepage', 'elapsedMs', 'idempotencyKey'];
const IDEMPOTENCY_KEY_PATTERN = /^[A-Za-z0-9_-]{8,80}$/;

/**
 * Runtime-narrow an untrusted value to a valid payload shape. Returns null for
 * anything that is not a structurally valid payload — wrong types, unknown
 * kinds, missing required fields or unexpected extra fields. String content
 * rules (length, injection, enums) remain the job of validatePayload.
 */
export function narrowPayload(value: unknown): RequestPayload | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  if (raw.kind !== 'contact' && raw.kind !== 'enquiry') return null;
  const fields = raw.kind === 'contact' ? CONTACT_FIELDS : ENQUIRY_FIELDS;
  for (const key of Object.keys(raw)) {
    if (!fields.includes(key)) return null;
  }
  if (!isString(raw.name) || !isString(raw.email)) return null;
  if (!optionalString(raw.company)) return null;
  if (raw.kind === 'contact') {
    if (!isString(raw.reason) || !isString(raw.subject) || !isString(raw.message)) return null;
    return {
      kind: 'contact',
      name: raw.name,
      email: raw.email,
      company: raw.company as string | undefined,
      reason: raw.reason as ContactReason,
      subject: raw.subject,
      message: raw.message,
    };
  }
  if (!isString(raw.description)) return null;
  if (!optionalString(raw.currentWebsite) || !optionalString(raw.service) || !optionalString(raw.budget) || !optionalString(raw.targetDate)) {
    return null;
  }
  return {
    kind: 'enquiry',
    name: raw.name,
    email: raw.email,
    company: raw.company as string | undefined,
    currentWebsite: raw.currentWebsite as string | undefined,
    service: raw.service as string | undefined,
    budget: raw.budget as string | undefined,
    targetDate: raw.targetDate as string | undefined,
    description: raw.description,
  };
}

/**
 * Runtime-narrow untrusted submission metadata. Returns null on incorrect
 * types or an invalid idempotency key format.
 */
export function narrowMeta(value: unknown): RequestEnvelope['meta'] | null {
  if (value === undefined || value === null) return {};
  if (typeof value !== 'object' || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  for (const key of Object.keys(raw)) {
    if (!META_FIELDS.includes(key)) return null;
  }
  if (!optionalString(raw.locale) || !optionalString(raw.page) || !optionalString(raw.userAgent) || !optionalString(raw.homepage)) {
    return null;
  }
  if (raw.elapsedMs !== undefined && (typeof raw.elapsedMs !== 'number' || !Number.isFinite(raw.elapsedMs) || raw.elapsedMs < 0)) {
    return null;
  }
  if (raw.idempotencyKey !== undefined) {
    if (typeof raw.idempotencyKey !== 'string' || !IDEMPOTENCY_KEY_PATTERN.test(raw.idempotencyKey)) return null;
  }
  return value as RequestEnvelope['meta'];
}

/** Normalised content used for duplicate detection — hashing happens server-side. */
export function normalizedContent(payload: RequestPayload): string {
  return contentFingerprint(payload);
}
