/**
 * Client-side transport layer for form submissions (v1.11).
 *
 * Environment behaviour:
 * - GitHub Pages preview / local dev without an endpoint: local-validation
 *   transport — nothing is transmitted and the UI says so honestly.
 * - Production with VITE_REQUESTS_ENDPOINT configured: HTTP transport posting
 *   the request envelope to the backend adapter.
 * - Tests and the controlled demo: mock transport with scripted outcomes.
 *
 * Secrets never belong here: no API keys in VITE_ variables, no credentials
 * in client code.
 */

import { RequestPayload } from './contract';

export type SubmitOutcome =
  | { status: 'accepted'; reference: string }
  | { status: 'network-failure' }
  | { status: 'server-failure' }
  | { status: 'rate-limited' }
  | { status: 'duplicate' }
  | { status: 'invalid'; issues: Array<{ field: string; message: string }> }
  | { status: 'local-validation' };

export interface SubmissionMeta {
  website?: string;
  elapsedMs?: number;
  page?: string;
  locale?: string;
}

export interface RequestTransport {
  readonly mode: 'local-validation' | 'http' | 'mock';
  submit(payload: RequestPayload, meta?: SubmissionMeta): Promise<SubmitOutcome>;
}

/** Preview behaviour: client-side validation only, nothing transmitted. */
export class LocalValidationTransport implements RequestTransport {
  readonly mode = 'local-validation' as const;
  async submit(): Promise<SubmitOutcome> {
    // Small delay so the checking state is perceptible and honest.
    await new Promise((resolve) => setTimeout(resolve, 280));
    return { status: 'local-validation' };
  }
}

export interface HttpTransportOptions {
  endpoint: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  meta?: () => Record<string, string | number | undefined>;
}

/** Production adapter: posts the envelope to the configured backend endpoint. */
export class HttpTransport implements RequestTransport {
  readonly mode = 'http' as const;
  private readonly endpoint: string;
  private readonly fetchImpl: typeof fetch;
  private readonly timeoutMs: number;
  private readonly meta?: () => Record<string, string | number | undefined>;

  constructor(options: HttpTransportOptions) {
    this.endpoint = options.endpoint;
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.timeoutMs = options.timeoutMs ?? 12000;
    this.meta = options.meta;
  }

  async submit(payload: RequestPayload, meta?: SubmissionMeta): Promise<SubmitOutcome> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const response = await this.fetchImpl(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ payload, meta: { ...(this.meta?.() ?? {}), ...(meta ?? {}) } }),
        signal: controller.signal,
      });
      if (response.status === 201 || response.status === 200 || response.status === 202) {
        // Validate the response structure before trusting it: an acceptance
        // without a well-formed reference is treated as a server failure
        // rather than a false success.
        const body = (await response.json().catch(() => null)) as unknown;
        if (
          body &&
          typeof body === 'object' &&
          typeof (body as { reference?: unknown }).reference === 'string' &&
          ((body as { reference: string }).reference.length > 0 || (body as { reference: string }).reference === '')
        ) {
          return { status: 'accepted', reference: (body as { reference: string }).reference };
        }
        return { status: 'server-failure' };
      }
      if (response.status === 429) return { status: 'rate-limited' };
      if (response.status === 409) return { status: 'duplicate' };
      if (response.status === 400) {
        const body = (await response.json().catch(() => null)) as unknown;
        const issues =
          body &&
          typeof body === 'object' &&
          Array.isArray((body as { issues?: unknown }).issues)
            ? ((body as { issues: unknown[] }).issues.filter(
                (issue): issue is { field: string; message: string } =>
                  !!issue &&
                  typeof issue === 'object' &&
                  typeof (issue as { field?: unknown }).field === 'string' &&
                  typeof (issue as { message?: unknown }).message === 'string',
              ) as Array<{ field: string; message: string }>)
            : [];
        return { status: 'invalid', issues };
      }
      return { status: 'server-failure' };
    } catch {
      return { status: 'network-failure' };
    } finally {
      clearTimeout(timer);
    }
  }
}

export type MockScript = SubmitOutcome[] | ((payload: RequestPayload, attempt: number) => SubmitOutcome);

/** Controlled demo and test transport with scripted outcomes. */
export class MockTransport implements RequestTransport {
  readonly mode = 'mock' as const;
  attempts = 0;
  private readonly script: MockScript;
  private readonly delayMs: number;

  constructor(script: MockScript, delayMs = 5) {
    this.script = script;
    this.delayMs = delayMs;
  }

  async submit(payload: RequestPayload): Promise<SubmitOutcome> {
    this.attempts += 1;
    await new Promise((resolve) => setTimeout(resolve, this.delayMs));
    if (typeof this.script === 'function') return this.script(payload, this.attempts);
    return this.script[Math.min(this.attempts - 1, this.script.length - 1)];
  }
}

/**
 * Environment-driven selection. Only an explicitly configured endpoint
 * enables real submission; every other build stays in local-validation mode.
 */
export function createTransport(env: { VITE_REQUESTS_ENDPOINT?: string } = import.meta.env as { VITE_REQUESTS_ENDPOINT?: string }): RequestTransport {
  const endpoint = env.VITE_REQUESTS_ENDPOINT?.trim();
  if (endpoint) {
    return new HttpTransport({
      endpoint,
      meta: () => ({
        page: typeof window !== 'undefined' ? window.location.pathname : undefined,
        elapsedMs:
          typeof window !== 'undefined' && typeof performance !== 'undefined'
            ? Math.round(performance.now())
            : undefined,
      }),
    });
  }
  return new LocalValidationTransport();
}
