'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { getFirebaseAnalytics } from '@/lib/telemetry';
import { SITE_CONFIG } from '@/lib/site-config';
import { DPDP_CONSENT_KEY } from '@/components/ConsentBanner';

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'zn8go31yxn';

/**
 * Initializes Google Analytics 4 (Consent Mode default denied) plus
 * Firebase Web Analytics and Microsoft Clarity strictly after explicit DPDP consent.
 */
export default function AnalyticsScripts() {
  const ga4Id =
    process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || SITE_CONFIG.measurementId;
  const firebaseGaId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;
  const primaryTagId = ga4Id || firebaseGaId;
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(DPDP_CONSENT_KEY) === 'granted') {
        const id = window.setTimeout(() => setHasConsent(true), 0);
        void getFirebaseAnalytics();
        window.clarity?.('consent', true);
        return () => window.clearTimeout(id);
      }
    } catch {
      // Ignore storage access failures
    }
    return undefined;
  }, []);

  useEffect(() => {
    const onConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<'granted' | 'denied'>).detail;
      if (detail === 'granted') {
        setHasConsent(true);
        void getFirebaseAnalytics();
        window.clarity?.('consent', true);
      } else {
        setHasConsent(false);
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
            strategy="lazyOnload"
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
          />
          <Script id="ga4-firebase-init" strategy="lazyOnload">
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
            `}
          </Script>
        </>
      )}

      {CLARITY_PROJECT_ID && hasConsent && (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
            window.clarity("consent", true);
          `}
        </Script>
      )}
    </>
  );
}
