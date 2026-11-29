'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { getFirebaseAnalytics } from '@/lib/firebase';
import { SITE_CONFIG } from '@/lib/site-config';

/**
 * Initializes Google Analytics 4 and Firebase Web Analytics safely after hydration.
 */
export default function AnalyticsScripts() {
  const measurementId =
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || SITE_CONFIG.measurementId;

  useEffect(() => {
    void getFirebaseAnalytics();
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
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
