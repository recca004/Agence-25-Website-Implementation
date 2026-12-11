<?php
declare(strict_types=1);

/**
 * Notification composition and delivery. Owner notifications and customer
 * receipts are independent persisted states — a failure of either never
 * affects acceptance, and delivery is retried by the worker.
 *
 * Email injection protection: every header value is built from validated
 * single-line fields only (validation rejects CR/LF in name/email/subject).
 * Customer addresses appear ONLY as Reply-To, never To/Cc/Bcc mixed with
 * other recipients.
 *
 * Localization: notification language follows meta.locale (en/fr/de). The
 * customer receipt is in the visitor's language; the owner notification is
 * always English (the owner's working language) with the visitor's language
 * noted.
 */

function escapeHeader(string $value): string
{
    return str_replace(["\r", "\n"], '', trim($value));
}

function summarizePayload(array $envelope): string
{
    $p = $envelope['payload'];
    $lines = [];
    $lines[] = 'Reference: ' . $envelope['reference'];
    $lines[] = 'Type: ' . $envelope['type'];
    $lines[] = 'Received: ' . $envelope['createdAt'];
    $lines[] = '';
    $lines[] = 'Name: ' . ($p['name'] ?? '');
    $lines[] = 'Email: ' . ($p['email'] ?? '');
    if (!empty($p['company'])) {
        $lines[] = 'Company: ' . $p['company'];
    }
    if ($p['kind'] === 'contact') {
        $lines[] = 'Reason: ' . ($p['reason'] ?? '');
        $lines[] = 'Subject: ' . ($p['subject'] ?? '');
        $lines[] = '';
        $lines[] = 'Message:';
        $lines[] = $p['message'] ?? '';
    } else {
        if (!empty($p['service'])) {
            $lines[] = 'Service: ' . $p['service'];
        }
        if (!empty($p['budget'])) {
            $lines[] = 'Budget: ' . $p['budget'];
        }
        if (!empty($p['website'])) {
            $lines[] = 'Website: ' . $p['website'];
        }
        if (!empty($p['targetDate'])) {
            $lines[] = 'Target date: ' . $p['targetDate'];
        }
        $lines[] = '';
        $lines[] = 'Project goal:';
        $lines[] = $p['projectGoal'] ?? '';
        $lines[] = '';
        $lines[] = 'Project details:';
        $lines[] = $p['projectDetails'] ?? '';
    }
    $locale = $envelope['meta']['locale'] ?? 'en';
    $lines[] = '';
    $lines[] = 'Visitor language: ' . $locale;
    return implode("\n", $lines);
}

function composeOwnerNotification(array $envelope, string $ownerAddress, string $senderAddress): array
{
    $typeLabel = $envelope['type'] === 'project-enquiry' ? 'Project enquiry' : 'Contact request';
    return [
        'to' => $ownerAddress,
        'from' => $senderAddress,
        'replyTo' => escapeHeader((string) ($envelope['payload']['email'] ?? '')),
        'subject' => escapeHeader("[Agence 25] {$typeLabel} {$envelope['reference']}"),
        'text' => summarizePayload($envelope),
    ];
}

const RECEIPT_COPY = [
    'en' => [
        'subject' => 'We received your request — {reference}',
        'greeting' => 'Hello {name},',
        'body' => 'thank you for contacting Agence 25. Your request has been received and stored with the reference {reference}. Please keep this reference in any follow-up communication.',
        'noPromise' => 'We will review your message carefully. Please understand that we do not promise a specific response time.',
        'signoff' => 'Agence 25 — Zürich',
    ],
    'fr' => [
        'subject' => 'Nous avons reçu votre demande — {reference}',
        'greeting' => 'Bonjour {name},',
        'body' => 'merci d’avoir contacté Agence 25. Votre demande a été reçue et enregistrée sous la référence {reference}. Veuillez conserver cette référence pour toute communication ultérieure.',
        'noPromise' => 'Nous examinerons votre message avec attention. Veuillez noter que nous ne promettons pas de délai de réponse précis.',
        'signoff' => 'Agence 25 — Zurich',
    ],
    'de' => [
        'subject' => 'Wir haben Ihre Anfrage erhalten — {reference}',
        'greeting' => 'Guten Tag {name},',
        'body' => 'vielen Dank für Ihre Kontaktaufnahme mit Agence 25. Ihre Anfrage wurde empfangen und unter der Referenz {reference} gespeichert. Bitte bewahren Sie diese Referenz für weitere Korrespondenz auf.',
        'noPromise' => 'Wir prüfen Ihre Nachricht sorgfältig. Bitte haben Sie Verständnis dafür, dass wir keine bestimmte Antwortzeit versprechen.',
        'signoff' => 'Agence 25 — Zürich',
    ],
];

function composeCustomerReceipt(array $envelope, string $senderAddress): array
{
    $locale = $envelope['meta']['locale'] ?? 'en';
    $copy = RECEIPT_COPY[$locale] ?? RECEIPT_COPY['en'];
    $name = escapeHeader((string) ($envelope['payload']['name'] ?? ''));
    $ref = $envelope['reference'];
    $subject = str_replace('{reference}', $ref, $copy['subject']);
    $body = str_replace(['{name}', '{reference}'], [$name, $ref], $copy['greeting'] . "\n\n" . $copy['body'] . "\n\n" . $copy['noPromise'] . "\n\n" . $copy['signoff']);
    return [
        'to' => escapeHeader((string) ($envelope['payload']['email'] ?? '')),
        'from' => $senderAddress,
        'subject' => escapeHeader($subject),
        'text' => $body,
    ];
}

/**
 * Send one message via PHP mail(). Production upgrade path: PHPMailer with
 * authenticated SMTP on the hosting account (documented in README) — the
 * message shape is identical, only the transport changes.
 *
 * Headers are constructed exclusively from validated values; injection is
 * impossible by construction (CR/LF stripped and validation rejects them in
 * source fields).
 */
function sendMail(array $message, array $cfg = []): void
{
    $driver = $cfg['mailDriver'] ?? 'mail';

    if ($driver === 'log') {
        // Staging/development transport: the fully composed message is appended
        // as one JSON line to a log file inside the (non-public) storage
        // directory. Verifies the complete pipeline — composition, localization,
        // references, Reply-To — without real delivery. Never use in production.
        $line = json_encode([
            'at' => gmdate('c'),
            'to' => $message['to'],
            'from' => $message['from'],
            'replyTo' => $message['replyTo'] ?? null,
            'subject' => $message['subject'],
            'text' => $message['text'],
        ], JSON_UNESCAPED_UNICODE) . "
";
        $logPath = $cfg['mailLogPath'] ?? (sys_get_temp_dir() . '/a25-mail.log');
        if (@file_put_contents($logPath, $line, FILE_APPEND | LOCK_EX) === false) {
            throw new RuntimeException('mail log write failed');
        }
        return;
    }

    $headers = [];
    $headers[] = 'From: ' . escapeHeader($message['from']);
    if (!empty($message['replyTo'])) {
        $headers[] = 'Reply-To: ' . escapeHeader($message['replyTo']);
    }
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'MIME-Version: 1.0';
    $encodedSubject = '=?UTF-8?B?' . base64_encode($message['subject']) . '?=';
    $ok = @mail(
        escapeHeader($message['to']),
        $encodedSubject,
        $message['text'],
        implode("
", $headers)
    );
    if (!$ok) {
        throw new RuntimeException('mail() returned failure');
    }
}
