'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/telemetry';

/**
 * Floating WhatsApp action positioned cleanly above MobileBottomNav (80px) on mobile
 * and pinned to the bottom-right corner on desktop.
 */
export default function WhatsAppButton() {
  const pathname = usePathname();

  const href = getWhatsAppUrl(
    `Hi Vine B Digital, I am browsing ${pathname || '/'} and would like to discuss a project.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vine B Digital"
      onClick={() => void trackEvent('whatsapp_click', { pathname: pathname || '/' })}
      className="fixed bottom-[96px] md:bottom-6 right-4 md:right-6 z-[99980] inline-flex items-center gap-2 bg-[#0B0F1A]/95 hover:bg-[#111827] text-white border border-white/15 hover:border-[#22D3EE]/60 px-3.5 py-2.5 md:px-4 md:py-3 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 group"
    >
      <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse shrink-0" />
      <MessageCircle className="w-4 h-4 md:w-5 md:h-5 text-[#25D366] shrink-0" />
      <span className="text-xs md:text-sm font-medium tracking-tight pr-0.5 hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
