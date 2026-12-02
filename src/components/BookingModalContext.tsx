'use client';

import React, { createContext, useContext, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/firebase';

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
 * Hook allowing interactive sections across the site to route cleanly into the inline
 * Guided Project Funnel (/contact-us#project-funnel) without jarring modal popups.
 */
export function useBookingModal() {
  return useContext(BookingModalContext);
}

/**
 * Provides frictionless route-based handoff into the Guided Project Funnel.
 */
export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const openBooking = useCallback(
    (options?: OpenOptions) => {
      const params = new URLSearchParams();
      if (options?.service) params.set('service', options.service);
      if (options?.mode === 'calendar') params.set('mode', 'call');
      const query = params.toString();
      void trackEvent('open_guided_funnel', { source: options?.source || 'cta' });
      router.push(`/contact-us${query ? `?${query}` : ''}#project-funnel`);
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
