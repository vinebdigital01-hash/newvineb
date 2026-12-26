'use client';

import React from 'react';
import Link from 'next/link';
import { GOOGLE_MAPS_CASE_STUDIES } from '@/lib/case-studies';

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
  return (
    <section className="pt-20 pb-12 overflow-hidden bg-[#F8FAFC] border-b border-slate-200/70">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes trust-strip-scroll {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        .trust-strip-track {
          animation: trust-strip-scroll 24s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .trust-strip-track { animation: none; }
        }
      ` }} />
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 mb-8 text-center">
        <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-[0.2em] font-mono">
          Engineering &amp; Acquisition Stack Built for High-Growth NCR &amp; D2C Brands
        </p>
      </div>

      <div
        className="w-full"
        style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)' }}
      >
        <div className="trust-strip-track flex w-max will-change-transform">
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

      {/* Compact Google Maps Proof Strip */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 mt-10 pt-8 border-t border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0369A1] mb-1.5">
              Verified Google Maps Optimization
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Vine B Digital optimizes Google Business Profiles across Ghaziabad and Delhi NCR for category precision, official phone approvals, and Local 3-Pack calls across 4 documented client profiles.
            </p>
          </div>
          <Link
            href="/case-studies/google-maps-optimization"
            className="text-xs sm:text-sm font-semibold text-[#0369A1] hover:underline whitespace-nowrap"
          >
            See all Google Maps case studies -&gt;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {GOOGLE_MAPS_CASE_STUDIES.filter((c) => c.clientConsent).map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/google-maps-optimization/${study.slug}`}
              className="rounded-xl bg-white border border-slate-200 hover:border-[#0284C7]/50 p-4 transition-colors shadow-xs"
            >
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                {study.industry} · {study.optimizedYear}
              </p>
              <p className="text-sm font-bold text-slate-900 mt-1">{study.clientName}</p>
              <p className="text-xs text-[#0369A1] font-medium mt-1">
                {study.phoneApproved ? 'Full GBP + Approved Phones' : 'Full GBP Optimization'}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
