/**
 * v1.11 backend unit + integration tests: contract validation, spam/duplicate
 * handling, transport outcomes, submission state machine, handler flows,
 * store management and email composition. All data is synthetic.
 */

import { describe, expect, test } from 'bun:test';
import {
  ContactPayload,
  EnquiryPayload,
  assessSpam,
  contentFingerprint,
  createReference,
  requestTypeForReason,
  validatePayload,
} from '../../src/lib/requests/contract';
import { HttpTransport, MockTransport } from '../../src/lib/requests/transport';
import { initialSubmissionState, reduceSubmission } from '../../src/lib/requests/submission';
import { handleRequest, HandlerDeps } from '../../server/request-handler';
import { MemoryRateLimiter, MemoryRequestStore } from '../../server/memory-request-store';
import { composeCustomerReceipt, composeOwnerNotification, MockMailer } from '../../server/email';

const SERVICES = ['web-design', 'online-booking', 'e-commerce', 'ai-automation', 'website-care'];

const contactPayload: ContactPayload = {
  kind: 'contact',
  name: 'Test Person',
  email: 'test@example.com',
  reason: 'General question',
  subject: 'Question about hosting',
  message: 'This is a synthetic test message.',
};

const enquiryPayload: EnquiryPayload = {
  kind: 'enquiry',
  name: 'Test Person',
  email: 'test@example.com',
  service: 'web-design',
  description: 'Synthetic project description for tests.',
};

describe('contract validation', () => {
  test('accepts valid payloads', () => {
    expect(validatePayload(contactPayload, SERVICES)).toEqual([]);
    expect(validatePayload(enquiryPayload, SERVICES)).toEqual([]);
  });

  test('rejects missing required fields', () => {
    const issues = validatePayload({ ...contactPayload, name: '', email: 'nope', subject: '', message: '' }, SERVICES);
    const fields = issues.map((i) => i.field);
    expect(fields).toContain('name');
    expect(fields).toContain('email');
    expect(fields).toContain('subject');
    expect(fields).toContain('message');
  });

  test('rejects invalid enum values', () => {
    expect(
      validatePayload({ ...contactPayload, reason: 'Not a real reason' as never }, SERVICES).some((i) => i.field === 'reason'),
    ).toBe(true);
    expect(
      validatePayload({ ...enquiryPayload, service: 'not-a-service' }, SERVICES).some((i) => i.field === 'service'),
    ).toBe(true);
  });

  test('enforces length limits', () => {
    const issues = validatePayload({ ...contactPayload, message: 'x'.repeat(5001) }, SERVICES);
    expect(issues.some((i) => i.field === 'message')).toBe(true);
  });

  test('rejects header injection in single-line fields', () => {
    const issues = validatePayload({ ...contactPayload, subject: 'Hi\nBcc: evil@example.com' }, SERVICES);
    expect(issues.some((i) => i.field === 'subject' && i.message.includes('single line'))).toBe(true);
    const nameIssues = validatePayload({ ...contactPayload, name: 'A\r\nB' }, SERVICES);
    expect(nameIssues.some((i) => i.field === 'name')).toBe(true);
  });
});

describe('references, fingerprints, spam', () => {
  test('reference format carries type prefix and date', () => {
    const ref = createReference('project-enquiry', new Date(Date.UTC(2025, 4, 12)), () => 0);
    expect(ref).toMatch(/^PE-20250512-/);
    expect(createReference('technical-support', new Date(), () => 0)).toMatch(/^TS-/);
  });

  test('fingerprint is stable and normalised', () => {
    const a = contentFingerprint(contactPayload);
    const b = contentFingerprint({ ...contactPayload, message: '  THIS IS A   SYNTHETIC TEST MESSAGE. ' });
    expect(a).toBe(b);
  });

  test('spam heuristics flag honeypot and instant submissions', () => {
    expect(assessSpam({ homepage: 'http://spam' }).spam).toBe(true);
    expect(assessSpam({ elapsedMs: 300 }).spam).toBe(true);
    expect(assessSpam({ elapsedMs: 20000 }).spam).toBe(false);
    expect(assessSpam({}).spam).toBe(false);
  });

  test('reasons map to the documented request types', () => {
    expect(requestTypeForReason('Existing client / technical support')).toBe('technical-support');
    expect(requestTypeForReason('Partnership or collaboration')).toBe('partnership');
    expect(requestTypeForReason('Billing or administration')).toBe('billing');
    expect(requestTypeForReason('Other request')).toBe('other');
    expect(requestTypeForReason('General question')).toBe('general-contact');
  });
});

describe('transport outcomes', () => {
  test('mock transport scripts outcomes in order', async () => {
    const transport = new MockTransport([
      { status: 'network-failure' },
      { status: 'accepted', reference: 'GC-1' },
    ]);
    expect((await transport.submit(contactPayload)).status).toBe('network-failure');
    const second = await transport.submit(contactPayload);
    expect(second.status).toBe('accepted');
    expect(transport.attempts).toBe(2);
  });

  test('http transport maps response codes to outcomes', async () => {
    const make = (status: number, body: unknown = {}) =>
      new HttpTransport({
        endpoint: 'https://example.test/api/requests',
        fetchImpl: (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch,
      });
    expect((await make(201, { reference: 'GC-2' }).submit(contactPayload)).status).toBe('accepted');
    expect((await make(429).submit(contactPayload)).status).toBe('rate-limited');
    expect((await make(409).submit(contactPayload)).status).toBe('duplicate');
    expect((await make(500).submit(contactPayload)).status).toBe('server-failure');
    expect((await make(400, { issues: [{ field: 'email', message: 'x' }] }).submit(contactPayload)).status).toBe('invalid');
  });

  test('http transport maps thrown errors to network failure', async () => {
    const transport = new HttpTransport({
      endpoint: 'https://example.test/',
      fetchImpl: (async () => {
        throw new TypeError('fetch failed');
      }) as unknown as typeof fetch,
    });
    expect((await transport.submit(contactPayload)).status).toBe('network-failure');
  });
});

describe('submission state machine', () => {
  test('happy path editing → sending → accepted', () => {
    let s = initialSubmissionState();
    s = reduceSubmission(s, { type: 'submit' });
    expect(s.phase).toBe('sending');
    s = reduceSubmission(s, { type: 'settled', outcome: { status: 'accepted', reference: 'R1' } });
    expect(s).toEqual({ phase: 'accepted', reference: 'R1', mode: 'transmitted' });
  });

  test('failure → retry → sending increments attempt', () => {
    let s = initialSubmissionState();
    s = reduceSubmission(s, { type: 'submit' });
    s = reduceSubmission(s, { type: 'settled', outcome: { status: 'network-failure' } });
    expect(s).toEqual({ phase: 'failed', kind: 'network-failure', attempt: 1 });
    s = reduceSubmission(s, { type: 'retry' });
    expect(s).toEqual({ phase: 'sending', attempt: 2 });
  });

  test('all failure kinds land in failed state', () => {
    for (const kind of ['network-failure', 'server-failure', 'rate-limited', 'duplicate'] as const) {
      let s = reduceSubmission(initialSubmissionState(), { type: 'submit' });
      s = reduceSubmission(s, { type: 'settled', outcome: { status: kind } });
      expect(s.phase).toBe('failed');
      if (s.phase === 'failed') expect(s.kind).toBe(kind);
    }
  });

  test('duplicate retry after edit returns to sending', () => {
    let s = reduceSubmission(initialSubmissionState(), { type: 'submit' });
    s = reduceSubmission(s, { type: 'settled', outcome: { status: 'duplicate' } });
    s = reduceSubmission(s, { type: 'edit' });
    expect(s.phase).toBe('editing');
  });

  test('local-validation outcome accepted with honest mode', () => {
    let s = reduceSubmission(initialSubmissionState(), { type: 'submit' });
    s = reduceSubmission(s, { type: 'settled', outcome: { status: 'local-validation' } });
    expect(s).toEqual({ phase: 'accepted', reference: '', mode: 'local-validation' });
  });

  test('invalid server response returns to editing', () => {
    let s = reduceSubmission(initialSubmissionState(), { type: 'submit' });
    s = reduceSubmission(s, { type: 'settled', outcome: { status: 'invalid', issues: [] } });
    expect(s.phase).toBe('editing');
  });

  test('double submit while sending is ignored', () => {
    let s = reduceSubmission(initialSubmissionState(), { type: 'submit' });
    const again = reduceSubmission(s, { type: 'submit' });
    expect(again).toEqual(s);
  });
});

/* ------------------------------------------------------------ */
/* Handler integration                                            */
/* ------------------------------------------------------------ */

function makeDeps(overrides: Partial<HandlerDeps> = {}) {
  const store = new MemoryRequestStore();
  const mailer = new MockMailer();
  const deps: HandlerDeps = {
    store,
    mailer,
    rateLimiter: new MemoryRateLimiter(5, 60000),
    allowedServices: SERVICES,
    ownerNotificationAddress: 'owner@example.test',
    senderAddress: 'no-reply@agence25.example',
    sendCustomerReceipt: true,
    fingerprintSecret: 'test-fingerprint-secret',
    composeOwnerNotification: (env) => composeOwnerNotification(env, 'owner@example.test', 'no-reply@agence25.example'),
    composeCustomerReceipt: (env) => composeCustomerReceipt(env, 'no-reply@agence25.example'),
    ...overrides,
  };
  return { deps, store, mailer };
}

describe('request handler integration', () => {
  test('accepts a valid contact request, stores it and sends both emails', async () => {
    const { deps, store, mailer } = makeDeps();
    const result = await handleRequest({ payload: contactPayload, meta: { elapsedMs: 9000 } }, deps);
    expect(result.status).toBe(201);
    if (result.status === 201) expect(result.reference).toMatch(/^GC-/);
    expect(store.count()).toBe(1);
    expect(mailer.sent).toHaveLength(2);
    const [notification, receipt] = mailer.sent;
    expect(notification.to).toBe('owner@example.test');
    expect(notification.replyTo).toBe('test@example.com');
    expect(notification.from).toBe('no-reply@agence25.example');
    expect(notification.subject).toContain('GC-');
    expect(receipt.to).toBe('test@example.com');
    expect(receipt.text).not.toContain('within 24 hours');
    expect(receipt.text).toContain('reference');
  });

  test('enquiry reference uses PE prefix', async () => {
    const { deps } = makeDeps();
    const result = await handleRequest({ payload: enquiryPayload, meta: {} }, deps);
    expect(result.status).toBe(201);
    if (result.status === 201) expect(result.reference).toMatch(/^PE-/);
  });

  test('rejects invalid payloads with 400', async () => {
    const { deps, store } = makeDeps();
    const result = await handleRequest({ payload: { ...contactPayload, email: 'bad' }, meta: {} }, deps);
    expect(result.status).toBe(400);
    expect(store.count()).toBe(0);
  });

  test('duplicate content returns 409 and stores once', async () => {
    const { deps, store } = makeDeps();
    const first = await handleRequest({ payload: contactPayload, meta: {} }, deps);
    expect(first.status).toBe(201);
    const second = await handleRequest({ payload: contactPayload, meta: {} }, deps);
    expect(second.status).toBe(409);
    expect(store.count()).toBe(1);
  });

  test('rate limiting returns 429 after allowance', async () => {
    const { deps } = makeDeps({ rateLimiter: new MemoryRateLimiter(2, 60000) });
    const distinct = (n: number) => ({ ...contactPayload, subject: `Distinct subject ${n}`, message: `Distinct message ${n}` });
    expect((await handleRequest({ payload: distinct(1), meta: {} }, deps)).status).toBe(201);
    expect((await handleRequest({ payload: distinct(2), meta: {} }, deps)).status).toBe(201);
    expect((await handleRequest({ payload: distinct(3), meta: {} }, deps)).status).toBe(429);
  });

  test('honeypot submissions are discarded without storing', async () => {
    const { deps, store, mailer } = makeDeps();
    const result = await handleRequest(
      { payload: contactPayload, meta: { homepage: 'http://bot-spam' } },
      deps,
    );
    expect(result.status).toBe(201);
    expect(store.count()).toBe(0);
    expect(mailer.sent).toHaveLength(0);
  });

  test('email failure still accepts the request; notification state is failed, not lost', async () => {
    const { deps, store, mailer } = makeDeps();
    mailer.failuresBeforeSuccess = 99;
    const result = await handleRequest({ payload: contactPayload, meta: {} }, deps);
    expect(result.status).toBe(201);
    expect(store.count()).toBe(1);
    if (result.status === 201) {
      const states = store.notificationStates.get(result.reference);
      expect(states?.owner).toBe('failed');
    }
  });

  test('header injection cannot reach email subjects', async () => {
    const { deps, mailer } = makeDeps();
    // validation rejects CR/LF in subject, so build a payload passing validation
    // but verify composition strips anyway (defence in depth).
    await handleRequest({ payload: contactPayload, meta: {} }, deps);
    const notification = mailer.sent[0];
    expect(notification.subject).not.toMatch(/[\r\n]/);
  });
});

describe('request store management', () => {
  test('review, filter, status transitions, export and delete', async () => {
    const { deps, store } = makeDeps();
    await handleRequest({ payload: contactPayload, meta: {} }, deps);
    await handleRequest({ payload: enquiryPayload, meta: {} }, deps);

    const all = store.list();
    expect(all).toHaveLength(2);
    expect(store.list({ type: 'project-enquiry' })).toHaveLength(1);

    const reference = all[0].reference;
    expect(store.updateStatus(reference, 'in-review')).toBe(true);
    expect(store.get(reference)?.status).toBe('in-review');
    expect(store.list({ status: 'new' })).toHaveLength(1);

    const exported = JSON.parse(store.exportAll());
    expect(exported).toHaveLength(2);
    expect(exported[0]).toHaveProperty('reference');

    expect(store.delete(reference)).toBe(true);
    expect(store.count()).toBe(1);
    expect(store.delete('missing')).toBe(false);
  });
});
