/**
 * Analytics module.
 *
 * Pushes events into window.dataLayer (GTM) and also fires GA4 gtag when
 * available. This module MUST NOT be sent any PII (name, email, phone,
 * company). The type signature enforces this at the call site by only
 * accepting a bounded payload shape.
 */

export type AnalyticsEventName =
  | 'calculator_started'
  | 'step_one_completed'
  | 'calculator_completed'
  | 'report_requested'
  | 'report_submitted'
  | 'workflow_cta_clicked';

/**
 * A restricted payload — only aggregate, non-identifying numeric or
 * enum-like values are allowed. If a caller tries to include PII field
 * names, TypeScript will flag it.
 */
export interface AnalyticsPayload {
  score?: number;
  classification?: string;
  people_days?: number;
  total_hours?: number;
  step?: number;
}

interface WindowWithAnalytics extends Window {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (...args: unknown[]) => void;
}

const PII_KEYS = [
  'name',
  'email',
  'phone',
  'phone_number',
  'contact_number',
  'company',
  'company_name',
];

/** Strip anything that looks like PII, as a defensive safety net. */
const sanitize = (payload: AnalyticsPayload): AnalyticsPayload => {
  const clean: Record<string, unknown> = {};
  Object.entries(payload).forEach(([key, value]) => {
    const lower = key.toLowerCase();
    if (PII_KEYS.some((pii) => lower.includes(pii))) return;
    clean[key] = value;
  });
  return clean as AnalyticsPayload;
};

/**
 * Preserve UTM parameters from the initial page load so downstream events
 * can be attributed. Reads once from URL, stashes in sessionStorage.
 */
const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

const readUtms = (): Record<string, string> => {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const captured: Record<string, string> = {};
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) captured[key] = value;
    });
    if (Object.keys(captured).length > 0) {
      sessionStorage.setItem('gc_utms', JSON.stringify(captured));
      return captured;
    }
    const stored = sessionStorage.getItem('gc_utms');
    if (stored) return JSON.parse(stored) as Record<string, string>;
    return {};
  } catch {
    return {};
  }
};

export const trackEvent = (
  event: AnalyticsEventName,
  payload: AnalyticsPayload = {},
): void => {
  if (typeof window === 'undefined') return;

  const win = window as WindowWithAnalytics;
  const safePayload = sanitize(payload);
  const utms = readUtms();

  const fullPayload = {
    event,
    ...safePayload,
    ...utms,
  };

  try {
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(fullPayload);
    } else {
      win.dataLayer = [fullPayload];
    }
  } catch {
    // Silent fail — analytics must never break the UX.
  }

  try {
    if (typeof win.gtag === 'function') {
      win.gtag('event', event, { ...safePayload, ...utms });
    }
  } catch {
    // Silent fail.
  }
};

/** Called on mount to capture UTMs early. */
export const initAnalytics = (): void => {
  readUtms();
};
