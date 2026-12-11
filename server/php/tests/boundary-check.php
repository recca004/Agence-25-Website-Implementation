<?php
declare(strict_types=1);

/**
 * HTTP boundary test client for the PHP adapter — exercises the real HTTP
 * contract of server/php/public (same scenarios as tests/v2/http-boundary.test.ts).
 *
 * Usage (the server is managed externally so this client stays a pure HTTP
 * test harness):
 *   1. Start the built-in server:
 *      php -d extension=pdo_sqlite -d extension=sqlite3 -d extension=mbstring \
 *        -S 127.0.0.1:8899 -t server/php/public
 *      with the environment variables documented in README.md
 *      (A25_REQUESTS_DB, A25_FINGERPRINT_SECRET, A25_ADMIN_TOKEN,
 *       A25_OWNER_ADDRESS, A25_SENDER_ADDRESS, A25_RATE_LIMIT=4,
 *       A25_MAIL_DRIVER=log, A25_MAIL_LOG=<path>).
 *   2. Run: php server/php/tests/boundary-check.php [base-url] [admin-token]
 *      Defaults: http://127.0.0.1:8899 and the A25_ADMIN_TOKEN env var.
 */

$base = $argv[1] ?? 'http://127.0.0.1:8899';
$token = $argv[2] ?? (getenv('A25_ADMIN_TOKEN') ?: '');
if ($token === '') {
    fwrite(STDERR, "Admin token required (argv[2] or A25_ADMIN_TOKEN)\n");
    exit(1);
}

$pass = 0; $fail = 0;

function post(string $base, string $path, $body, array $headers = []): array {
    $h = array_merge(['Content-Type: application/json'], $headers);
    $ctx = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => implode("\r\n", $h),
        'content' => is_string($body) ? $body : json_encode($body),
        'ignore_errors' => true,
        'timeout' => 8,
    ]]);
    $result = @file_get_contents($base . $path, false, $ctx);
    $status = 0;
    if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) { $status = (int) $m[1]; }
    return ['status' => $status, 'json' => json_decode((string) $result, true)];
}

function check(string $name, bool $condition, $details = null): void {
    global $pass, $fail;
    if ($condition) { $pass++; echo "  pass  $name\n"; }
    else { $fail++; echo "  FAIL  $name  " . json_encode($details) . "\n"; }
}

function validContact(array $overrides = []): array {
    return [
        'payload' => array_merge([
            'kind' => 'contact', 'name' => 'Test Visitor', 'email' => 'visitor@example.test',
            'reason' => 'general-question', 'subject' => 'Hello there',
            'message' => 'This is a test message of sufficient length.',
        ], $overrides),
        'meta' => ['elapsedMs' => 9000, 'locale' => 'en'],
    ];
}

echo "PHP adapter HTTP boundary tests\n";

$r = post($base, '/api/request.php', validContact());
check('valid contact returns 201', $r['status'] === 201, $r['status']);
check('reference format', isset($r['json']['reference']) && preg_match('/^GC-\d{8}-[0-9A-F]{4}$/', $r['json']['reference']) === 1, $r['json']);

$keyed = validContact();
$keyed['meta']['idempotencyKey'] = 'test-idem-' . bin2hex(random_bytes(6));
$keyed['payload']['email'] = 'idempotent@example.test';
$r1 = post($base, '/api/request.php', $keyed);
$r2 = post($base, '/api/request.php', $keyed);
check('idempotent retry returns 201', $r1['status'] === 201 && $r2['status'] === 201, [$r1['status'], $r2['status']]);
check('idempotent retry returns SAME reference', ($r1['json']['reference'] ?? null) === ($r2['json']['reference'] ?? null), [$r1['json'], $r2['json']]);

$dup = validContact();
$dup['payload']['email'] = 'duplicate@example.test';
$dup['meta']['idempotencyKey'] = 'key-a-' . bin2hex(random_bytes(5));
post($base, '/api/request.php', $dup);
$dup['meta']['idempotencyKey'] = 'key-b-' . bin2hex(random_bytes(5));
$r = post($base, '/api/request.php', $dup);
check('duplicate content rejected 409', $r['status'] === 409, $r['status']);

$r = post($base, '/api/request.php', '{not json');
check('invalid JSON returns 400', $r['status'] === 400, $r['status']);

$bad = validContact();
$bad['payload']['kind'] = 'hacking';
$bad['payload']['email'] = 'unk@example.test';
$r = post($base, '/api/request.php', $bad);
check('unknown kind returns 400', $r['status'] === 400, $r['status']);

$bad = validContact();
$bad['payload']['name'] = 42;
$bad['payload']['email'] = 'types@example.test';
$r = post($base, '/api/request.php', $bad);
check('incorrect field type returns 400', $r['status'] === 400, $r['status']);

$bad = validContact();
$bad['payload']['reason'] = 'not-a-real-reason';
$bad['payload']['email'] = 'enum@example.test';
$r = post($base, '/api/request.php', $bad);
check('unsupported enum returns 400', $r['status'] === 400, $r['status']);

$bad = validContact();
$bad['payload']['name'] = "Evil\nBcc: spam@example.com";
$bad['payload']['email'] = 'inj@example.test';
$r = post($base, '/api/request.php', $bad);
check('header injection rejected 400', $r['status'] === 400, $r['status']);

$hp = validContact();
$hp['payload']['email'] = 'bot@example.test';
$hp['meta']['honeypot'] = 'spammy';
$r = post($base, '/api/request.php', $hp);
check('honeypot accepted-and-discarded', $r['status'] === 201 && ($r['json']['reference'] ?? '') === 'discarded', $r);
$list = post($base, '/api/admin.php', ['action' => 'list'], ["Authorization: Bearer $token"]);
check('honeypot never stored', strpos((string) json_encode($list['json']), 'bot@example.test') === false, null);

$r = post($base, '/api/request.php', validContact(), ['Origin: https://evil.example.com']);
check('foreign origin rejected 403', $r['status'] === 403, $r['status']);

$sawRateLimit = false;
for ($i = 0; $i < 6; $i++) {
    $rl = validContact();
    $rl['payload']['email'] = "rl{$i}@example.test";
    $r = post($base, '/api/request.php', $rl);
    if ($r['status'] === 429) { $sawRateLimit = true; break; }
}
check('rate limiting engages (429)', $sawRateLimit, null);

$r = post($base, '/api/admin.php', ['action' => 'list']);
check('admin without token rejected 401', $r['status'] === 401, $r['status']);
$r = post($base, '/api/admin.php', ['action' => 'list'], ['Authorization: Bearer wrong']);
check('admin wrong token rejected 401', $r['status'] === 401, $r['status']);

$r = post($base, '/api/admin.php', ['action' => 'list'], ["Authorization: Bearer $token"]);
check('admin list works', $r['status'] === 200 && is_array($r['json']['requests'] ?? null), $r['status']);
$ref = $r['json']['requests'][0]['reference'] ?? null;
check('list exposes references', is_string($ref), $ref);
if ($ref) {
    $r = post($base, '/api/admin.php', ['action' => 'get', 'reference' => $ref], ["Authorization: Bearer $token"]);
    check('admin get works', $r['status'] === 200, $r['status']);
    $r = post($base, '/api/admin.php', ['action' => 'set-status', 'reference' => $ref, 'status' => 'in-review'], ["Authorization: Bearer $token"]);
    check('admin set-status works', $r['status'] === 200 && ($r['json']['ok'] ?? false) === true, $r);
}

$r = post($base, '/api/notify-worker.php', [], ["Authorization: Bearer $token"]);
check('worker runs with token', $r['status'] === 200 && isset($r['json']['processed']), $r);
check('worker delivered mail', ($r['json']['sent'] ?? 0) > 0, $r['json']);
$r = post($base, '/api/notify-worker.php', []);
check('worker without token rejected 401', $r['status'] === 401, $r['status']);

// Verify actual composed messages through the log driver — the real content
// a visitor and owner would receive.
$mailLog = getenv('A25_MAIL_LOG') ?: '';
$logLines = $mailLog !== '' && is_file($mailLog) ? array_filter(array_map('trim', explode("\n", (string) file_get_contents($mailLog)))) : [];
$messages = array_map(fn($l) => json_decode($l, true), $logLines);
check('mail log has composed messages', count($messages) > 0, count($messages));
$receipts = array_filter($messages, fn($m) => is_array($m) && strpos($m['subject'] ?? '', 'GC-') !== false && ($m['to'] ?? '') !== 'owner@example.test');
check('customer receipts carry references', count($receipts) > 0, null);
$ownerMails = array_filter($messages, fn($m) => is_array($m) && ($m['to'] ?? '') === 'owner@example.test');
check('owner notifications composed', count($ownerMails) > 0, null);
$injectionSafe = true;
foreach ($messages as $m) {
    if (!is_array($m)) { continue; }
    foreach (['to', 'from', 'subject'] as $h) {
        if (preg_match('/[\r\n]/', (string) ($m[$h] ?? ''))) { $injectionSafe = false; }
    }
}
check('no CR/LF in any composed header field', $injectionSafe, null);
$noPromise = true;
foreach ($receipts as $m) {
    if (preg_match('/within 24 hours|within 48 hours|guaranteed response/i', (string) ($m['text'] ?? ''))) { $noPromise = false; }
}
check('receipts promise no response time', $noPromise, null);

$r = post($base, '/api/admin.php', ['action' => 'list'], ["Authorization: Bearer $token"]);
$row = null;
foreach (($r['json']['requests'] ?? []) as $candidate) {
    if (($candidate['reference'] ?? '') !== '' && in_array($candidate['owner_notify_state'] ?? '', ['sent'], true)) { $row = $candidate; break; }
}
$row = $row ?? (($r['json']['requests'] ?? [null])[0] ?? null);
check('notification states persisted (never silently lost)', $row !== null && in_array($row['owner_notify_state'], ['pending', 'sent', 'failed'], true), $row ? $row['owner_notify_state'] : null);
check('worker delivery reflected in states', $row !== null && $row['owner_notify_state'] === 'sent', $row ? $row['owner_notify_state'] : null);

if ($ref) {
    $r = post($base, '/api/admin.php', ['action' => 'delete', 'reference' => $ref], ["Authorization: Bearer $token"]);
    check('admin delete works', $r['status'] === 200 && ($r['json']['deleted'] ?? false) === true, $r);
}

$r = post($base, '/api/request.php', json_encode(['payload' => str_repeat('x', 70000)]));
check('oversized body rejected 413', $r['status'] === 413, $r['status']);

$ctx = stream_context_create(['http' => ['method' => 'GET', 'ignore_errors' => true]]);
@file_get_contents($base . '/api/request.php', false, $ctx);
$status = 0;
if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) { $status = (int) $m[1]; }
check('GET rejected 405', $status === 405, $status);

echo "\n$pass passed, $fail failed\n";
if ($fail > 0) { exit(1); }
echo "PHP adapter boundary: all green\n";
