'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const capabilitiesStrip = [
  'Website Development',
  'Local SEO · Delhi NCR',
  'Google Business Profile',
  'Shopify & E-Commerce',
  'Meta & Google Ads',
  'Amazon & Flipkart Growth',
  'Sales Funnels & CRM',
  'Ghaziabad · Noida · Gurugram',
];

export default function TrustStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (trackRef.current) {
      gsap.to(trackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none',
      });
    }
  }, []);

  return (
    <section className="pt-20 pb-12 overflow-hidden bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 mb-8 text-center">
        <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-[0.2em] font-mono">
          Engineering &amp; Acquisition Stack Built for High-Growth NCR &amp; D2C Brands
        </p>
      </div>

      <div
        className="w-full"
        style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)' }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {capabilitiesStrip.map((item, i) => (
                <div key={`${dup}-${i}`} className="mx-6 sm:mx-10 shrink-0 flex items-center gap-6 sm:gap-10">
                  <span className="font-semibold text-slate-800 text-lg sm:text-2xl tracking-tight whitespace-nowrap">
                    {item}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
