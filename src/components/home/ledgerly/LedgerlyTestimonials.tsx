'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Star } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

const highlights = [
  {
    sector: 'Cuberro UK · Baby Gear D2C Store',
    summary:
      'International e-commerce storefront organizing pushchairs, car seats, nursery furniture, and newborn essentials into fast mobile category shopping flows.',
    metric: 'Inspect Cuberro Demo',
    deliverable: 'Live Client · E-Commerce',
    href: '/projects/cuberro',
  },
  {
    sector: 'SK Chevron · Glass Interlayers Exporter',
    summary:
      'Global B2B industrial catalog showcasing EVA, PVB & SGP glass lamination films, Switchable Smart PDLC films, and technical specification inquiries.',
    metric: 'Inspect SK Chevron Live',
    deliverable: 'Live Client · B2B Exports',
    href: '/projects/skchevron',
  },
  {
    sector: 'Duti Heritage · Gurugram Ethnic D2C',
    summary:
      'Pan-India women’s ethnic & fusion apparel storefront built for cotton suit sets, festive collections, and rapid mobile catalog browsing.',
    metric: 'View Duti Heritage Case',
    deliverable: 'Live Client · Gurugram D2C',
    href: '/projects/dutiheritage',
  },
  {
    sector: 'Real Estate, Schools, Travel & Funnels',
    summary:
      'Interactive industry demos across Real Estate listings, CBSE Schools, Boutique Travel Packages, Lead Audit Tools, and D2C Brands ready to test.',
    metric: 'Launch Interactive Stage',
    deliverable: '12+ Live Builds & Demos',
    href: '/projects',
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
            className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#2563EB]/40 transition-colors text-sm font-semibold text-[#0F172A]"
          >
            <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label="4.8 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span>4.8 / 5 on Google Reviews</span>
            <ArrowUpRight className="w-4 h-4 text-[#1D4ED8]" />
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
                aria-hidden={i >= highlights.length ? 'true' : undefined}
                className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] w-[290px] sm:w-[360px] md:w-[440px] flex-shrink-0 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0369A1] font-semibold mb-4">
                    {item.deliverable}
                  </div>
                  <p className="text-base sm:text-lg text-[#0F172A] leading-relaxed mb-8">
                    {item.summary}
                  </p>
                </div>
                <div>
                  <div className="w-12 h-[1px] bg-slate-200 mb-4" />
                  <Link
                    href={item.href}
                    tabIndex={i >= highlights.length ? -1 : undefined}
                    className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-[#2563EB] text-sm sm:text-base hover:underline"
                  >
                    {item.metric} <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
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
