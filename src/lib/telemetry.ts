import type { FirebaseApp } from 'firebase/app';
import type { Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let appPromise: Promise<FirebaseApp | null> | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

async function getLazyFirebaseApp(): Promise<FirebaseApp | null> {
  if (!hasFirebaseConfig) return null;
  if (!appPromise) {
    appPromise = import('firebase/app')
      .then(({ initializeApp, getApps, getApp }) =>
        getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
      )
      .catch(() => null);
  }
  return appPromise;
}

/**
 * Dynamically loads Firebase Analytics only when explicitly requested (e.g. after consent or click).
 * Keeps the 430KB+ Firebase SDK completely out of the initial homepage bundle.
 */
export async function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return null;
  const app = await getLazyFirebaseApp();
  if (!app) return null;

  if (!analyticsPromise) {
    analyticsPromise = import('firebase/analytics')
      .then(async ({ isSupported, getAnalytics }) =>
        (await isSupported()) ? getAnalytics(app) : null
      )
      .catch(() => null);
  }
  return analyticsPromise;
}

/**
 * Logs an interaction or conversion event to gtag immediately (if loaded) and Firebase Analytics lazily.
 */
export async function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const win = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, params);
    }
    const analytics = await getFirebaseAnalytics();
    if (analytics) {
      const { logEvent } = await import('firebase/analytics');
      logEvent(analytics, eventName, params);
    }
  } catch {
    // Non-blocking telemetry
  }
}

export interface LeadSubmissionInput {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  city?: string;
  message?: string;
  website?: string;
  source: string;
  consentAccepted?: boolean;
  consentTimestamp?: string;
  turnstileToken?: string;
}

/**
 * Verifies Turnstile server-side via /api/lead first, lazily falls back to Firestore SDK if needed,
 * and emits generate_lead telemetry.
 */
export async function submitLead(input: LeadSubmissionInput): Promise<{ ok: boolean; leadId?: string }> {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Failed to submit lead');
  }

  const data = (await res.json()) as { ok: boolean; leadId?: string };

  let leadId = data.leadId || undefined;
  if (!leadId) {
    try {
      const app = await getLazyFirebaseApp();
      if (app) {
        const { getFirestore, collection, addDoc, serverTimestamp } = await import('firebase/firestore');
        const db = getFirestore(app);
        const { turnstileToken: _token, ...safeFields } = input;
        void _token;
        const docRef = await addDoc(collection(db, 'leads'), {
          ...safeFields,
          status: 'new',
          createdAt: serverTimestamp(),
          clientTimestamp: new Date().toISOString(),
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        });
        leadId = docRef.id;
      }
    } catch {
      // Non-blocking fallback
    }
  }

  await trackEvent('generate_lead', {
    source: input.source,
    service: input.service || 'General',
    city: input.city || 'Delhi NCR',
  });

  return { ok: true, leadId };
}
