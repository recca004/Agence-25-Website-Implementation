/**
 * In-memory test double (v2.0) implementing the same PersistentStore contract
 * as the SQLite store. Used for fast unit tests; production uses
 * SqliteRequestStore. Management operations mirror the persistent store.
 */

import { RequestStatus } from '../src/lib/requests/contract';
import { PersistentStore, StoredRequest } from './request-handler';
import { InsertOutcome } from './sqlite-request-store';

export class MemoryRequestStore implements PersistentStore {
  private readonly records = new Map<string, StoredRequest>();
  private readonly idempotencyKeys = new Map<string, string>();
  private readonly fingerprints = new Map<string, { reference: string; createdMs: number }>();
  readonly notificationStates = new Map<string, { owner: string; receipt: string }>();

  constructor(
    private readonly duplicateWindowMs = 24 * 60 * 60 * 1000,
    private readonly nowFn: () => number = () => Date.now(),
  ) {}

  insertIfNew(record: StoredRequest, idempotencyKey: string | null, fingerprintHash: string): InsertOutcome | { result: 'collision' } {
    if (idempotencyKey) {
      const existing = this.idempotencyKeys.get(idempotencyKey);
      if (existing) return { result: 'idempotent-retry', reference: existing };
    }
    const since = this.nowFn() - this.duplicateWindowMs;
    const duplicate = this.fingerprints.get(fingerprintHash);
    if (duplicate && duplicate.createdMs >= since) return { result: 'duplicate' };
    if (this.records.has(record.reference)) return { result: 'collision' };
    this.records.set(record.reference, record);
    if (idempotencyKey) this.idempotencyKeys.set(idempotencyKey, record.reference);
    this.fingerprints.set(fingerprintHash, { reference: record.reference, createdMs: this.nowFn() });
    this.notificationStates.set(record.reference, { owner: 'pending', receipt: 'pending' });
    return { result: 'inserted' };
  }

  setNotificationState(reference: string, kind: 'owner' | 'receipt', state: 'pending' | 'sent' | 'failed'): boolean {
    const states = this.notificationStates.get(reference);
    if (!states) return false;
    states[kind] = state;
    return true;
  }

  /* ---------------- management operations ---------------- */

  list(filter?: { status?: RequestStatus; type?: string }): StoredRequest[] {
    return [...this.records.values()]
      .filter((r) => (!filter?.status || r.status === filter.status) && (!filter?.type || r.type === filter.type))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  get(reference: string): StoredRequest | null {
    return this.records.get(reference) ?? null;
  }

  updateStatus(reference: string, status: RequestStatus): boolean {
    const record = this.records.get(reference);
    if (!record) return false;
    record.status = status;
    return true;
  }

  exportAll(): string {
    return JSON.stringify([...this.records.values()], null, 2);
  }

  delete(reference: string): boolean {
    const record = this.records.get(reference);
    if (!record) return false;
    this.records.delete(reference);
    return true;
  }

  count(): number {
    return this.records.size;
  }
}

/** Fixed-window rate limiter, keyed per client. Suitable for a single instance. */
export class MemoryRateLimiter {
  private readonly windows = new Map<string, { windowStart: number; count: number }>();

  constructor(
    private readonly limit = 5,
    private readonly windowMs = 10 * 60 * 1000,
    private readonly nowFn: () => number = () => Date.now(),
  ) {}

  async allow(key: string): Promise<boolean> {
    const now = this.nowFn();
    const entry = this.windows.get(key);
    if (!entry || now - entry.windowStart >= this.windowMs) {
      this.windows.set(key, { windowStart: now, count: 1 });
      return true;
    }
    entry.count += 1;
    return entry.count <= this.limit;
  }
}
