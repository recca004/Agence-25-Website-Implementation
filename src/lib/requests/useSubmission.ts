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
export function useSubmission(transportOverride?: RequestTransport): SubmissionController {
  const transport = useMemo(() => transportOverride ?? createTransport(), [transportOverride]);
  const [state, dispatch] = useReducer(reduceSubmission, undefined, initialSubmissionState);
  // Guards against out-of-order async resolution when a visitor retries quickly.
  const submissionEpoch = useRef(0);

  const run = (payload: RequestPayload, meta?: SubmissionMeta) => {
    submissionEpoch.current += 1;
    const epoch = submissionEpoch.current;
    void transport.submit(payload, meta).then((outcome) => {
      if (epoch !== submissionEpoch.current) return;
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
      dispatch({ type: 'reset' });
    },
  };
}
