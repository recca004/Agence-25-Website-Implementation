<?php
declare(strict_types=1);

/**
 * Notification retry worker — POST /api/notify-worker.php (Bearer-protected).
 * Trigger by cron/scheduled task on the hosting account, e.g. every 5 minutes:
 *   curl -X POST -H "Authorization: Bearer $TOKEN" https://agence25.com/api/notify-worker.php
 * Shared-hosting fallback when cron is unavailable: a scheduled external ping
 * service, or hooking into the hosting control panel's task scheduler.
 */

require_once dirname(__DIR__, 2) . '/lib/bootstrap.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    jsonResponse(405, ['error' => 'method-not-allowed']);
}
$cfg = config();
requireAdminToken($cfg);

$store = new RequestStore($cfg['databasePath']);
$due = $store->notificationsDue(5);
$results = ['processed' => 0, 'sent' => 0, 'failed' => 0];

foreach ($due as $row) {
    $envelope = [
        'reference' => $row['reference'],
        'type' => $row['type'],
        'createdAt' => $row['created_at'],
        'payload' => json_decode($row['payload_json'], true),
        'meta' => json_decode($row['meta_json'], true),
    ];
    foreach (['owner', 'receipt'] as $kind) {
        $state = $row["{$kind}_notify_state"];
        $attempts = (int) $row["{$kind}_notify_attempts"];
        if (!in_array($state, ['pending', 'failed'], true) || $attempts >= 5) {
            continue;
        }
        if ($kind === 'receipt' && !$cfg['sendCustomerReceipt']) {
            continue;
        }
        $results['processed']++;
        try {
            $message = $kind === 'owner'
                ? composeOwnerNotification($envelope, $cfg['ownerAddress'], $cfg['senderAddress'])
                : composeCustomerReceipt($envelope, $cfg['senderAddress']);
            sendMail($message, $cfg);
            $store->setNotificationState($row['reference'], $kind, 'sent', $attempts + 1, null);
            $results['sent']++;
        } catch (Throwable $e) {
            $store->setNotificationState($row['reference'], $kind, 'failed', $attempts + 1, $e->getMessage());
            $results['failed']++;
        }
    }
}

jsonResponse(200, $results);
