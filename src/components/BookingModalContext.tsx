'use client';

import React, { createContext, useContext, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/telemetry';
import { getServiceSlug } from '@/lib/agency-knowledge';

type BookingMode = 'calendar' | 'brief';

interface OpenOptions {
  service?: string;
  mode?: BookingMode;
  source?: string;
}

interface BookingModalContextValue {
  openBooking: (options?: OpenOptions) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue>({
  openBooking: () => {},
  closeBooking: () => {},
});

/**
 * Hook allowing interactive sections across the site to route cleanly into static
 * SEO funnel pages (/start, /start/[slug], /contact-us/call) without query strings or modals.
 */
export function useBookingModal() {
  return useContext(BookingModalContext);
}

/**
 * Provides frictionless route-based handoff into static SEO conversion routes.
 */
export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const openBooking = useCallback(
    (options?: OpenOptions) => {
      void trackEvent('open_guided_funnel', { source: options?.source || 'cta' });
      if (options?.mode === 'calendar') {
        router.push('/contact-us/call');
        return;
      }
      if (options?.service) {
        router.push(`/start/${getServiceSlug(options.service)}`);
        return;
      }
      router.push('/start');
    },
    [router]
  );

  const closeBooking = useCallback(() => {}, []);

  return (
    <BookingModalContext.Provider value={{ openBooking, closeBooking }}>
      {children}
    </BookingModalContext.Provider>
  );
}
