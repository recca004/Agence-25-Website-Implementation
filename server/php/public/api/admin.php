<?php
declare(strict_types=1);

/**
 * Minimal authenticated management — POST /api/admin.php (Bearer-protected).
 * NOT a dashboard: review, status updates, export, deletion only.
 * Actions arrive as JSON: { "action": "list"|"get"|"set-status"|"export"|"delete", ... }
 */

require_once dirname(__DIR__, 2) . '/lib/bootstrap.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    jsonResponse(405, ['error' => 'method-not-allowed']);
}
$cfg = config();
requireAdminToken($cfg);

$raw = file_get_contents('php://input', false, null, 0, 8193);
if ($raw === false || strlen($raw) > 8192) {
    jsonResponse(413, ['error' => 'body-too-large']);
}
$decoded = json_decode($raw, true);
if (!is_array($decoded) || !isset($decoded['action']) || !is_string($decoded['action'])) {
    jsonResponse(400, ['error' => 'invalid-request']);
}

$store = new RequestStore($cfg['databasePath']);
$action = $decoded['action'];

switch ($action) {
    case 'list':
        $status = isset($decoded['status']) && is_string($decoded['status']) ? $decoded['status'] : null;
        if ($status !== null && !in_array($status, ['new', 'in-review', 'responded', 'archived'], true)) {
            $status = null;
        }
        jsonResponse(200, ['requests' => $store->listRequests($status)]);

    case 'get':
        $reference = $decoded['reference'] ?? '';
        if (!is_string($reference) || !preg_match('/^[A-Z]{2}-\d{8}-[0-9A-F]{4}$/', $reference)) {
            jsonResponse(400, ['error' => 'invalid-reference']);
        }
        $row = $store->getRequest($reference);
        if (!$row) {
            jsonResponse(404, ['error' => 'not-found']);
        }
        jsonResponse(200, ['request' => $row]);

    case 'set-status':
        $reference = $decoded['reference'] ?? '';
        $status = $decoded['status'] ?? '';
        if (!is_string($reference) || !is_string($status) || !$store->setStatus($reference, $status)) {
            jsonResponse(400, ['error' => 'invalid-request']);
        }
        jsonResponse(200, ['ok' => true]);

    case 'export':
        // JSON export of all requests — the owner's data portability path.
        jsonResponse(200, ['requests' => $store->listRequests(null, 10000)]);

    case 'delete':
        // Personal-data erasure — irreversible, requires exact reference.
        $reference = $decoded['reference'] ?? '';
        if (!is_string($reference) || !preg_match('/^[A-Z]{2}-\d{8}-[0-9A-F]{4}$/', $reference)) {
            jsonResponse(400, ['error' => 'invalid-reference']);
        }
        jsonResponse(200, ['deleted' => $store->deleteRequest($reference)]);

    default:
        jsonResponse(400, ['error' => 'unknown-action']);
}
