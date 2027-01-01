'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export const DPDP_CONSENT_KEY = 'vineb_dpdp_consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function openDpdpConsentModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-dpdp-consent'));
  }
}

/**
 * Minimal, unobtrusive analytics consent bar compliant with India's DPDP Act, 2023.
 * Analytics storage remains denied by default until explicit user opt-in.
 */
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    try {
      const saved = window.localStorage.getItem(DPDP_CONSENT_KEY);
      if (!saved) {
        timer = setTimeout(() => setVisible(true), 700);
      }
    } catch {
      timer = setTimeout(() => setVisible(true), 700);
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener('open-dpdp-consent', handleReopen);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('open-dpdp-consent', handleReopen);
    };
  }, []);

  const applyChoice = (choice: 'granted' | 'denied') => {
    try {
      window.localStorage.setItem(DPDP_CONSENT_KEY, choice);
    } catch {
      // Ignore storage failures in restricted modes
    }

    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: choice,
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }

    window.dispatchEvent(new CustomEvent('dpdp-consent-changed', { detail: choice }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie Preferences"
      className="fixed bottom-[82px] md:bottom-5 left-3 right-3 sm:left-4 sm:right-auto sm:max-w-[360px] z-[99985] rounded-xl bg-[#0B0E14]/95 border border-white/10 px-3 py-2.5 sm:px-4 sm:py-3.5 text-white shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-md"
    >
      <div className="flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-2.5 sm:gap-3">
        <p className="text-[11.5px] sm:text-[12.5px] text-slate-300 leading-snug sm:leading-relaxed m-0">
          Essential cookies &amp; optional analytics.{' '}
          <Link
            href="/privacy-policy"
            className="text-white underline underline-offset-2 hover:text-slate-200 whitespace-nowrap"
          >
            Privacy Policy
          </Link>
        </p>

        <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => applyChoice('denied')}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/15 hover:border-white/30 text-[11.5px] sm:text-[12px] font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => applyChoice('granted')}
            className="px-3 sm:px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-200 text-[#06080F] text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
