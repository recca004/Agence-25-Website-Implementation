/**
 * Provider-agnostic server-side request handler (v1.11).
 *
 * This is the reference backend adapter core: validation, spam assessment,
 * rate limiting, duplicate prevention, storage and email delivery, all with
 * dependency injection so it can be mounted on any supported runtime
 * (serverless function, small Node server, or managed endpoint adapter)
 * and fully tested locally with mock dependencies.
 *
 * It is PREPARED infrastructure — not activated on the public preview.
 */

import {
  RequestEnvelope,
  RequestPayload,
  RequestType,
  assessSpam,
  contentFingerprint,
  createReference,
  requestTypeForReason,
  validatePayload,
} from '../src/lib/requests/contract';

export interface StoredRequest extends RequestEnvelope {
  fingerprint: string;
}

export interface RequestStore {
  /** Persist a new request; returns false when the fingerprint already exists. */
  insertIfNew(record: StoredRequest): Promise<boolean>;
  findByFingerprint?(fingerprint: string): Promise<StoredRequest | null>;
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
  store: RequestStore;
  mailer: Mailer;
  rateLimiter: RateLimiter;
  allowedServices: readonly string[];
  ownerNotificationAddress: string;
  senderAddress: string;
  sendCustomerReceipt: boolean;
  now?: () => Date;
  random?: () => number;
  clientKey?: string;
  composeOwnerNotification: (envelope: RequestEnvelope) => MailMessage;
  composeCustomerReceipt: (envelope: RequestEnvelope) => MailMessage;
}

export type HandlerResult =
  | { status: 201; reference: string }
  | { status: 400; issues: Array<{ field: string; message: string }> }
  | { status: 409; reference?: string }
  | { status: 429 }
  | { status: 502 };

export interface IncomingBody {
  payload?: RequestPayload;
  meta?: RequestEnvelope['meta'];
}

function typeFor(payload: RequestPayload): RequestType {
  return payload.kind === 'enquiry' ? 'project-enquiry' : requestTypeForReason(payload.reason);
}

/**
 * Process one submission. Email delivery failure never loses an accepted
 * request: the record is stored first, and a failed notification surfaces as
 * 502 with the request safely persisted — the owner can still review it.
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

  // 4. Build the envelope.
  const now = deps.now?.() ?? new Date();
  const type = typeFor(payload);
  const envelope: RequestEnvelope = {
    reference: createReference(type, now, deps.random),
    type,
    createdAt: now.toISOString(),
    status: 'new',
    payload,
    meta: body.meta ?? {},
  };
  const fingerprint = contentFingerprint(payload);

  // 5. Duplicate prevention.
  const inserted = await deps.store.insertIfNew({ ...envelope, fingerprint });
  if (!inserted) return { status: 409 };

  // 6. Notifications. The request is already stored — a delivery failure is
  //    reported honestly as 502 instead of a false success.
  try {
    await deps.mailer.send(deps.composeOwnerNotification(envelope));
    if (deps.sendCustomerReceipt) {
      await deps.mailer.send(deps.composeCustomerReceipt(envelope));
    }
  } catch {
    return { status: 502 };
  }

  return { status: 201, reference: envelope.reference };
}
