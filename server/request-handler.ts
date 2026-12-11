/**
 * Provider-agnostic server-side request handler (v2.0).
 *
 * Corrected acceptance workflow — the v1.11 design coupled visitor-visible
 * acceptance to email delivery, which meant a failed notification produced a
 * 502 and the visitor's retry then collided with duplicate detection (409).
 * The corrected flow separates the two concerns completely:
 *
 *   1. Request accepted once durable storage succeeds — the response is 201
 *      with the original reference regardless of email outcome.
 *   2. Owner notification and customer receipt are independent persisted
 *      states (pending/sent/failed) with a retry mechanism; the visitor is
 *      never told an email was sent unless it actually was, and acceptance
 *      never depends on it.
 *
 * Idempotency: the client generates one idempotency key per form-fill session
 * and reuses it across retries. A retry carrying the same key returns the
 * ORIGINAL reference (the visitor's own request — no other visitor's data is
 * ever exposed) and never inserts a second record or re-sends notifications.
 * A content duplicate with a DIFFERENT key inside the duplicate window is
 * rejected 409 without exposing the existing reference; after the window a
 * repeat request is legitimate.
 *
 * PREPARED infrastructure — not activated on the public preview.
 */

import {
  normalizedContent,
  RequestEnvelope,
  RequestPayload,
  RequestType,
  assessSpam,
  createReference,
  requestTypeForReason,
  validatePayload,
} from '../src/lib/requests/contract';
import { hashFingerprint, InsertOutcome, SqliteRequestStore } from './sqlite-request-store';

export interface StoredRequest extends RequestEnvelope {
  fingerprint: string;
}

/** Store contract: the SQLite reference store implements this. */
export interface PersistentStore {
  insertIfNew(record: StoredRequest, idempotencyKey: string | null, fingerprintHash: string): InsertOutcome | { result: 'collision' };
  setNotificationState(reference: string, kind: 'owner' | 'receipt', state: 'pending' | 'sent' | 'failed', attempts: number, error: string | null): boolean;
}

export interface MailMessage {
  to: string;
  from: string;
  replyTo?: string;
  subject: string;
  text: string;
}

export interface Mailer {
  send(message: MailMessage): Promise<void>;
}

export interface RateLimiter {
  /** true when the key is within its allowance. */
  allow(key: string): Promise<boolean>;
}

export interface HandlerDeps {
  store: PersistentStore;
  mailer: Mailer;
  rateLimiter: RateLimiter;
  allowedServices: readonly string[];
  ownerNotificationAddress: string;
  senderAddress: string;
  sendCustomerReceipt: boolean;
  /** Server secret protecting stored duplicate fingerprints (HMAC key). */
  fingerprintSecret: string;
  now?: () => Date;
  random?: () => number;
  clientKey?: string;
  composeOwnerNotification: (envelope: RequestEnvelope) => MailMessage;
  composeCustomerReceipt: (envelope: RequestEnvelope) => MailMessage;
}

export type HandlerResult =
  | { status: 201; reference: string }
  | { status: 400; issues: Array<{ field: string; message: string }> }
  | { status: 409 }
  | { status: 429 }
  | { status: 500 };

export interface IncomingBody {
  payload?: RequestPayload;
  meta?: RequestEnvelope['meta'];
}

function typeFor(payload: RequestPayload): RequestType {
  return payload.kind === 'enquiry' ? 'project-enquiry' : requestTypeForReason(payload.reason);
}

/**
 * Best-effort immediate notification delivery. Every outcome is persisted;
 * failures leave the state 'failed' for the retry mechanism — acceptance of
 * the request is never affected.
 */
async function deliverNotifications(envelope: RequestEnvelope, deps: HandlerDeps): Promise<void> {
  try {
    await deps.mailer.send(deps.composeOwnerNotification(envelope));
    deps.store.setNotificationState(envelope.reference, 'owner', 'sent', 1, null);
  } catch (error) {
    deps.store.setNotificationState(envelope.reference, 'owner', 'failed', 1, String(error).slice(0, 200));
  }
  if (deps.sendCustomerReceipt) {
    try {
      await deps.mailer.send(deps.composeCustomerReceipt(envelope));
      deps.store.setNotificationState(envelope.reference, 'receipt', 'sent', 1, null);
    } catch (error) {
      deps.store.setNotificationState(envelope.reference, 'receipt', 'failed', 1, String(error).slice(0, 200));
    }
  }
}

/**
 * Process one submission. The ONLY outcomes after durable storage are
 * acceptance (201 with reference) or idempotent re-acceptance; email delivery
 * is decoupled. Genuine storage failure surfaces as a controlled 500.
 */
export async function handleRequest(body: IncomingBody, deps: HandlerDeps): Promise<HandlerResult> {
  if (!body || typeof body !== 'object' || !body.payload) {
    return { status: 400, issues: [{ field: 'payload', message: 'Missing payload.' }] };
  }
  const payload = body.payload;

  // 1. Authoritative server-side validation (types, enums, lengths, injection).
  const issues = validatePayload(payload, deps.allowedServices);
  if (issues.length > 0) return { status: 400, issues };

  // 2. Spam assessment: silently accept-but-discard honeypot hits so bots
  //    receive no signal, without storing personal data.
  const spam = assessSpam(body.meta ?? {});
  if (spam.spam && spam.reasons.includes('honeypot-filled')) {
    return { status: 201, reference: 'discarded' };
  }

  // 3. Rate limiting (per client key — adapter supplies IP hash or similar).
  const allowed = await deps.rateLimiter.allow(deps.clientKey ?? 'anonymous');
  if (!allowed) return { status: 429 };

  // 4. Build the envelope and persist atomically. A reference collision
  //    (primary key) regenerates the suffix a few times before giving up.
  const now = deps.now?.() ?? new Date();
  const type = typeFor(payload);
  const fingerprintHash = hashFingerprint(normalizedContent(payload), deps.fingerprintSecret);
  const idempotencyKey = body.meta?.idempotencyKey ?? null;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const envelope: RequestEnvelope = {
      reference: createReference(type, now, deps.random),
      type,
      createdAt: now.toISOString(),
      status: 'new',
      payload,
      meta: body.meta ?? {},
    };
    let outcome: InsertOutcome | { result: 'collision' };
    try {
      outcome = deps.store.insertIfNew({ ...envelope, fingerprint: fingerprintHash }, idempotencyKey, fingerprintHash);
    } catch {
      return { status: 500 };
    }
    if (outcome.result === 'collision') continue;
    if (outcome.result === 'duplicate') return { status: 409 };
    if (outcome.result === 'idempotent-retry') {
      // The visitor's own retry after a network interruption: return THEIR
      // original reference. No second record, no duplicate notifications.
      return { status: 201, reference: outcome.reference };
    }

    // 5. Durable acceptance achieved. Notifications are best-effort now and
    //    retried by the notification queue; neither affects the response.
    await deliverNotifications(envelope, deps).catch(() => undefined);
    return { status: 201, reference: envelope.reference };
  }
  return { status: 500 };
}
