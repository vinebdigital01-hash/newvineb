import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, collection, addDoc, serverTimestamp, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getAnalytics, isSupported, logEvent, type Analytics } from 'firebase/analytics';
import {
  pushTrackingEvent,
  sendMetaCapiEvent,
  type TrackingEventName,
} from '@/lib/tracking';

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

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;
let storageInstance: FirebaseStorage | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

/**
 * Returns the singleton Firebase App instance when public env config is available.
 */
export function getFirebaseApp(): FirebaseApp | null {
  if (!hasFirebaseConfig) return null;
  if (!appInstance) {
    appInstance = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  return appInstance;
}

/**
 * Returns the Firebase Auth client instance.
 */
export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!authInstance) {
    authInstance = getAuth(app);
  }
  return authInstance;
}

/**
 * Returns the Firebase Storage client instance.
 */
export function getFirebaseStorage(): FirebaseStorage | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!storageInstance) {
    storageInstance = getStorage(app);
  }
  return storageInstance;
}

/**
 * Returns the Firestore client instance.
 */
export function getFirestoreDb(): Firestore | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!dbInstance) {
    dbInstance = getFirestore(app);
  }
  return dbInstance;
}

/**
 * Lazily initializes Firebase Analytics only in supported browser contexts.
 */
export async function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return null;
  const app = getFirebaseApp();
  if (!app) return null;

  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => (supported ? getAnalytics(app) : null))
      .catch(() => null);
  }
  return analyticsPromise;
}

/**
 * Logs an interaction or conversion event to Firebase Analytics and the shared dataLayer tracker.
 * Never duplicates direct gtag calls when GTM is configured.
 */
export async function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const analytics = await getFirebaseAnalytics();
    if (analytics) {
      logEvent(analytics, eventName, params);
    }
    pushTrackingEvent(eventName as TrackingEventName, params);
  } catch {
    // Non-blocking telemetry
  }
}

export interface LeadSubmissionInput {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  budgetRange?: string;
  city?: string;
  message?: string;
  website?: string;
  source: string;
  turnstileToken?: string;
}

/**
 * Verifies Turnstile server-side via /api/lead first, persists in Firestore,
 * and dispatches Resend/Telegram notifications.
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

  // Also write via browser Firestore SDK when server REST write was skipped
  let leadId = data.leadId || undefined;
  if (!leadId) {
    try {
      const db = getFirestoreDb();
      if (db) {
        const { turnstileToken: _token, ...safeFields } = input;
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

  const eventId = pushTrackingEvent('generate_lead', {
    source: input.source,
    service_selected: input.service || 'General',
    ...(input.budgetRange ? { budget_range: input.budgetRange } : {}),
    city: input.city || 'Delhi NCR',
  });

  // Also log to Firebase Analytics if configured
  try {
    const analytics = await getFirebaseAnalytics();
    if (analytics) {
      logEvent(analytics, 'generate_lead', {
        source: input.source,
        service: input.service || 'General',
        city: input.city || 'Delhi NCR',
      });
    }
  } catch {
    // Non-blocking telemetry
  }

  // Optional consent-gated Meta CAPI event (SHA-256 hashed email/phone, deduplicated by event_id)
  void sendMetaCapiEvent({
    eventName: 'Lead',
    eventId,
    email: input.email,
    phone: input.phone,
    customData: {
      content_name: input.service || 'General',
      city: input.city || 'Delhi NCR',
    },
  });

  return { ok: true, leadId };
}
