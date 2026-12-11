<?php
declare(strict_types=1);

/**
 * Public request endpoint — POST /api/request.php
 *
 * Implements the identical acceptance workflow as the TypeScript reference
 * (server/request-handler.ts):
 *   201 { reference } — accepted and durably stored (also idempotent retries)
 *   400 { issues }    — controlled validation failure
 *   409               — content duplicate inside the duplicate window
 *   429               — rate limited
 *   500               — controlled storage failure
 *
 * Email delivery never affects acceptance. Honeypot hits are silently
 * accepted-but-discarded (no storage, no signal to bots).
 */

require_once dirname(__DIR__, 2) . '/lib/bootstrap.php';

// Method + content-type boundary.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    jsonResponse(405, ['error' => 'method-not-allowed']);
}
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') === false) {
    jsonResponse(400, ['issues' => [['field' => 'body', 'message' => 'Invalid JSON.']]]);
}

// Origin restriction: browsers send Origin on cross-site posts. Absent Origin
// (same-site navigation POSTs) is accepted; foreign origins are rejected.
$cfg = config();
$origin = $_SERVER['HTTP_ORIGIN'] ?? null;
if ($origin !== null && !in_array($origin, $cfg['allowedOrigins'], true)) {
    jsonResponse(403, ['error' => 'origin-not-allowed']);
}

// Body size limit before decoding — 64 KiB is far beyond legitimate use.
$raw = file_get_contents('php://input', false, null, 0, 65537);
if ($raw === false || strlen($raw) > 65536) {
    jsonResponse(413, ['error' => 'body-too-large']);
}
$decoded = json_decode($raw, true);
if (!is_array($decoded)) {
    jsonResponse(400, ['issues' => [['field' => 'body', 'message' => 'Invalid JSON.']]]);
}

$payload = $decoded['payload'] ?? null;
$meta = validateMeta($decoded['meta'] ?? null);

// 1. Validation — controlled issues, never uncaught exceptions.
$issues = validatePayload($payload);
if (count($issues) > 0) {
    jsonResponse(400, ['issues' => $issues]);
}

// 2. Spam: honeypot hits are silently accepted-but-discarded.
$spam = assessSpam($meta);
if ($spam['spam'] && in_array('honeypot-filled', $spam['reasons'], true)) {
    jsonResponse(201, ['reference' => 'discarded']);
}

// 3. Rate limiting with persistent counters.
$store = new RequestStore($cfg['databasePath']);
if (!$store->rateLimitAllow(clientKey($cfg['fingerprintSecret']), $cfg['rateLimit'])) {
    jsonResponse(429, ['error' => 'rate-limited']);
}

// 4. Persist atomically with reference-collision regeneration.
$now = gmdate('c');
$type = requestTypeFor($payload);
$fingerprint = hashFingerprint(normalizedContent($payload), $cfg['fingerprintSecret']);
$idempotencyKey = $meta['idempotencyKey'] ?? null;

$envelope = null;
for ($attempt = 0; $attempt < 4; $attempt++) {
    $envelope = [
        'reference' => createReference($type),
        'type' => $type,
        'createdAt' => $now,
        'status' => 'new',
        'payload' => $payload,
        'meta' => $meta,
    ];
    try {
        $outcome = $store->insertIfNew($envelope, $idempotencyKey, $fingerprint);
    } catch (Throwable) {
        jsonResponse(500, ['error' => 'storage-failure']);
    }
    if ($outcome['result'] === 'collision') {
        continue;
    }
    if ($outcome['result'] === 'duplicate') {
        jsonResponse(409, ['error' => 'duplicate']);
    }
    if ($outcome['result'] === 'idempotent-retry') {
        // The visitor's OWN reference — never another visitor's data.
        jsonResponse(201, ['reference' => $outcome['reference']]);
    }
    break;
}
if ($outcome['result'] === 'collision') {
    jsonResponse(500, ['error' => 'storage-failure']);
}

// 5. Durable acceptance achieved — respond immediately. Notifications stay
//    'pending' and are delivered by the retry worker (cron-triggered). This
//    decouples response latency and acceptance from mail transport health:
//    a slow or unreachable MTA can never hang or fail a visitor's submission.
//    The install cron (see README) is therefore REQUIRED, not optional.

jsonResponse(201, ['reference' => $envelope['reference']]);
