/**
 * Persistent request store (v2.0) — SQLite reference implementation.
 *
 * Replaces the v1.11 in-memory store for production preparation:
 * - Durable records in a single SQLite file stored OUTSIDE the public web root.
 * - Atomic insertion through UNIQUE constraints (reference, idempotency key)
 *   inside transactions, so concurrent submissions cannot create duplicates.
 * - Protected duplicate fingerprints: HMAC-SHA256 of the normalised content
 *   with a server-side secret, never raw visitor text.
 * - Duplicate detection window: repeat submissions after the window are
 *   legitimate new requests.
 * - Persisted notification states (pending/sent/failed + attempts + error)
 *   so the retry mechanism survives restarts.
 * - Persistent fixed-window rate-limit counters.
 * - Authorised management operations: list/get, status transitions, export,
 *   delete.
 *
 * The file lives wherever the adapter points it — production hosting keeps it
 * outside any servable directory. bun:sqlite is used for the reference
 * implementation and local integration tests; the PHP adapter maps the same
 * schema onto the host's database.
 */

import { createHmac } from 'node:crypto';
import { Database } from 'bun:sqlite';
import { RequestStatus } from '../src/lib/requests/contract';
import { StoredRequest } from './request-handler';

export type NotificationKind = 'owner' | 'receipt';
export type NotificationState = 'pending' | 'sent' | 'failed';

export interface NotificationStatus {
  state: NotificationState;
  attempts: number;
  lastError: string | null;
}

export interface StoredRecord extends StoredRequest {
  idempotencyKey: string | null;
  fingerprintHash: string | null;
  ownerNotification: NotificationStatus;
  receiptNotification: NotificationStatus;
}

export type InsertOutcome =
  | { result: 'inserted' }
  | { result: 'idempotent-retry'; reference: string }
  | { result: 'duplicate' };

/** HMAC-SHA256 of normalised content — a database leak reveals no visitor text. */
export function hashFingerprint(normalizedContent: string, secret: string): string {
  return createHmac('sha256', secret).update(normalizedContent).digest('hex');
}

interface Row {
  reference: string;
  idempotency_key: string | null;
  fingerprint_hash: string | null;
  type: string;
  status: string;
  created_at: string;
  payload_json: string;
  meta_json: string;
  owner_state: string;
  owner_attempts: number;
  owner_error: string | null;
  receipt_state: string;
  receipt_attempts: number;
  receipt_error: string | null;
}

function toRecord(row: Row): StoredRecord {
  return {
    reference: row.reference,
    type: row.type as StoredRecord['type'],
    createdAt: row.created_at,
    status: row.status as RequestStatus,
    payload: JSON.parse(row.payload_json),
    meta: JSON.parse(row.meta_json),
    fingerprint: row.fingerprint_hash ?? '',
    idempotencyKey: row.idempotency_key,
    fingerprintHash: row.fingerprint_hash,
    ownerNotification: {
      state: row.owner_state as NotificationState,
      attempts: row.owner_attempts,
      lastError: row.owner_error,
    },
    receiptNotification: {
      state: row.receipt_state as NotificationState,
      attempts: row.receipt_attempts,
      lastError: row.receipt_error,
    },
  };
}

export class SqliteRequestStore {
  private readonly db: Database;

  constructor(
    path: string,
    private readonly duplicateWindowMs = 24 * 60 * 60 * 1000,
    private readonly nowFn: () => number = () => Date.now(),
  ) {
    this.db = new Database(path);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS requests (
        reference TEXT PRIMARY KEY,
        idempotency_key TEXT UNIQUE,
        fingerprint_hash TEXT,
        type TEXT NOT NULL,
        status TEXT NOT NULL,
        created_at TEXT NOT NULL,
        created_ms INTEGER NOT NULL,
        payload_json TEXT NOT NULL,
        meta_json TEXT NOT NULL,
        owner_state TEXT NOT NULL DEFAULT 'pending',
        owner_attempts INTEGER NOT NULL DEFAULT 0,
        owner_error TEXT,
        receipt_state TEXT NOT NULL DEFAULT 'pending',
        receipt_attempts INTEGER NOT NULL DEFAULT 0,
        receipt_error TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_requests_fingerprint ON requests(fingerprint_hash, created_ms);
      CREATE INDEX IF NOT EXISTS idx_requests_status ON requests(status);
    `);
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS rate_limits (
        key TEXT PRIMARY KEY,
        window_start INTEGER NOT NULL,
        count INTEGER NOT NULL
      );
    `);
  }

  close(): void {
    this.db.close();
  }

  /**
   * Atomic insertion with idempotency and duplicate-window semantics:
   * - Same idempotency key → the same visitor retrying: report the original
   *   reference (idempotent-retry), insert nothing, send nothing twice.
   * - Same fingerprint hash within the duplicate window but a different key →
   *   genuine duplicate: reject without exposing the existing reference.
   * - Otherwise insert. A reference collision (primary key, astronomically
   *   unlikely) surfaces as 'collision' so the handler can regenerate.
   */
  insertIfNew(record: StoredRequest, idempotencyKey: string | null, fingerprintHash: string): InsertOutcome | { result: 'collision' } {
    const nowMs = this.nowFn();
    const insert = this.db.transaction(() => {
      if (idempotencyKey) {
        const existing = this.db
          .query('SELECT reference FROM requests WHERE idempotency_key = ?')
          .get(idempotencyKey) as { reference: string } | null;
        if (existing) return { result: 'idempotent-retry', reference: existing.reference } as InsertOutcome;
      }
      const since = new Date(nowMs - this.duplicateWindowMs).toISOString();
      const duplicate = this.db
        .query('SELECT reference FROM requests WHERE fingerprint_hash = ? AND created_at >= ? LIMIT 1')
        .get(fingerprintHash, since) as { reference: string } | null;
      if (duplicate) return { result: 'duplicate' } as InsertOutcome;
      try {
        this.db
          .query(
            `INSERT INTO requests (reference, idempotency_key, fingerprint_hash, type, status, created_at, created_ms, payload_json, meta_json)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .run(
            record.reference,
            idempotencyKey,
            fingerprintHash,
            record.type,
            record.status,
            record.createdAt,
            nowMs,
            JSON.stringify(record.payload),
            JSON.stringify(record.meta),
          );
      } catch (error) {
        if (String(error).includes('UNIQUE constraint failed: requests.reference')) {
          return { result: 'collision' } as const;
        }
        throw error;
      }
      return { result: 'inserted' } as InsertOutcome;
    });
    return insert();
  }

  /* ---------------- notification state persistence ---------------- */

  setNotificationState(reference: string, kind: NotificationKind, state: NotificationState, attempts: number, error: string | null): boolean {
    const column = kind === 'owner' ? 'owner' : 'receipt';
    const result = this.db
      .query(`UPDATE requests SET ${column}_state = ?, ${column}_attempts = ?, ${column}_error = ? WHERE reference = ?`)
      .run(state, attempts, error, reference);
    return result.changes > 0;
  }

  /** Records with notifications still needing delivery (pending, or failed below the attempt cap). */
  pendingNotifications(kind: NotificationKind, maxAttempts: number): StoredRecord[] {
    const column = kind === 'owner' ? 'owner' : 'receipt';
    const rows = this.db
      .query(
        `SELECT * FROM requests WHERE (${column}_state = 'pending' OR (${column}_state = 'failed' AND ${column}_attempts < ?))
         ORDER BY created_ms ASC`,
      )
      .all(maxAttempts) as Row[];
    return rows.map(toRecord);
  }

  /* ---------------- management operations ---------------- */

  list(filter?: { status?: RequestStatus; type?: string }): StoredRecord[] {
    const rows = this.db.query('SELECT * FROM requests ORDER BY created_ms DESC').all() as Row[];
    return rows
      .map(toRecord)
      .filter((r) => (!filter?.status || r.status === filter.status) && (!filter?.type || r.type === filter.type));
  }

  get(reference: string): StoredRecord | null {
    const row = this.db.query('SELECT * FROM requests WHERE reference = ?').get(reference) as Row | null;
    return row ? toRecord(row) : null;
  }

  updateStatus(reference: string, status: RequestStatus): boolean {
    return this.db.query('UPDATE requests SET status = ? WHERE reference = ?').run(status, reference).changes > 0;
  }

  exportAll(): string {
    const rows = this.db.query('SELECT * FROM requests ORDER BY created_ms DESC').all() as Row[];
    return JSON.stringify(rows.map(toRecord), null, 2);
  }

  delete(reference: string): boolean {
    return this.db.query('DELETE FROM requests WHERE reference = ?').run(reference).changes > 0;
  }

  count(): number {
    return (this.db.query('SELECT COUNT(*) AS n FROM requests').get() as { n: number }).n;
  }

  /* ---------------- persistent rate limiting ---------------- */

  /**
   * Fixed-window rate limiting persisted in the same database, so counters
   * survive restarts and cannot be reset by restarting the process.
   */
  rateLimitAllow(key: string, limit: number, windowMs: number): boolean {
    const now = this.nowFn();
    const apply = this.db.transaction(() => {
      const row = this.db.query('SELECT window_start, count FROM rate_limits WHERE key = ?').get(key) as
        | { window_start: number; count: number }
        | null;
      if (!row || now - row.window_start >= windowMs) {
        this.db
          .query('INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1) ON CONFLICT(key) DO UPDATE SET window_start = ?, count = 1')
          .run(key, now, now);
        return true;
      }
      const count = row.count + 1;
      this.db.query('UPDATE rate_limits SET count = ? WHERE key = ?').run(count, key);
      return count <= limit;
    });
    return apply();
  }
}
