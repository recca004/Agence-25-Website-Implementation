<?php
declare(strict_types=1);

/**
 * Runtime validation for the Agence 25 request endpoint.
 * Mirrors src/lib/requests/contract.ts exactly — incoming HTTP data is
 * untrusted; every type is checked before use. Never throws on bad input:
 * returns controlled issue lists.
 */

const CONTACT_REASONS = [
    'general-question',
    'project-inquiry',
    'feedback-suggestion',
    'technical-website-issue',
    'privacy-data-question',
];

const ENQUIRY_SERVICES = ['web-design', 'online-booking', 'e-commerce', 'ai-automation', 'website-care'];
const ENQUIRY_BUDGETS = ['under-5k', '5k-10k', '10k-20k', '20k-plus', 'not-sure'];

const LIMITS = [
    'name' => 120,
    'email' => 254,
    'company' => 160,
    'website' => 254,
    'subject' => 200,
    'message' => 5000,
    'projectGoal' => 300,
    'projectDetails' => 5000,
    'targetDate' => 40,
];

function isString($value): bool
{
    return is_string($value);
}

function lengthOk(string $value, int $max): bool
{
    return mb_strlen($value) <= $max;
}

function containsHeaderInjection(string $value): bool
{
    return (bool) preg_match('/[\r\n]/', $value);
}

function validEmail(string $email): bool
{
    return (bool) filter_var($email, FILTER_VALIDATE_EMAIL) && !containsHeaderInjection($email);
}

/**
 * Validate a decoded payload. Returns a list of ['field' => ..., 'message' => ...].
 * @param mixed $payload untrusted decoded JSON value
 */
function validatePayload($payload): array
{
    $issues = [];
    if (!is_array($payload)) {
        return [['field' => 'payload', 'message' => 'Payload must be an object.']];
    }
    $kind = $payload['kind'] ?? null;
    if ($kind !== 'contact' && $kind !== 'enquiry') {
        return [['field' => 'kind', 'message' => 'Unknown request kind.']];
    }

    $requireString = function (string $field, int $max, bool $required = true) use ($payload, &$issues): void {
        $value = $payload[$field] ?? null;
        if ($value === null || $value === '') {
            if ($required) {
                $issues[] = ['field' => $field, 'message' => 'Missing required field.'];
            }
            return;
        }
        if (!is_string($value)) {
            $issues[] = ['field' => $field, 'message' => 'Incorrect field type.'];
            return;
        }
        if (!lengthOk($value, $max)) {
            $issues[] = ['field' => $field, 'message' => 'Field exceeds maximum length.'];
        }
    };

    $requireString('name', LIMITS['name']);
    $requireString('email', LIMITS['email']);
    if (isset($payload['email']) && is_string($payload['email']) && $payload['email'] !== '' && !validEmail($payload['email'])) {
        $issues[] = ['field' => 'email', 'message' => 'Invalid email address.'];
    }
    $requireString('company', LIMITS['company'], false);

    if ($kind === 'contact') {
        $reason = $payload['reason'] ?? null;
        if (!is_string($reason) || !in_array($reason, CONTACT_REASONS, true)) {
            $issues[] = ['field' => 'reason', 'message' => 'Unsupported enum value.'];
        }
        $requireString('subject', LIMITS['subject']);
        $requireString('message', LIMITS['message']);
        // Header-injection screening on single-line fields.
        foreach (['name', 'subject'] as $field) {
            $value = $payload[$field] ?? '';
            if (is_string($value) && containsHeaderInjection($value)) {
                $issues[] = ['field' => $field, 'message' => 'Field contains unsafe characters.'];
            }
        }
    } else {
        $service = $payload['service'] ?? null;
        if ($service !== null && $service !== '' && (!is_string($service) || !in_array($service, ENQUIRY_SERVICES, true))) {
            $issues[] = ['field' => 'service', 'message' => 'Unsupported enum value.'];
        }
        $budget = $payload['budget'] ?? null;
        if ($budget !== null && $budget !== '' && (!is_string($budget) || !in_array($budget, ENQUIRY_BUDGETS, true))) {
            $issues[] = ['field' => 'budget', 'message' => 'Unsupported enum value.'];
        }
        $requireString('website', LIMITS['website'], false);
        $requireString('projectGoal', LIMITS['projectGoal']);
        $requireString('projectDetails', LIMITS['projectDetails']);
        $requireString('targetDate', LIMITS['targetDate'], false);
        foreach (['name'] as $field) {
            $value = $payload[$field] ?? '';
            if (is_string($value) && containsHeaderInjection($value)) {
                $issues[] = ['field' => $field, 'message' => 'Field contains unsafe characters.'];
            }
        }
    }
    return $issues;
}

/** Validate the meta object (untrusted): unknown types are dropped. */
function validateMeta($meta): array
{
    if (!is_array($meta)) {
        return [];
    }
    $clean = [];
    if (isset($meta['honeypot']) && is_string($meta['honeypot'])) {
        $clean['honeypot'] = mb_substr($meta['honeypot'], 0, 200);
    }
    if (isset($meta['elapsedMs']) && (is_int($meta['elapsedMs']) || is_float($meta['elapsedMs']))) {
        $clean['elapsedMs'] = (float) $meta['elapsedMs'];
    }
    if (isset($meta['idempotencyKey']) && is_string($meta['idempotencyKey']) && preg_match('/^[A-Za-z0-9\-]{8,80}$/', $meta['idempotencyKey'])) {
        $clean['idempotencyKey'] = $meta['idempotencyKey'];
    }
    if (isset($meta['locale']) && in_array($meta['locale'], ['en', 'fr', 'de'], true)) {
        $clean['locale'] = $meta['locale'];
    }
    if (isset($meta['page']) && is_string($meta['page'])) {
        $clean['page'] = mb_substr($meta['page'], 0, 200);
    }
    return $clean;
}

/** Spam assessment identical to the TypeScript reference. */
function assessSpam(array $meta): array
{
    $reasons = [];
    if (!empty($meta['honeypot'])) {
        $reasons[] = 'honeypot-filled';
    }
    if (isset($meta['elapsedMs']) && $meta['elapsedMs'] < 2500) {
        $reasons[] = 'submitted-too-fast';
    }
    return ['spam' => count($reasons) > 0, 'reasons' => $reasons];
}

/** Normalized content string for duplicate detection. */
function normalizedContent(array $payload): string
{
    $parts = [];
    foreach (['kind', 'name', 'email', 'company', 'reason', 'subject', 'message', 'service', 'budget', 'website', 'projectGoal', 'projectDetails', 'targetDate'] as $key) {
        if (isset($payload[$key]) && is_string($payload[$key])) {
            $parts[] = $key . '=' . mb_strtolower(trim($payload[$key]));
        }
    }
    return implode('|', $parts);
}

/** HMAC-protected fingerprint — raw content is never stored. */
function hashFingerprint(string $normalized, string $secret): string
{
    return hash_hmac('sha256', $normalized, $secret);
}

/** Reference format: type prefix + date + random suffix, e.g. GC-20260512-8F3K. */
function createReference(string $type): string
{
    $prefix = $type === 'project-enquiry' ? 'PE' : ($type === 'privacy-question' ? 'PQ' : 'GC');
    $date = gmdate('Ymd');
    $suffix = strtoupper(bin2hex(random_bytes(2)));
    return "{$prefix}-{$date}-{$suffix}";
}

function requestTypeFor(array $payload): string
{
    if ($payload['kind'] === 'enquiry') {
        return 'project-enquiry';
    }
    return ($payload['reason'] ?? '') === 'privacy-data-question' ? 'privacy-question' : 'general-contact';
}
