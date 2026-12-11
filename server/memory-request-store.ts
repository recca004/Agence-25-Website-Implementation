/**
 * Minimal private request store (v1.11) — reference implementation.
 *
 * In-memory for local integration testing; the same interface maps onto a
 * small SQLite file or the approved host's database in production. Provides
 * the authorised management operations: review (list/get), export (JSON) and
 * delete, plus status transitions following the documented workflow.
 */

import { RequestStatus } from '../src/lib/requests/contract';
import { RequestStore, StoredRequest } from './request-handler';

export class MemoryRequestStore implements RequestStore {
  private readonly records = new Map<string, StoredRequest>();
  private readonly fingerprints = new Map<string, string>();

  async insertIfNew(record: StoredRequest): Promise<boolean> {
    if (this.fingerprints.has(record.fingerprint)) return false;
    this.records.set(record.reference, record);
    this.fingerprints.set(record.fingerprint, record.reference);
    return true;
  }

  async findByFingerprint(fingerprint: string): Promise<StoredRequest | null> {
    const reference = this.fingerprints.get(fingerprint);
    return reference ? this.records.get(reference) ?? null : null;
  }

  /* ---------------- management operations ---------------- */

  list(filter?: { status?: RequestStatus; type?: string }): StoredRequest[] {
    return [...this.records.values()]
      .filter(
        (r) =>
          (!filter?.status || r.status === filter.status) && (!filter?.type || r.type === filter.type),
      )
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

  /** JSON export for the authorised owner (backup, migration, legal requests). */
  exportAll(): string {
    return JSON.stringify([...this.records.values()], null, 2);
  }

  delete(reference: string): boolean {
    const record = this.records.get(reference);
    if (!record) return false;
    this.records.delete(reference);
    this.fingerprints.delete(record.fingerprint);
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
