'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { getFirebaseAnalytics } from '@/lib/firebase';
import { SITE_CONFIG } from '@/lib/site-config';
import { DPDP_CONSENT_KEY } from '@/components/ConsentBanner';

/**
 * Initializes Google Analytics 4 and Firebase Web Analytics with India DPDP consent mode:
 * analytics storage stays denied by default until explicit user opt-in.
 */
export default function AnalyticsScripts() {
  const measurementId =
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || SITE_CONFIG.measurementId;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(DPDP_CONSENT_KEY) === 'granted') {
        void getFirebaseAnalytics();
      }
    } catch {
      // Ignore storage access failures
    }

    const onConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<'granted' | 'denied'>).detail;
      if (detail === 'granted') {
        void getFirebaseAnalytics();
      }
    };

    window.addEventListener('dpdp-consent-changed', onConsentChange);
    return () => window.removeEventListener('dpdp-consent-changed', onConsentChange);
  }, []);

  if (!measurementId) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script id="ga4-firebase-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var savedConsent = null;
          try { savedConsent = localStorage.getItem('${DPDP_CONSENT_KEY}'); } catch (e) {}
          gtag('consent', 'default', {
            analytics_storage: savedConsent === 'granted' ? 'granted' : 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
