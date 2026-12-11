/**
 * Notification retry mechanism (v2.0).
 *
 * Notification delivery is decoupled from request acceptance: every accepted
 * request carries persisted owner/receipt notification states. This module is
 * the retry worker — invoked by cron, a small interval timer, or an
 * administration action on the approved hosting. It re-attempts pending or
 * failed notifications below the attempt cap, recording every outcome.
 *
 * Guarantees:
 * - A notification marked 'sent' is never sent again (no duplicates).
 * - Attempt counts persist, so retries survive restarts.
 * - Nothing is ever reported as sent unless the mailer confirmed delivery.
 */

import { RequestEnvelope } from '../src/lib/requests/contract';
import { Mailer, MailMessage } from './request-handler';
import { NotificationKind, SqliteRequestStore } from './sqlite-request-store';

export interface RetryConfig {
  maxAttempts: number;
}

export interface RetryReport {
  kind: NotificationKind;
  attempted: number;
  sent: number;
  stillFailing: number;
}

/**
 * Process all due notifications of one kind. The composer rebuilds the exact
 * message from the stored envelope, so retries are byte-identical in content
 * to the original attempt.
 */
export async function processNotificationQueue(
  store: SqliteRequestStore,
  mailer: Mailer,
  kind: NotificationKind,
  compose: (envelope: RequestEnvelope) => MailMessage,
  config: RetryConfig = { maxAttempts: 6 },
): Promise<RetryReport> {
  const due = store.pendingNotifications(kind, config.maxAttempts);
  const report: RetryReport = { kind, attempted: 0, sent: 0, stillFailing: 0 };
  for (const record of due) {
    const status = kind === 'owner' ? record.ownerNotification : record.receiptNotification;
    if (status.state === 'sent') continue;
    report.attempted += 1;
    const attempts = status.attempts + 1;
    try {
      await mailer.send(compose(record));
      store.setNotificationState(record.reference, kind, 'sent', attempts, null);
      report.sent += 1;
    } catch (error) {
      store.setNotificationState(record.reference, kind, 'failed', attempts, String(error).slice(0, 200));
      report.stillFailing += 1;
    }
  }
  return report;
}
