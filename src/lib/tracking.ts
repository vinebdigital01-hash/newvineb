'use client';

/**
 * Shared client-side tracking utility for Google Tag Manager, GA4, Google Ads,
 * Meta Pixel (+ CAPI deduplication via event_id), and LinkedIn Insight Tag.
 *
 * Security & privacy invariants:
 * - Zero hardcoded ad account IDs or tokens. All IDs come from env vars.
 * - Default consent is denied until explicit opt-in via ConsentBanner.
 * - Plain-text PII keys are defensively stripped before pushing to dataLayer.
 */

export const DPDP_CONSENT_KEY = 'vineb_dpdp_consent';
const ATTRIBUTION_STORAGE_KEY = 'vineb_attribution_params';

const TRACKED_ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
] as const;

const FORBIDDEN_PII_KEYS = new Set([
  'name',
  'fullName',
  'full_name',
  'phone',
  'phoneNumber',
  'phone_number',
  'email',
  'emailAddress',
  'email_address',
  'message',
  'notes',
  'address',
  'whatsapp',
]);

export type TrackingEventName =
  | 'page_view'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'generate_lead'
  | 'form_start'
  | 'view_pricing'
  | 'view_portfolio'
  | 'cta_click';

export type TrackingParamValue = string | number | boolean | undefined;
export type TrackingParams = Record<string, TrackingParamValue>;

export type AttributionData = Partial<Record<(typeof TRACKED_ATTRIBUTION_KEYS)[number], string>>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    lintrk?: (action: string, data?: Record<string, unknown>) => void;
    _linkedin_partner_id?: string;
    _linkedin_data_partner_ids?: string[];
  }
}

export const TRACKING_CONFIG = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || '',
  ga4Id: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || '',
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || '',
  googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL?.trim() || '',
  googleAdsWhatsappLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL?.trim() || '',
  googleAdsPhoneLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL?.trim() || '',
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || '',
  linkedinPartnerId: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID?.trim() || '',
  linkedinLeadConversionId: process.env.NEXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID?.trim() || '',
  linkedinWhatsappConversionId: process.env.NEXT_PUBLIC_LINKEDIN_WHATSAPP_CONVERSION_ID?.trim() || '',
  linkedinPhoneConversionId: process.env.NEXT_PUBLIC_LINKEDIN_PHONE_CONVERSION_ID?.trim() || '',
};

export function hasTrackingConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(DPDP_CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

export function generateEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ev_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * SHA-256 hex digest via Web Crypto API for consent-gated Enhanced Conversions
 * and Meta Advanced Matching / CAPI. Returns empty string if unavailable.
 */
export async function sha256Hex(raw: string): Promise<string> {
  const normalized = raw.trim().toLowerCase();
  if (!normalized || typeof crypto === 'undefined' || !crypto.subtle) return '';
  const data = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Captures UTM parameters and ad click IDs (gclid, gbraid, wbraid, fbclid) from
 * the current URL and persists them in sessionStorage across SPA navigations.
 */
export function captureAttributionFromUrl(): AttributionData {
  if (typeof window === 'undefined') return {};
  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const stored: AttributionData = existingRaw ? (JSON.parse(existingRaw) as AttributionData) : {};
    const search = new URLSearchParams(window.location.search);
    let updated = false;

    for (const key of TRACKED_ATTRIBUTION_KEYS) {
      const val = search.get(key);
      if (val) {
        stored[key] = val.slice(0, 200);
        updated = true;
      }
    }

    if (updated || !existingRaw) {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(stored));
    }
    return stored;
  } catch {
    return {};
  }
}

export function getSavedAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AttributionData) : {};
  } catch {
    return {};
  }
}

export function getPageType(pathname: string): string {
  if (!pathname || pathname === '/') return 'home';
  if (pathname.startsWith('/our-services') || pathname.startsWith('/start')) return 'service';
  if (pathname.startsWith('/locations')) return 'location';
  if (pathname.startsWith('/blog')) return 'blog';
  if (pathname.startsWith('/projects') || pathname.startsWith('/case-studies')) return 'projects';
  if (pathname.startsWith('/contact-us')) return 'contact';
  return 'other';
}

function sanitizeParams(params?: TrackingParams): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  if (!params) return clean;
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (FORBIDDEN_PII_KEYS.has(key)) continue;
    clean[key] = value;
  }
  return clean;
}

function getCookieValue(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/**
 * Fires a unified event to dataLayer (for GTM), and when consent is granted,
 * dispatches platform-specific events without duplicating direct gtag under GTM.
 */
export function pushTrackingEvent(
  eventName: TrackingEventName,
  rawParams?: TrackingParams,
  explicitEventId?: string
): string {
  const eventId = explicitEventId || generateEventId();
  if (typeof window === 'undefined') return eventId;

  const pagePath = window.location.pathname || '/';
  const pageTitle = typeof document !== 'undefined' ? document.title : '';
  const pageType = getPageType(pagePath);
  const attribution = getSavedAttribution();
  const cleanParams = sanitizeParams(rawParams);

  const payload: Record<string, string | number | boolean> = {
    event: eventName,
    event_id: eventId,
    page_path: pagePath,
    page_title: pageTitle,
    page_type: pageType,
    ...(attribution.utm_source ? { utm_source: attribution.utm_source } : {}),
    ...(attribution.utm_medium ? { utm_medium: attribution.utm_medium } : {}),
    ...(attribution.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
    ...(attribution.utm_content ? { utm_content: attribution.utm_content } : {}),
    ...(attribution.utm_term ? { utm_term: attribution.utm_term } : {}),
    ...cleanParams,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  const consented = hasTrackingConsent();

  // Direct gtag fallback ONLY when GTM container is not configured (prevents double-counting)
  if (!TRACKING_CONFIG.gtmId && typeof window.gtag === 'function') {
    const { event: _ev, ...gtagParams } = payload;
    window.gtag('event', eventName, gtagParams);

    // Optional direct Google Ads conversions when labels are provided and consent is granted
    if (consented && TRACKING_CONFIG.googleAdsId) {
      const label =
        eventName === 'generate_lead'
          ? TRACKING_CONFIG.googleAdsLeadLabel
          : eventName === 'whatsapp_click'
          ? TRACKING_CONFIG.googleAdsWhatsappLabel
          : eventName === 'phone_click'
          ? TRACKING_CONFIG.googleAdsPhoneLabel
          : '';
      if (label) {
        window.gtag('event', 'conversion', {
          send_to: `${TRACKING_CONFIG.googleAdsId}/${label}`,
          transaction_id: eventId,
        });
      }
    }
  }

  // Meta Pixel & LinkedIn Insight Tag fire ONLY after explicit user consent
  if (consented) {
    if (TRACKING_CONFIG.metaPixelId && typeof window.fbq === 'function') {
      if (eventName === 'page_view') {
        window.fbq('track', 'PageView', {}, { eventID: eventId });
      } else if (eventName === 'generate_lead') {
        window.fbq(
          'track',
          'Lead',
          {
            content_name: String(cleanParams.service_selected || cleanParams.service || 'General'),
            content_category: pageType,
          },
          { eventID: eventId }
        );
      } else if (eventName === 'whatsapp_click' || eventName === 'phone_click') {
        window.fbq(
          'track',
          'Contact',
          {
            content_name: eventName,
            content_category: String(cleanParams.button_location || pageType),
          },
          { eventID: eventId }
        );
      } else if (eventName === 'view_pricing' || eventName === 'view_portfolio') {
        window.fbq(
          'track',
          'ViewContent',
          {
            content_name: String(cleanParams.project_name || cleanParams.content_name || pagePath),
            content_category: eventName === 'view_pricing' ? 'pricing' : 'portfolio',
          },
          { eventID: eventId }
        );
      }
    }

    if (TRACKING_CONFIG.linkedinPartnerId && typeof window.lintrk === 'function') {
      const liConvId =
        eventName === 'generate_lead'
          ? TRACKING_CONFIG.linkedinLeadConversionId
          : eventName === 'whatsapp_click'
          ? TRACKING_CONFIG.linkedinWhatsappConversionId
          : eventName === 'phone_click'
          ? TRACKING_CONFIG.linkedinPhoneConversionId
          : '';
      if (liConvId) {
        const parsedId = Number(liConvId);
        window.lintrk('track', {
          conversion_id: Number.isFinite(parsedId) ? parsedId : liConvId,
        });
      }
    }
  }

  return eventId;
}

/**
 * Optional server-side Meta CAPI dispatch for event_id deduplication.
 * Sends SHA-256 hashed email/phone only when user consent is explicitly granted.
 * Silently no-ops if server env vars are not configured.
 */
export async function sendMetaCapiEvent(input: {
  eventName: 'Lead' | 'Contact' | 'ViewContent' | 'PageView';
  eventId: string;
  email?: string;
  phone?: string;
  customData?: Record<string, string | number>;
}): Promise<void> {
  if (typeof window === 'undefined' || !hasTrackingConsent()) return;
  try {
    const normalizedPhone = input.phone ? input.phone.replace(/\D/g, '') : '';
    const [em, ph] = await Promise.all([
      input.email ? sha256Hex(input.email) : Promise.resolve(''),
      normalizedPhone ? sha256Hex(normalizedPhone) : Promise.resolve(''),
    ]);

    const fbp = getCookieValue('_fbp');
    const fbc = getCookieValue('_fbc');

    await fetch('/api/meta/capi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event_name: input.eventName,
        event_id: input.eventId,
        event_source_url: window.location.href,
        consent_granted: true,
        user_data: {
          ...(em ? { em: [em] } : {}),
          ...(ph ? { ph: [ph] } : {}),
          ...(fbp ? { fbp } : {}),
          ...(fbc ? { fbc } : {}),
        },
        custom_data: input.customData || {},
      }),
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}
