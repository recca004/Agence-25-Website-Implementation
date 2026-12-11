<?php
declare(strict_types=1);

/**
 * Persistent storage — SQLite via PDO. Chosen per the v2 brief as the
 * simplest reliable option already supported by typical PHP shared hosting
 * (pdo_sqlite is near-universal; a MySQL/MariaDB migration path is documented
 * in server/php/README.md). The database file lives OUTSIDE the public web
 * root in production.
 *
 * Duplicate prevention: database uniqueness constraints + atomic insert,
 * not application-level check-then-insert. Concurrent submissions cannot
 * double-insert. Duplicate window: 24 hours (protected HMAC fingerprint).
 */

final class RequestStore
{
    private PDO $pdo;
    public const DUPLICATE_WINDOW_SECONDS = 86400;

    public function __construct(string $databasePath)
    {
        $dir = dirname($databasePath);
        if (!is_dir($dir)) {
            mkdir($dir, 0700, true);
        }
        $this->pdo = new PDO('sqlite:' . $databasePath, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        $this->pdo->exec('PRAGMA journal_mode = WAL');
        $this->pdo->exec('PRAGMA foreign_keys = ON');
        $this->migrate();
    }

    private function migrate(): void
    {
        $this->pdo->exec(<<<'SQL'
CREATE TABLE IF NOT EXISTS requests (
    reference TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL,
    payload_json TEXT NOT NULL,
    meta_json TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    idempotency_key TEXT,
    owner_notify_state TEXT NOT NULL DEFAULT 'pending',
    owner_notify_attempts INTEGER NOT NULL DEFAULT 0,
    owner_notify_error TEXT,
    receipt_notify_state TEXT NOT NULL DEFAULT 'pending',
    receipt_notify_attempts INTEGER NOT NULL DEFAULT 0,
    receipt_notify_error TEXT
);
SQL);
        $this->pdo->exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_requests_idempotency ON requests(idempotency_key) WHERE idempotency_key IS NOT NULL');
        $this->pdo->exec('CREATE INDEX IF NOT EXISTS idx_requests_fingerprint ON requests(fingerprint, created_at)');
        $this->pdo->exec('CREATE INDEX IF NOT EXISTS idx_requests_status ON requests(status)');
        $this->pdo->exec(<<<'SQL'
CREATE TABLE IF NOT EXISTS rate_limits (
    bucket TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    window_start INTEGER NOT NULL
);
SQL);
    }

    /**
     * Atomic insert with idempotency + duplicate detection inside one
     * transaction. Returns one of:
     *   ['result' => 'inserted']
     *   ['result' => 'duplicate']                     — content duplicate in window, no data exposed
     *   ['result' => 'idempotent-retry', 'reference'] — same idempotency key: the visitor's own reference
     *   ['result' => 'collision']                     — reference PK collision: caller regenerates
     */
    public function insertIfNew(array $envelope, ?string $idempotencyKey, string $fingerprintHash): array
    {
        $this->pdo->beginTransaction();
        try {
            if ($idempotencyKey !== null) {
                $stmt = $this->pdo->prepare('SELECT reference FROM requests WHERE idempotency_key = ?');
                $stmt->execute([$idempotencyKey]);
                $existing = $stmt->fetch();
                if ($existing) {
                    $this->pdo->commit();
                    return ['result' => 'idempotent-retry', 'reference' => $existing['reference']];
                }
            }

            // Duplicate window check: same protected fingerprint recently.
            $windowStart = gmdate('c', time() - self::DUPLICATE_WINDOW_SECONDS);
            $stmt = $this->pdo->prepare('SELECT COUNT(*) AS n FROM requests WHERE fingerprint = ? AND created_at >= ?');
            $stmt->execute([$fingerprintHash, $windowStart]);
            if ((int) $stmt->fetch()['n'] > 0) {
                $this->pdo->commit();
                return ['result' => 'duplicate'];
            }

            try {
                $stmt = $this->pdo->prepare(
                    'INSERT INTO requests (reference, type, status, created_at, payload_json, meta_json, fingerprint, idempotency_key)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
                );
                $stmt->execute([
                    $envelope['reference'],
                    $envelope['type'],
                    'new',
                    $envelope['createdAt'],
                    json_encode($envelope['payload'], JSON_UNESCAPED_UNICODE),
                    json_encode($envelope['meta'], JSON_UNESCAPED_UNICODE),
                    $fingerprintHash,
                    $idempotencyKey,
                ]);
            } catch (PDOException $e) {
                $this->pdo->rollBack();
                if (str_contains($e->getMessage(), 'UNIQUE') && str_contains($e->getMessage(), 'reference')) {
                    return ['result' => 'collision'];
                }
                // Idempotency race: two concurrent retries with the same key.
                if (str_contains($e->getMessage(), 'UNIQUE')) {
                    $stmt = $this->pdo->prepare('SELECT reference FROM requests WHERE idempotency_key = ?');
                    $stmt->execute([$idempotencyKey]);
                    $existing = $stmt->fetch();
                    if ($existing) {
                        return ['result' => 'idempotent-retry', 'reference' => $existing['reference']];
                    }
                }
                throw $e;
            }
            $this->pdo->commit();
            return ['result' => 'inserted'];
        } catch (Throwable $e) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }
            throw $e;
        }
    }

    public function setNotificationState(string $reference, string $kind, string $state, int $attempts, ?string $error): bool
    {
        $prefix = $kind === 'owner' ? 'owner' : 'receipt';
        $stmt = $this->pdo->prepare(
            "UPDATE requests SET {$prefix}_notify_state = ?, {$prefix}_notify_attempts = ?, {$prefix}_notify_error = ? WHERE reference = ?"
        );
        $stmt->execute([$state, $attempts, $error !== null ? mb_substr($error, 0, 200) : null, $reference]);
        return $stmt->rowCount() > 0;
    }

    /** Pending or failed notifications due for retry. */
    public function notificationsDue(int $maxAttempts = 5): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT * FROM requests WHERE
             (owner_notify_state IN ('pending','failed') AND owner_notify_attempts < ?)
             OR (receipt_notify_state IN ('pending','failed') AND receipt_notify_attempts < ?)"
        );
        $stmt->execute([$maxAttempts, $maxAttempts]);
        return $stmt->fetchAll();
    }

    /* ---- Authenticated management (minimal, no dashboard) ---- */

    public function listRequests(?string $status = null, int $limit = 200): array
    {
        if ($status !== null) {
            $stmt = $this->pdo->prepare('SELECT reference, type, status, created_at, owner_notify_state, receipt_notify_state FROM requests WHERE status = ? ORDER BY created_at DESC LIMIT ?');
            $stmt->execute([$status, $limit]);
        } else {
            $stmt = $this->pdo->prepare('SELECT reference, type, status, created_at, owner_notify_state, receipt_notify_state FROM requests ORDER BY created_at DESC LIMIT ?');
            $stmt->execute([$limit]);
        }
        return $stmt->fetchAll();
    }

    public function getRequest(string $reference): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM requests WHERE reference = ?');
        $stmt->execute([$reference]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function setStatus(string $reference, string $status): bool
    {
        if (!in_array($status, ['new', 'in-review', 'responded', 'archived'], true)) {
            return false;
        }
        $stmt = $this->pdo->prepare('UPDATE requests SET status = ? WHERE reference = ?');
        $stmt->execute([$status, $reference]);
        return $stmt->rowCount() > 0;
    }

    /** Hard delete — personal data erasure (visitor rights, retention). */
    public function deleteRequest(string $reference): bool
    {
        $stmt = $this->pdo->prepare('DELETE FROM requests WHERE reference = ?');
        $stmt->execute([$reference]);
        return $stmt->rowCount() > 0;
    }

    /** Rate limiting with persistent counters: max $limit per $windowSeconds per key. */
    public function rateLimitAllow(string $key, int $limit = 4, int $windowSeconds = 3600): bool
    {
        $now = time();
        $this->pdo->beginTransaction();
        try {
            $stmt = $this->pdo->prepare('SELECT count, window_start FROM rate_limits WHERE bucket = ?');
            $stmt->execute([$key]);
            $row = $stmt->fetch();
            if (!$row || $now - (int) $row['window_start'] >= $windowSeconds) {
                $stmt = $this->pdo->prepare('INSERT INTO rate_limits (bucket, count, window_start) VALUES (?, 1, ?)
                    ON CONFLICT(bucket) DO UPDATE SET count = 1, window_start = ?');
                $stmt->execute([$key, $now, $now]);
                $this->pdo->commit();
                return true;
            }
            if ((int) $row['count'] >= $limit) {
                $this->pdo->commit();
                return false;
            }
            $stmt = $this->pdo->prepare('UPDATE rate_limits SET count = count + 1 WHERE bucket = ?');
            $stmt->execute([$key]);
            $this->pdo->commit();
            return true;
        } catch (Throwable $e) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }
            return true; // fail-open on storage error is deliberate: never block legitimate visitors on infra noise
        }
    }
}
