/**
 * v2.0 HTTP boundary + persistence integration tests.
 *
 * These tests exercise the ACTUAL HTTP boundary: a real node:http server,
 * real fetch requests, real JSON serialisation — not just typed TypeScript
 * functions. Covered: runtime validation of untrusted data, idempotency
 * across network interruption, concurrent submissions, duplicate windows,
 * persistent storage and rate limiting, notification failure recovery and
 * the retry mechanism, origin/method/size handling. All data is synthetic.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { rmSync } from 'node:fs';
import { Server } from 'node:http';
import { ContactPayload } from '../../src/lib/requests/contract';
import { createRequestServer } from '../../server/http-server';
import { composeCustomerReceipt, composeOwnerNotification, MockMailer } from '../../server/email';
import { processNotificationQueue } from '../../server/notifications';
import { hashFingerprint, SqliteRequestStore } from '../../server/sqlite-request-store';
import { normalizedContent } from '../../src/lib/requests/contract';
import { HandlerDeps } from '../../server/request-handler';

const SERVICES = ['web-design', 'online-booking', 'e-commerce', 'ai-automation', 'website-care'];
const DB_PATH = 'tests/v2/.tmp-requests-test.sqlite';
const KEY = 'test-key-abcdef12';

const contactPayload: ContactPayload = {
  kind: 'contact',
  name: 'Test Person',
  email: 'test@example.com',
  reason: 'General question',
  subject: 'Question about hosting',
  message: 'This is a synthetic test message.',
};

let server: Server;
let baseUrl: string;
let store: SqliteRequestStore;
let mailer: MockMailer;

function post(body: unknown, headers: Record<string, string> = {}): Promise<Response> {
  return fetch(`${baseUrl}/api/requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function validBody(overrides: Record<string, unknown> = {}, meta: Record<string, unknown> = {}) {
  return { payload: { ...contactPayload, ...overrides }, meta: { elapsedMs: 9000, idempotencyKey: KEY, ...meta } };
}

beforeAll(async () => {
  rmSync(DB_PATH, { force: true });
  rmSync(`${DB_PATH}-wal`, { force: true });
  rmSync(`${DB_PATH}-shm`, { force: true });
  store = new SqliteRequestStore(DB_PATH);
  mailer = new MockMailer();
  const deps: Omit<HandlerDeps, 'clientKey'> = {
    store,
    mailer,
    rateLimiter: { allow: (key: string) => Promise.resolve(store.rateLimitAllow(key, 200, 60000)) },
    allowedServices: SERVICES,
    ownerNotificationAddress: 'owner@example.test',
    senderAddress: 'no-reply@agence25.example',
    sendCustomerReceipt: true,
    fingerprintSecret: 'test-fingerprint-secret',
    composeOwnerNotification: (env) => composeOwnerNotification(env, 'owner@example.test', 'no-reply@agence25.example'),
    composeCustomerReceipt: (env) => composeCustomerReceipt(env, 'no-reply@agence25.example'),
  };
  server = createRequestServer({ deps, allowedOrigins: ['https://agence25.com'] });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (address && typeof address === 'object') baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  store.close();
  await new Promise((resolve) => server.close(resolve));
  rmSync(DB_PATH, { force: true });
  rmSync(`${DB_PATH}-wal`, { force: true });
  rmSync(`${DB_PATH}-shm`, { force: true });
});

describe('runtime validation at the HTTP boundary', () => {
  test('rejects invalid JSON with controlled 400', async () => {
    const res = await post('{not json');
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.issues[0].field).toBe('body');
  });

  test('rejects non-object bodies', async () => {
    expect((await post('"a string"')).status).toBe(400);
    expect((await post('[1,2,3]')).status).toBe(400);
    expect((await post('null')).status).toBe(400);
  });

  test('rejects missing payload', async () => {
    expect((await post({ meta: {} })).status).toBe(400);
  });

  test('rejects unknown request kinds', async () => {
    const res = await post(validBody({ kind: 'inquiry' }));
    expect(res.status).toBe(400);
  });

  test('rejects incorrect field types without throwing', async () => {
    for (const bad of [
      validBody({ name: 42 }),
      validBody({ email: null }),
      validBody({ message: ['array'] }),
      validBody({ subject: { nested: true } }),
    ]) {
      const res = await post(bad);
      expect(res.status).toBe(400);
    }
  });

  test('rejects unexpected payload fields', async () => {
    const res = await post(validBody({ evilField: 'injected' }));
    expect(res.status).toBe(400);
  });

  test('rejects invalid metadata types and bad idempotency keys', async () => {
    expect((await post(validBody({}, { elapsedMs: 'fast' }))).status).toBe(400);
    expect((await post(validBody({}, { idempotencyKey: 'x' }))).status).toBe(400);
    expect((await post(validBody({}, { idempotencyKey: 42 }))).status).toBe(400);
    expect((await post(validBody({}, { unknownMeta: 1 }))).status).toBe(400);
  });

  test('rejects oversized bodies', async () => {
    const big = validBody({ message: 'x'.repeat(60000) });
    const res = await post(big);
    expect([400, 413]).toContain(res.status);
  });

  test('rejects non-POST methods with 405', async () => {
    const res = await fetch(`${baseUrl}/api/requests`, { method: 'GET' });
    expect(res.status).toBe(405);
    expect(res.headers.get('allow')).toBe('POST');
  });

  test('rejects disallowed origins and missing content type', async () => {
    const bad = await post(validBody(), { Origin: 'https://evil.example' });
    expect(bad.status).toBe(403);
    const noType = await fetch(`${baseUrl}/api/requests`, { method: 'POST', body: '{}' });
    expect(noType.status).toBe(415);
  });

  test('unknown paths return controlled 404', async () => {
    const res = await fetch(`${baseUrl}/api/other`, { method: 'POST' });
    expect(res.status).toBe(404);
  });

  test('error responses never leak internals or visitor data', async () => {
    const res = await post(validBody({ name: 42 }));
    const text = JSON.stringify(await res.json());
    expect(text).not.toContain('Test Person');
    expect(text).not.toContain('sqlite');
    expect(text).not.toContain('at ');
  });
});

describe('acceptance, idempotency and duplicates over HTTP', () => {
  test('valid submission returns 201 with reference and persists durably', async () => {
    const res = await post(validBody({}, { idempotencyKey: 'idem-key-0001' }));
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.reference).toMatch(/^GC-\d{8}-[A-Z2-9]{4}$/);
    const record = store.get(body.reference);
    expect(record).not.toBeNull();
    expect(record?.payload.name).toBe('Test Person');
  });

  test('network-interruption retry with same key returns SAME reference, one record, no duplicate notifications', async () => {
    const key = 'idem-key-retry1';
    const first = await post(validBody({ subject: 'Retry semantics probe' }, { idempotencyKey: key }));
    expect(first.status).toBe(201);
    const firstRef = (await first.json()).reference;
    const sentBefore = mailer.sent.length;

    // Simulated network interruption: the visitor never saw the response and retries.
    const retry = await post(validBody({ subject: 'Retry semantics probe' }, { idempotencyKey: key }));
    expect(retry.status).toBe(201);
    expect((await retry.json()).reference).toBe(firstRef);
    expect(mailer.sent.length).toBe(sentBefore);
    expect(store.list().filter((r) => r.payload.kind === 'contact' && r.payload.subject === 'Retry semantics probe')).toHaveLength(1);
  });

  test('concurrent identical submissions produce exactly one record', async () => {
    const key = 'idem-key-concur';
    const payload = validBody({ subject: 'Concurrency probe unique' }, { idempotencyKey: key });
    const results = await Promise.all([post(payload), post(payload), post(payload), post(payload)]);
    const statuses = results.map((r) => r.status);
    expect(statuses.every((s) => s === 201)).toBe(true);
    const refs = await Promise.all(results.map((r) => r.json()));
    expect(new Set(refs.map((r) => r.reference)).size).toBe(1);
    expect(store.list().filter((r) => r.payload.kind === 'contact' && r.payload.subject === 'Concurrency probe unique')).toHaveLength(1);
  });

  test('same content with a DIFFERENT key inside the window is a duplicate 409 exposing nothing', async () => {
    const res = await post(validBody({ subject: 'Retry semantics probe' }, { idempotencyKey: 'idem-key-other99' }));
    expect(res.status).toBe(409);
    const body = await res.json();
    expect(body.reference).toBeUndefined();
  });

  test('repeat request after the duplicate window is legitimate', async () => {
    const shortWindow = new SqliteRequestStore(':memory:', 1000);
    const fp = hashFingerprint(normalizedContent(contactPayload), 's');
    const record = {
      reference: 'GC-20200101-AAAA',
      type: 'general-contact' as const,
      createdAt: new Date(Date.now() - 2000).toISOString(),
      status: 'new' as const,
      payload: contactPayload,
      meta: {},
      fingerprint: fp,
    };
    // Insert an old record (outside a 1s window) — a repeat must be allowed.
    const first = shortWindow.insertIfNew(record, 'key-old-record', fp);
    expect(first.result).toBe('inserted');
    const repeat = shortWindow.insertIfNew({ ...record, reference: 'GC-20200101-BBBB' }, 'key-new-record', fp);
    expect(repeat.result).toBe('inserted');
    shortWindow.close();
  });

  test('reference uniqueness survives many rapid inserts', async () => {
    const refs = new Set<string>();
    for (let i = 0; i < 12; i += 1) {
      const res = await post(validBody({ subject: `Rapid unique subject ${i}` }, { idempotencyKey: `idem-rapid-${i}` }));
      expect(res.status).toBe(201);
      refs.add((await res.json()).reference);
    }
    expect(refs.size).toBe(12);
  });
});

describe('persistent storage and rate limiting', () => {
  test('records persist across store restarts', async () => {
    const path = 'tests/v2/.tmp-restart.sqlite';
    rmSync(path, { force: true });
    const a = new SqliteRequestStore(path);
    const fp = hashFingerprint('content', 's');
    a.insertIfNew(
      {
        reference: 'GC-20200101-PERS',
        type: 'general-contact',
        createdAt: new Date().toISOString(),
        status: 'new',
        payload: contactPayload,
        meta: {},
        fingerprint: fp,
      },
      'restart-key',
      fp,
    );
    a.setNotificationState('GC-20200101-PERS', 'owner', 'failed', 2, 'smtp down');
    a.close();

    const b = new SqliteRequestStore(path);
    const record = b.get('GC-20200101-PERS');
    expect(record).not.toBeNull();
    expect(record?.ownerNotification.state).toBe('failed');
    expect(record?.ownerNotification.attempts).toBe(2);
    b.close();
    rmSync(path, { force: true });
    rmSync(`${path}-wal`, { force: true });
    rmSync(`${path}-shm`, { force: true });
  });

  test('rate limit counters persist in the database', async () => {
    const path = 'tests/v2/.tmp-ratelimit.sqlite';
    rmSync(path, { force: true });
    const a = new SqliteRequestStore(path);
    expect(a.rateLimitAllow('client-x', 2, 60000)).toBe(true);
    expect(a.rateLimitAllow('client-x', 2, 60000)).toBe(true);
    a.close();
    const b = new SqliteRequestStore(path);
    // Third hit within the window is denied even after a restart.
    expect(b.rateLimitAllow('client-x', 2, 60000)).toBe(false);
    b.close();
    rmSync(path, { force: true });
    rmSync(`${path}-wal`, { force: true });
    rmSync(`${path}-shm`, { force: true });
  });

  test('fingerprints in storage are protected hashes, not raw content', async () => {
    const record = store.list().find((r) => r.reference.startsWith('GC-'));
    expect(record).toBeDefined();
    expect(record?.fingerprintHash).toMatch(/^[a-f0-9]{64}$/);
    expect(record?.fingerprintHash).not.toContain('test@example.com');
  });
});

describe('notification failure recovery and retry mechanism', () => {
  test('email failure never blocks acceptance; retry queue delivers later without duplicating', async () => {
    mailer.failuresBeforeSuccess = 2;
    const res = await post(validBody({ subject: 'Notification recovery probe' }, { idempotencyKey: 'idem-notify-01' }));
    expect(res.status).toBe(201);
    const reference = ((await res.json()) as { reference: string }).reference;

    const record = store.get(reference);
    // Both notifications failed initially (mailer failing).
    expect(['failed', 'sent']).toContain(record?.ownerNotification.state ?? 'none');

    // Run the retry queue until the mailer recovers.
    let attempts = 0;
    while (attempts < 6) {
      attempts += 1;
      await processNotificationQueue(store, mailer, 'owner', (env) =>
        composeOwnerNotification(env, 'owner@example.test', 'no-reply@agence25.example'),
      );
      await processNotificationQueue(store, mailer, 'receipt', (env) =>
        composeCustomerReceipt(env, 'no-reply@agence25.example'),
      );
      const updated = store.get(reference);
      if (updated?.ownerNotification.state === 'sent' && updated?.receiptNotification.state === 'sent') break;
    }
    const final = store.get(reference);
    expect(final?.ownerNotification.state).toBe('sent');
    expect(final?.receiptNotification.state).toBe('sent');

    // A further queue run must not send duplicates.
    const sentCount = mailer.sent.filter((m) => m.subject.includes(reference)).length;
    await processNotificationQueue(store, mailer, 'owner', (env) =>
      composeOwnerNotification(env, 'owner@example.test', 'no-reply@agence25.example'),
    );
    expect(mailer.sent.filter((m) => m.subject.includes(reference)).length).toBe(sentCount);
    mailer.failuresBeforeSuccess = 0;
  });

  test('acceptance response never claims email delivery', async () => {
    mailer.failuresBeforeSuccess = 99;
    const res = await post(validBody({ subject: 'Honest acceptance probe' }, { idempotencyKey: 'idem-honest-01' }));
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(Object.keys(body)).toEqual(['reference']);
    mailer.failuresBeforeSuccess = 0;
  });
});

describe('rate limiting over HTTP', () => {
  test('persistent 429 after allowance is exhausted', async () => {
    const path = 'tests/v2/.tmp-rl-server.sqlite';
    rmSync(path, { force: true });
    const rlStore = new SqliteRequestStore(path);
    const rlServer = createRequestServer({
      deps: {
        store: rlStore,
        mailer: new MockMailer(),
        rateLimiter: { allow: (key: string) => Promise.resolve(rlStore.rateLimitAllow(key, 2, 60000)) },
        allowedServices: SERVICES,
        ownerNotificationAddress: 'owner@example.test',
        senderAddress: 'no-reply@agence25.example',
        sendCustomerReceipt: false,
        fingerprintSecret: 'test-fingerprint-secret',
        composeOwnerNotification: (env) => composeOwnerNotification(env, 'owner@example.test', 'no-reply@agence25.example'),
        composeCustomerReceipt: (env) => composeCustomerReceipt(env, 'no-reply@agence25.example'),
      },
    });
    await new Promise<void>((resolve) => rlServer.listen(0, '127.0.0.1', resolve));
    const address = rlServer.address();
    const url = address && typeof address === 'object' ? `http://127.0.0.1:${address.port}` : '';
    const send = (n: number) =>
      fetch(`${url}/api/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payload: { ...contactPayload, subject: `Rate limit probe ${n}`, message: `Distinct body ${n}` },
          meta: { elapsedMs: 9000, idempotencyKey: `rl-key-${n}` },
        }),
      });
    expect((await send(1)).status).toBe(201);
    expect((await send(2)).status).toBe(201);
    expect((await send(3)).status).toBe(429);
    const body = await (await send(4)).json();
    expect(body.error).toBe('rate-limited');
    rlStore.close();
    await new Promise((resolve) => rlServer.close(resolve));
    rmSync(path, { force: true });
    rmSync(`${path}-wal`, { force: true });
    rmSync(`${path}-shm`, { force: true });
  });
});

describe('management operations on the persistent store', () => {
  test('review, filter, status transitions, export and delete', async () => {
    const all = store.list();
    expect(all.length).toBeGreaterThan(0);
    const reference = all[0].reference;
    expect(store.updateStatus(reference, 'in-review')).toBe(true);
    expect(store.get(reference)?.status).toBe('in-review');
    expect(store.list({ status: 'in-review' }).some((r) => r.reference === reference)).toBe(true);
    const exported = JSON.parse(store.exportAll());
    expect(Array.isArray(exported)).toBe(true);
    expect(store.delete(reference)).toBe(true);
    expect(store.get(reference)).toBeNull();
  });
});
