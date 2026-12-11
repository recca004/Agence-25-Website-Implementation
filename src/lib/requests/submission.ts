/**
 * Submission state machine (v1.11) — pure and DOM-free so every form
 * interaction state is unit-testable, and both forms share one behaviour.
 *
 * States: editing → sending → accepted | failed(kind) → (retry → sending) |
 * (edit → editing). Entered data is never part of the machine state; it lives
 * in the form and is therefore preserved across every transition, including
 * failures.
 */

import { SubmitOutcome } from './transport';

export type FailureKind = 'network-failure' | 'server-failure' | 'rate-limited' | 'duplicate';

export type SubmissionState =
  | { phase: 'editing' }
  | { phase: 'sending'; attempt: number }
  | { phase: 'accepted'; reference: string; mode: 'transmitted' | 'local-validation' }
  | { phase: 'failed'; kind: FailureKind; attempt: number };

export type SubmissionEvent =
  | { type: 'submit' }
  | { type: 'settled'; outcome: SubmitOutcome }
  | { type: 'retry' }
  | { type: 'edit' }
  | { type: 'reset' };

export function initialSubmissionState(): SubmissionState {
  return { phase: 'editing' };
}

export function reduceSubmission(state: SubmissionState, event: SubmissionEvent): SubmissionState {
  switch (event.type) {
    case 'submit':
      if (state.phase === 'editing') return { phase: 'sending', attempt: 1 };
      return state;
    case 'settled': {
      if (state.phase !== 'sending') return state;
      const { outcome } = event;
      switch (outcome.status) {
        case 'accepted':
          return { phase: 'accepted', reference: outcome.reference, mode: 'transmitted' };
        case 'local-validation':
          return { phase: 'accepted', reference: '', mode: 'local-validation' };
        case 'network-failure':
        case 'server-failure':
        case 'rate-limited':
        case 'duplicate':
          return { phase: 'failed', kind: outcome.status, attempt: state.attempt };
        case 'invalid':
          // Server-side validation disagreement: return to editing; the form
          // re-runs its own validation and surfaces the issues as field errors.
          return { phase: 'editing' };
      }
      return state;
    }
    case 'retry':
      if (state.phase === 'failed') return { phase: 'sending', attempt: state.attempt + 1 };
      return state;
    case 'edit':
      if (state.phase === 'failed' || state.phase === 'accepted') return { phase: 'editing' };
      return state;
    case 'reset':
      return { phase: 'editing' };
  }
}

export const FAILURE_MESSAGES: Record<FailureKind, string> = {
  'network-failure':
    'The message could not reach the server. Check your connection and try again — everything you entered is still here.',
  'server-failure':
    'The server could not accept the message just now. Please try again in a moment — everything you entered is still here.',
  'rate-limited':
    'Too many messages were sent in a short time. Please wait a minute and try again — everything you entered is still here.',
  duplicate:
    'This message looks identical to one already received, so it was not sent twice. If you need to add something, edit the text and send again.',
};

export function isTerminalState(state: SubmissionState): boolean {
  return state.phase === 'accepted';
}
