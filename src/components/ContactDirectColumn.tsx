'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl, getTelUrl, getMailtoUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/telemetry';

export default function ContactDirectColumn({ className = '' }: { className?: string } = {}) {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className={`lg:col-span-5 space-y-8 ${className}`}>
      <div className="border-t border-white/15 pt-6 space-y-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
            Phone &amp; WhatsApp (Sales &amp; Support)
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={getTelUrl()}
              onClick={() => void trackEvent('phone_click', { location: 'contact_page' })}
              className="inline-flex items-center gap-2 text-lg sm:text-xl font-semibold text-white hover:text-[#38BDF8] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, connecting from the Contact page.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackEvent('whatsapp_click', { location: 'contact_page' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-black transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Chat
            </a>
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
            Email &amp; Support Desk
          </p>
          <a
            href={getMailtoUrl()}
            className="inline-flex items-center gap-2 text-base sm:text-lg text-white hover:text-[#38BDF8] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#38BDF8]" />
            {SITE_CONFIG.email}
          </a>
          <p className="text-xs text-white/45 mt-1">
            Direct agency desk: {SITE_CONFIG.backupEmail}
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
            Registered Office · Ghaziabad
          </p>
          <p className="inline-flex items-start gap-2 text-sm sm:text-base text-white/85 leading-relaxed">
            <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
            <span>{SITE_CONFIG.address.full}</span>
          </p>
          <p className="text-xs text-white/55 mt-2">
            {SITE_CONFIG.legalName} ({SITE_CONFIG.entityType}) · Mon–Sat, 10:00 AM – 7:30 PM IST
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:underline underline-offset-4"
            >
              Open in Google Maps &amp; Reviews <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-xs font-mono text-white/45">{SITE_CONFIG.udyamNumber}</span>
          </div>
        </div>
      </div>

      {/* Embedded Google Map */}
      <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] h-[240px]">
        {!mapLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-xs text-white/60 pointer-events-none">
            <MapPin className="w-5 h-5 text-[#38BDF8]" />
            <span>Patel Nagar 2nd, Ghaziabad (UP 201001)</span>
            <span className="text-[11px] text-white/40">Map loads from Google Maps when available</span>
          </div>
        )}
        <iframe
          src={SITE_CONFIG.googleMapsEmbedUrl}
          title="Vine B Digital Ghaziabad Office Map"
          width="100%"
          height="100%"
          loading="lazy"
          onLoad={() => setMapLoaded(true)}
          className="relative z-10 w-full h-full border-0 bg-white grayscale contrast-125 opacity-95 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
