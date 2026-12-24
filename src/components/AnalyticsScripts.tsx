'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { getFirebaseAnalytics } from '@/lib/firebase';
import { SITE_CONFIG } from '@/lib/site-config';
import { DPDP_CONSENT_KEY } from '@/components/ConsentBanner';
import {
  TRACKING_CONFIG,
  captureAttributionFromUrl,
  getPageType,
  pushTrackingEvent,
} from '@/lib/tracking';

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'zn8go31yxn';

function resolveClickLocation(el: HTMLElement): string {
  const explicit = el.getAttribute('data-track-location');
  if (explicit) return explicit;
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  if (path.startsWith('/blog')) return 'blog';
  if (path.startsWith('/locations')) return 'location';
  if (path.startsWith('/contact-us') || path.startsWith('/start')) return 'contact';
  return 'page';
}

/**
 * Single clean tracking foundation for GTM, GA4, Google Ads, Meta Pixel, LinkedIn Insight Tag,
 * and Microsoft Clarity.
 *
 * - Google Consent Mode v2 defaults ALL 4 signals to 'denied' until user accepts.
 * - GTM loads if NEXT_PUBLIC_GTM_ID is set; otherwise falls back to direct GA4 (never both).
 * - Meta Pixel & LinkedIn Insight Tag mount ONLY after explicit consent.
 * - Delegated click tracking captures whatsapp_click, phone_click, email_click, and cta_click
 *   across the entire site with zero layout changes and double-tap deduplication.
 */
export default function AnalyticsScripts() {
  const pathname = usePathname() || '/';
  const [consented, setConsented] = useState(false);
  const lastTrackedPathRef = useRef<string | null>(null);
  const lastClickRef = useRef<{ key: string; ts: number }>({ key: '', ts: 0 });

  const gtmId = TRACKING_CONFIG.gtmId;
  const ga4Id = TRACKING_CONFIG.ga4Id || SITE_CONFIG.measurementId;
  const googleAdsId = TRACKING_CONFIG.googleAdsId;
  const firebaseGaId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;
  const primaryDirectId = ga4Id || firebaseGaId || googleAdsId;
  const metaPixelId = TRACKING_CONFIG.metaPixelId;
  const linkedinPartnerId = TRACKING_CONFIG.linkedinPartnerId;

  // Sync consent state on mount and on banner updates
  useEffect(() => {
    try {
      const isGranted = window.localStorage.getItem(DPDP_CONSENT_KEY) === 'granted';
      setConsented(isGranted);
      if (isGranted) {
        void getFirebaseAnalytics();
        window.clarity?.('consent', true);
      }
    } catch {
      // Ignore storage access failures
    }

    const onConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<'granted' | 'denied'>).detail;
      const isGranted = detail === 'granted';
      setConsented(isGranted);
      if (isGranted) {
        void getFirebaseAnalytics();
        window.clarity?.('consent', true);
      } else {
        window.clarity?.('consent', false);
      }
    };

    window.addEventListener('dpdp-consent-changed', onConsentChange);
    return () => window.removeEventListener('dpdp-consent-changed', onConsentChange);
  }, []);

  // Capture UTM + click IDs on landing and fire exactly ONE page_view per route change
  useEffect(() => {
    captureAttributionFromUrl();
    if (lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;

    pushTrackingEvent('page_view');

    const pageType = getPageType(pathname);
    if (pageType === 'projects' || pathname.startsWith('/projects/')) {
      const slug = pathname.startsWith('/projects/')
        ? pathname.replace('/projects/', '').split('/')[0]
        : 'projects_index';
      pushTrackingEvent('view_portfolio', { project_name: slug });
    } else if (
      pathname === '/our-services' ||
      pathname === '/start' ||
      pathname.startsWith('/start/') ||
      pathname.includes('website-banwane-me-kitna-kharcha')
    ) {
      pushTrackingEvent('view_pricing', { content_name: pathname });
    }
  }, [pathname]);

  // Delegated site-wide click tracking (header, footer, floating, contact, blog, location)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest('a') as HTMLAnchorElement | null;
      const ctaEl = target.closest('[data-track-cta]') as HTMLElement | null;

      const now = Date.now();
      const dedupe = (key: string) => {
        if (lastClickRef.current.key === key && now - lastClickRef.current.ts < 400) {
          return true;
        }
        lastClickRef.current = { key, ts: now };
        return false;
      };

      if (anchor) {
        const href = (anchor.getAttribute('href') || '').trim();
        const location = resolveClickLocation(anchor);

        if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
          if (!dedupe(`wa:${location}:${href}`)) {
            pushTrackingEvent('whatsapp_click', { button_location: location });
          }
          return;
        }
        if (href.startsWith('tel:')) {
          if (!dedupe(`tel:${location}:${href}`)) {
            pushTrackingEvent('phone_click', { button_location: location });
          }
          return;
        }
        if (href.startsWith('mailto:')) {
          if (!dedupe(`mail:${location}:${href}`)) {
            pushTrackingEvent('email_click', { button_location: location });
          }
          return;
        }
      }

      if (ctaEl) {
        const location = resolveClickLocation(ctaEl);
        const text = (ctaEl.getAttribute('data-track-cta') || ctaEl.textContent || '')
          .trim()
          .slice(0, 80);
        if (!dedupe(`cta:${location}:${text}`)) {
          pushTrackingEvent('cta_click', { button_text: text, button_location: location });
        }
      }
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <>
      {/* 1. Google Consent Mode v2 defaults MUST initialize before GTM / gtag */}
      <Script id="google-consent-default" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var _savedConsent = null;
          try { _savedConsent = localStorage.getItem('${DPDP_CONSENT_KEY}'); } catch (e) {}
          var _consentState = _savedConsent === 'granted' ? 'granted' : 'denied';
          gtag('consent', 'default', {
            analytics_storage: _consentState,
            ad_storage: _consentState,
            ad_user_data: _consentState,
            ad_personalization: _consentState,
            wait_for_update: 500
          });
        `}
      </Script>

      {/* 2. Primary Tag Foundation: GTM if configured, otherwise single direct GA4 fallback */}
      {gtmId ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      ) : (
        primaryDirectId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${primaryDirectId}`}
            />
            <Script id="ga4-direct-init" strategy="afterInteractive">
              {`
                gtag('js', new Date());
                ${ga4Id ? `gtag('config', '${ga4Id}', { send_page_view: false });` : ''}
                ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ''}
              `}
            </Script>
          </>
        )
      )}

      {/* 3. Meta Pixel: loads ONLY after explicit user consent, exactly once */}
      {consented && metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
          `}
        </Script>
      )}

      {/* 4. LinkedIn Insight Tag: loads ONLY after explicit user consent, exactly once */}
      {consented && linkedinPartnerId && (
        <Script id="linkedin-insight-init" strategy="afterInteractive">
          {`
            _linkedin_partner_id = "${linkedinPartnerId}";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            (function(l) {
              if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
              window.lintrk.q=[]}
              var s = document.getElementsByTagName("script")[0];
              var b = document.createElement("script");
              b.type = "text/javascript";b.async = true;
              b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
              s.parentNode.insertBefore(b, s);
            })(window.lintrk);
          `}
        </Script>
      )}

      {/* 5. Microsoft Clarity (consent-gated, lazyOnload to protect TBT/INP) */}
      {CLARITY_PROJECT_ID && (
        <Script id="microsoft-clarity" strategy="lazyOnload">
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
