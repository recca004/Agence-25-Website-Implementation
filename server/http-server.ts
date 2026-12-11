/**
 * HTTP boundary adapter (v2.0) — a real server wiring the request handler to
 * actual HTTP semantics, so integration tests exercise the true boundary
 * rather than typed TypeScript functions alone.
 *
 * Enforced here:
 * - POST only; everything else is a controlled 405.
 * - JSON content type required.
 * - Oversized bodies rejected while reading (never fully buffered).
 * - Runtime validation of the parsed structure BEFORE any string method is
 *   touched — invalid JSON, unknown kinds, wrong types, invalid metadata all
 *   produce controlled 400 responses, never uncaught exceptions.
 * - Origin restriction to an explicit allowlist when configured.
 * - Trusted client address handling: X-Forwarded-For is only honoured when
 *   trustProxy is enabled; the rate-limit key is a hash, never raw PII.
 * - Safe error responses: no stack traces, no internals, no visitor data.
 *
 * Portable node:http implementation — runs under Bun or Node for local
 * integration testing; the production PHP adapter implements the same
 * contract on the approved hosting.
 */

import { createHmac } from 'node:crypto';
import { createServer, IncomingMessage, Server, ServerResponse } from 'node:http';
import { narrowMeta, narrowPayload } from '../src/lib/requests/contract';
import { handleRequest, HandlerDeps, HandlerResult } from './request-handler';

export const MAX_BODY_BYTES = 48 * 1024;

export interface HttpAdapterOptions {
  deps: Omit<HandlerDeps, 'clientKey'>;
  /** Explicit allowed origins; empty/undefined disables browser origin enforcement. */
  allowedOrigins?: readonly string[];
  /** Honour X-Forwarded-For only when behind a trusted proxy. */
  trustProxy?: boolean;
  /** Secret for hashing client addresses into rate-limit keys. */
  clientKeySecret?: string;
  maxBodyBytes?: number;
}

function json(res: ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body ?? {});
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(text);
}

function readBody(req: IncomingMessage, maxBytes: number): Promise<{ ok: true; text: string } | { ok: false; reason: 'too-large' | 'aborted' }> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let size = 0;
    let done = false;
    req.on('data', (chunk: Buffer) => {
      if (done) return; // draining: discard the rest so the response can still be sent
      size += chunk.length;
      if (size > maxBytes) {
        done = true;
        resolve({ ok: false, reason: 'too-large' });
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!done) resolve({ ok: true, text: Buffer.concat(chunks).toString('utf-8') });
    });
    req.on('error', () => {
      if (!done) {
        done = true;
        resolve({ ok: false, reason: 'aborted' });
      }
    });
  });
}

function clientKeyFor(req: IncomingMessage, trustProxy: boolean, secret: string): string {
  let address = req.socket.remoteAddress ?? 'unknown';
  if (trustProxy) {
    const forwarded = req.headers['x-forwarded-for'];
    const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
    if (first) address = first.split(',')[0].trim();
  }
  return createHmac('sha256', secret).update(address).digest('hex').slice(0, 32);
}

export function createRequestServer(options: HttpAdapterOptions): Server {
  const maxBytes = options.maxBodyBytes ?? MAX_BODY_BYTES;
  const origins = options.allowedOrigins ?? [];
  const keySecret = options.clientKeySecret ?? 'local-test-key-secret';

  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      if (url.pathname !== '/api/requests') {
        json(res, 404, { error: 'not-found' });
        return;
      }
      if (req.method !== 'POST') {
        res.writeHead(405, { Allow: 'POST', 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'method-not-allowed' }));
        return;
      }
      if (origins.length > 0) {
        const origin = req.headers.origin;
        if (origin && !origins.includes(origin)) {
          json(res, 403, { error: 'origin-not-allowed' });
          return;
        }
      }
      const contentType = String(req.headers['content-type'] ?? '');
      if (!contentType.includes('application/json')) {
        json(res, 415, { error: 'unsupported-media-type' });
        return;
      }

      const body = await readBody(req, maxBytes);
      if (!body.ok) {
        json(res, 413, { error: 'body-too-large' });
        return;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(body.text);
      } catch {
        json(res, 400, { issues: [{ field: 'body', message: 'Invalid JSON.' }] });
        return;
      }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        json(res, 400, { issues: [{ field: 'body', message: 'Invalid request structure.' }] });
        return;
      }
      const raw = parsed as Record<string, unknown>;
      const payload = narrowPayload(raw.payload);
      if (!payload) {
        json(res, 400, { issues: [{ field: 'payload', message: 'Invalid or missing payload.' }] });
        return;
      }
      const meta = narrowMeta(raw.meta);
      if (!meta) {
        json(res, 400, { issues: [{ field: 'meta', message: 'Invalid metadata.' }] });
        return;
      }

      const deps: HandlerDeps = {
        ...options.deps,
        clientKey: clientKeyFor(req, options.trustProxy ?? false, keySecret),
      };
      const result: HandlerResult = await handleRequest({ payload, meta }, deps);
      if (result.status === 201) {
        json(res, 201, { reference: result.reference });
      } else if (result.status === 400) {
        json(res, 400, { issues: result.issues });
      } else if (result.status === 409) {
        json(res, 409, { error: 'duplicate' });
      } else if (result.status === 429) {
        json(res, 429, { error: 'rate-limited' });
      } else {
        json(res, 500, { error: 'server-failure' });
      }
    } catch {
      // Last-resort boundary: controlled response, no internals leaked.
      if (!res.headersSent) json(res, 500, { error: 'server-failure' });
      else res.end();
    }
  });
}
