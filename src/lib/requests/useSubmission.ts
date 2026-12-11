import { useMemo, useReducer, useRef } from 'react';
import { RequestPayload } from './contract';
import { initialSubmissionState, reduceSubmission, SubmissionState } from './submission';
import { createTransport, RequestTransport, SubmissionMeta } from './transport';

export interface SubmissionController {
  state: SubmissionState;
  transport: RequestTransport;
  /** Validate first; call only with a valid payload. Returns without awaiting. */
  submit: (payload: RequestPayload, meta?: SubmissionMeta) => void;
  retry: (payload: RequestPayload, meta?: SubmissionMeta) => void;
  edit: () => void;
  reset: () => void;
}

/**
 * Wires the pure submission machine to a transport for use in both forms.
 * Form data deliberately lives outside the machine, so every failure keeps
 * the visitor's entered text intact.
 */
function newIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `k${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`;
}

export function useSubmission(transportOverride?: RequestTransport): SubmissionController {
  const transport = useMemo(() => transportOverride ?? createTransport(), [transportOverride]);
  const [state, dispatch] = useReducer(reduceSubmission, undefined, initialSubmissionState);
  // Guards against out-of-order async resolution when a visitor retries quickly.
  const submissionEpoch = useRef(0);
  // One idempotency key per form-fill session, reused across retries so a
  // network retry can never create a second request server-side.
  const idempotencyKey = useRef<string>(newIdempotencyKey());

  const run = (payload: RequestPayload, meta?: SubmissionMeta) => {
    submissionEpoch.current += 1;
    const epoch = submissionEpoch.current;
    const keyedMeta = { ...(meta ?? {}), idempotencyKey: idempotencyKey.current } as SubmissionMeta & {
      idempotencyKey: string;
    };
    void transport.submit(payload, keyedMeta).then((outcome) => {
      if (epoch !== submissionEpoch.current) return;
      if (outcome.status === 'accepted') {
        // The fill session is complete: the next edit starts a fresh key.
        idempotencyKey.current = newIdempotencyKey();
      }
      dispatch({ type: 'settled', outcome });
    });
  };

  return {
    state,
    transport,
    submit: (payload, meta) => {
      dispatch({ type: 'submit' });
      run(payload, meta);
    },
    retry: (payload, meta) => {
      dispatch({ type: 'retry' });
      run(payload, meta);
    },
    edit: () => dispatch({ type: 'edit' }),
    reset: () => {
      submissionEpoch.current += 1;
      idempotencyKey.current = newIdempotencyKey();
      dispatch({ type: 'reset' });
    },
  };
}
