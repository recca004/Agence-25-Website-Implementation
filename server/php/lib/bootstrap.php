<?php
declare(strict_types=1);

/**
 * Shared bootstrap: configuration, storage, common helpers.
 *
 * Configuration is environment-driven — secrets NEVER live in the repository.
 * In production these come from the hosting account's environment or a
 * config file outside the web root (see README).
 */

// Never leak internals into HTTP responses — controlled JSON errors only.
ini_set('display_errors', '0');
error_reporting(0);

require_once __DIR__ . '/validation.php';
require_once __DIR__ . '/storage.php';
require_once __DIR__ . '/notifications.php';

function envOr(string $name, string $default = ''): string
{
    $value = getenv($name);
    return $value === false ? $default : $value;
}

function config(): array
{
    return [
        // Storage outside the public web root in production.
        'databasePath' => envOr('A25_REQUESTS_DB', dirname(__DIR__) . '/storage/requests.sqlite'),
        // Verified sender on the hosting account's domain.
        'senderAddress' => envOr('A25_SENDER_ADDRESS', 'website@agence25.com'),
        // Owner notification destination — owner decision, never committed.
        'ownerAddress' => envOr('A25_OWNER_ADDRESS', ''),
        // HMAC secret protecting duplicate fingerprints — generated at install.
        'fingerprintSecret' => envOr('A25_FINGERPRINT_SECRET', ''),
        // Bearer token protecting admin + worker endpoints — generated at install.
        'adminToken' => envOr('A25_ADMIN_TOKEN', ''),
        // Whether customer receipts are sent (owner decision).
        'sendCustomerReceipt' => envOr('A25_SEND_RECEIPT', '1') === '1',
        // Mail transport: 'mail' (production, PHP mail()) or 'log' (staging
        // verification without real delivery — never for production launch).
        'mailDriver' => envOr('A25_MAIL_DRIVER', 'mail'),
        'mailLogPath' => envOr('A25_MAIL_LOG', dirname(__DIR__) . '/storage/mail.log'),
        // Rate limit: submissions per client key per hour.
        'rateLimit' => (int) envOr('A25_RATE_LIMIT', '4'),
        // Allowed origins for browser submissions (production domain + www variant).
        'allowedOrigins' => array_filter(array_map('trim', explode(',', envOr('A25_ALLOWED_ORIGINS', 'https://agence25.com,https://www.agence25.com')))),
    ];
}

function jsonResponse(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Trusted client key for rate limiting. Shared hosting typically fronts the
 * site with a proxy/CDN — REMOTE_ADDR is the direct peer. X-Forwarded-For is
 * only trustworthy when the hosting edge is documented to set it; until the
 * owner confirms the hosting topology, the direct peer address is used and a
 * one-way keyed hash means no raw IP is ever stored.
 */
function clientKey(string $secret): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    return hash_hmac('sha256', (string) $ip, $secret !== '' ? $secret : 'install-time-secret-required');
}

function requireAdminToken(array $cfg): void
{
    $token = $cfg['adminToken'];
    $provided = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    $ok = $token !== '' && preg_match('/^Bearer (.+)$/', $provided, $m) && hash_equals($token, $m[1]);
    if (!$ok) {
        jsonResponse(401, ['error' => 'unauthorized']);
    }
}
