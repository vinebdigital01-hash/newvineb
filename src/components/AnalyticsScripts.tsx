'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { getFirebaseAnalytics } from '@/lib/firebase';
import { SITE_CONFIG } from '@/lib/site-config';
import { DPDP_CONSENT_KEY } from '@/components/ConsentBanner';

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'zn8go31yxn';

/**
 * Initializes Google Analytics 4, Firebase Web Analytics, and Microsoft Clarity
 * with India DPDP consent mode: analytics/tracking cookies stay denied by default
 * until explicit user opt-in.
 */
export default function AnalyticsScripts() {
  const ga4Id =
    process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || SITE_CONFIG.measurementId;
  const firebaseGaId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;
  const primaryTagId = ga4Id || firebaseGaId;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(DPDP_CONSENT_KEY) === 'granted') {
        void getFirebaseAnalytics();
        window.clarity?.('consent', true);
      }
    } catch {
      // Ignore storage access failures
    }

    const onConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<'granted' | 'denied'>).detail;
      if (detail === 'granted') {
        void getFirebaseAnalytics();
        window.clarity?.('consent', true);
      } else {
        window.clarity?.('consent', false);
      }
    };

    window.addEventListener('dpdp-consent-changed', onConsentChange);
    return () => window.removeEventListener('dpdp-consent-changed', onConsentChange);
  }, []);

  return (
    <>
      {primaryTagId && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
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
              ${ga4Id ? `gtag('config', '${ga4Id}');` : ''}
              ${firebaseGaId && firebaseGaId !== ga4Id ? `gtag('config', '${firebaseGaId}');` : ''}
            `}
          </Script>
        </>
      )}

      {CLARITY_PROJECT_ID && (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
            var clarityConsent = null;
            try { clarityConsent = localStorage.getItem('${DPDP_CONSENT_KEY}'); } catch (e) {}
            window.clarity("consent", clarityConsent === "granted");
          `}
        </Script>
      )}
    </>
  );
}
