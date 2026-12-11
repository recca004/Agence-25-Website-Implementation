/**
 * Analytics preparation (v2.0 Phase 6) — consent-aware event infrastructure.
 *
 * HARD INVARIANTS (owner-approved launch requirements):
 * - Tracking is DISABLED unless both of these hold:
 *     1. a measurement endpoint/provider is configured via environment
 *        (VITE_MEASUREMENT_ENDPOINT — never committed, production build only), and
 *     2. the visitor has given explicit consent through the consent control.
 * - The GitHub Pages preview never carries a measurement endpoint, so no
 *   event ever leaves the preview — verified by the i18n gate's secret scan.
 * - No personal form information (names, emails, message content, project
 *   details) is ever attached to an event. Event payloads carry only the
 *   properties defined in the contract below.
 * - Conversion events fire exactly once per accepted submission — the
 *   submission reference deduplicates retries.
 *
 * The dispatcher is provider-neutral: events are delivered to a first-party
 * measurement endpoint (the same hosting adapter planned for form handling),
 * which can forward to an approved analytics account. No third-party script
 * is embedded by this module.
 */

export const ANALYTICS_EVENTS = [
  'page_view',
  'service_page_view',
  'case_study_view',
  'project_cta_click',
  'contact_form_start',
  'enquiry_form_start',
  'contact_submission_accepted',
  'enquiry_submission_accepted',
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export interface AnalyticsEvent {
  name: AnalyticsEventName;
  /** Language-neutral logical path, e.g. /services/web-design/. Never a full URL. */
  path: string;
  locale: 'en' | 'fr' | 'de';
  /** Only for conversion events: the request reference, used solely to
      deduplicate retry-safe conversion reporting. Never reversible to a person. */
  reference?: string;
  /** Unix milliseconds at dispatch time. */
  at: number;
}

const CONSENT_STORAGE_KEY = 'agence25-measurement-consent';

export type MeasurementConsent = 'granted' | 'denied' | 'unset';

export function readConsent(): MeasurementConsent {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : 'unset';
  } catch {
    return 'unset';
  }
}

export function writeConsent(value: Exclude<MeasurementConsent, 'unset'>): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    /* storage unavailable — consent simply never persists, tracking stays off */
  }
}

function measurementEndpoint(): string | null {
  const endpoint = (import.meta.env as { VITE_MEASUREMENT_ENDPOINT?: string }).VITE_MEASUREMENT_ENDPOINT;
  return endpoint && endpoint.trim() ? endpoint.trim() : null;
}

/** True only when measurement is both configured and consented. */
export function measurementActive(): boolean {
  if (typeof window === 'undefined') return false;
  return measurementEndpoint() !== null && readConsent() === 'granted';
}

// Conversion events must fire exactly once per accepted request, even across
// retries and repeated renders. Keyed per session — persistent cross-session
// deduplication belongs to the server-side measurement endpoint.
const firedConversions = new Set<string>();

/**
 * Dispatch an analytics event if — and only if — measurement is active.
 * In every other state this is a strict no-op: nothing is queued, beaconed
 * or logged, so accidental activation cannot leak preview or synthetic
 * traffic. Returns whether the event was actually sent.
 */
export function trackEvent(event: Omit<AnalyticsEvent, 'at'>): boolean {
  if (!measurementActive()) return false;

  if (event.reference) {
    const key = `${event.name}:${event.reference}`;
    if (firedConversions.has(key)) return false;
    firedConversions.add(key);
  }

  const endpoint = measurementEndpoint();
  if (!endpoint) return false;

  const payload: AnalyticsEvent = { ...event, at: Date.now() };
  const body = JSON.stringify(payload);

  // sendBeacon is the reliable transport for page-view-class events; fetch
  // with keepalive is the fallback. Neither blocks user interaction.
  try {
    if (navigator.sendBeacon) {
      return navigator.sendBeacon(endpoint, new Blob([body], { type: 'application/json' }));
    }
    void fetch(endpoint, {
      method: 'POST',
      body,
      headers: { 'content-type': 'application/json' },
      keepalive: true,
      credentials: 'omit',
    }).catch(() => undefined);
    return true;
  } catch {
    return false;
  }
}

/** Convenience wrappers with the exact contract of the measurement plan. */
export function trackPageView(path: string, locale: AnalyticsEvent['locale']): void {
  trackEvent({ name: 'page_view', path, locale });
}

export function trackServicePageView(path: string, locale: AnalyticsEvent['locale']): void {
  trackEvent({ name: 'service_page_view', path, locale });
}

export function trackCaseStudyView(path: string, locale: AnalyticsEvent['locale']): void {
  trackEvent({ name: 'case_study_view', path, locale });
}

export function trackProjectCtaClick(path: string, locale: AnalyticsEvent['locale']): void {
  trackEvent({ name: 'project_cta_click', path, locale });
}

export function trackFormStart(kind: 'contact' | 'enquiry', path: string, locale: AnalyticsEvent['locale']): void {
  trackEvent({ name: kind === 'contact' ? 'contact_form_start' : 'enquiry_form_start', path, locale });
}

export function trackSubmissionAccepted(
  kind: 'contact' | 'enquiry',
  path: string,
  locale: AnalyticsEvent['locale'],
  reference: string,
): void {
  trackEvent({
    name: kind === 'contact' ? 'contact_submission_accepted' : 'enquiry_submission_accepted',
    path,
    locale,
    reference,
  });
}
