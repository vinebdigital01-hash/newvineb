'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

const highlights = [
  {
    sector: 'Duti Heritage · Gurugram, Delhi NCR',
    summary:
      'Pan-India women’s ethnic & fusion fashion e-commerce storefront featuring cotton suit sets, co-ord sets, and festive anarkalis with mobile-first shopping flows.',
    metric: 'dutiheritage.co.in (Live)',
    deliverable: 'D2C E-Commerce · Live Client',
    url: 'https://dutiheritage.co.in',
  },
  {
    sector: 'SK Chevron · Global B2B Exporter',
    summary:
      'Industrial & architectural website for EVA, PVB & SGP glass lamination interlayers, Switchable Smart PDLC films, and luxury metal/woven mesh inserts.',
    metric: 'skchevron.com (Live)',
    deliverable: 'B2B Website · Live Client',
    url: 'https://www.skchevron.com',
  },
  {
    sector: 'Local Clinic & Healthcare · Ghaziabad',
    summary:
      'Complete Google Business Profile rebuild, local landing architecture, and WhatsApp call tracking turning map searches into steady daily patient appointments.',
    metric: 'Local 3-Pack Visibility',
    deliverable: 'GMB + Website Dev',
    url: null,
  },
  {
    sector: 'Marketplace & Omnichannel · India',
    summary:
      'Listing keyword architecture, A+ visual assets, and controlled sponsored ads eliminating wasted clicks while scaling profitable SKU visibility on Amazon & Flipkart.',
    metric: 'Higher Organic Share',
    deliverable: 'Amazon + Flipkart SEO',
    url: null,
  },
];

export default function LedgerlyTestimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!trackRef.current) return;

    gsap.to(trackRef.current, {
      xPercent: -50,
      ease: 'none',
      duration: 36,
      repeat: -1,
      force3D: true,
    });
  }, { scope: sectionRef });

  const duplicatedHighlights = [...highlights, ...highlights];

  return (
    <section ref={sectionRef} className="bg-[#F8FAFC] py-20 lg:py-32 overflow-hidden border-t border-slate-200/70">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <h2 className="text-[32px] md:text-[48px] lg:text-[56px] text-[#0F172A] font-medium tracking-tight mb-4">
            Built for real results.<br />Verified across NCR.
          </h2>
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#2563EB] underline underline-offset-4 transition-colors"
          >
            View our Google Maps Profile &amp; Client Reviews <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div
          className="relative w-full overflow-hidden flex items-center py-4"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div ref={trackRef} className="flex gap-5 sm:gap-8 w-max pl-4">
            {duplicatedHighlights.map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] w-[290px] sm:w-[360px] md:w-[440px] flex-shrink-0 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0284C7] font-semibold mb-4">
                    {item.deliverable}
                  </div>
                  <p className="text-base sm:text-lg text-[#0F172A] leading-relaxed mb-8">
                    {item.summary}
                  </p>
                </div>
                <div>
                  <div className="w-12 h-[1px] bg-slate-200 mb-4" />
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-[#2563EB] text-sm sm:text-base hover:underline"
                    >
                      {item.metric} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="font-semibold text-[#0F172A] text-sm sm:text-base">{item.metric}</div>
                  )}
                  <div className="text-xs sm:text-sm text-slate-500 mt-0.5">{item.sector}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
