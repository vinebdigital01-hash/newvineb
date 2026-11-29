'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

const SERVICE_DISCIPLINES = [
  {
    num: '01',
    title: 'Next.js & Custom Web Development',
    summary:
      'Sub-second web platforms, custom conversion landing pages, SaaS frontends, and internal CRM portals engineered cleanly from first principles.',
    deliverables: ['Next.js App Router + Edge SSR', '90+ Core Web Vitals Architecture', 'Bespoke UI/UX & Motion', 'Firebase / API Backend Wiring'],
  },
  {
    num: '02',
    title: 'Search Engine Optimization (SEO & GEO)',
    summary:
      'Technical SEO, structured schema entity graphs, high-intent NCR commercial pages, and Answer Engine / AI Overview content engineering.',
    deliverables: ['Technical Crawl & Schema Audits', 'Local City & Vertical Silos', 'Passage-Level GEO/AIO Content', 'High-Authority Link & Citation Strategy'],
  },
  {
    num: '03',
    title: 'Google Business Profile (GMB) & Local Pack',
    summary:
      'Built for businesses targeting Ghaziabad, Noida, Gurugram, New Delhi & Faridabad—turning high-intent map searches into calls and foot traffic.',
    deliverables: ['Category & Service Architecture', 'Review Velocity Workflows', 'Weekly Posts & Seeded Q&A', 'NAP Citation Consistency'],
  },
  {
    num: '04',
    title: 'Performance Marketing (Google & Meta Ads)',
    summary:
      'Full-funnel Google Search, Meta Ads, YouTube & LinkedIn acquisition engineered around lead quality, attribution clarity, and net ROAS.',
    deliverables: ['Search & Meta Funnel Setup', 'Pixel + Conversion API Tracking', 'Ad Creative Testing Sprints', 'WhatsApp & CRM Lead Sync'],
  },
  {
    num: '05',
    title: 'Headless Shopify & E-Commerce',
    summary:
      'High-AOV storefronts, bundle merchandisers, prepaid-conversion flows, and marketplace optimization on Amazon India & Flipkart.',
    deliverables: ['Shopify Plus / Custom Storefronts', 'Prepaid & RTO Checkout Flows', 'Amazon & Flipkart Listing SEO', 'Sponsored Ads ACOS Tuning'],
  },
  {
    num: '06',
    title: 'Sales Funnels & Lead Automation',
    summary:
      'Automated qualification workflows connecting your landing pages directly to Cal.id, Firestore, WhatsApp alerts, and Resend email follow-ups.',
    deliverables: ['Interactive Audit & Quote Flows', 'Instant WhatsApp / Telegram Pings', 'Cal.id Automated Scheduling', 'Follow-Up Email Sequences'],
  },
];

export default function ServicesPage() {
  const { openBooking } = useBookingModal();

  return (
    <div className="bg-[#04060D] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AFD0D] mb-4">
            Services · Delhi NCR &amp; Worldwide
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            One senior team across engineering, design, and acquisition.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Every discipline below is engineered to work as one system—fast custom code, measurable local search visibility, and zero-leak lead conversion.
          </p>
        </div>

        <div className="border-t border-white/15">
          {SERVICE_DISCIPLINES.map((service) => (
            <div
              key={service.num}
              className="py-10 sm:py-14 border-b border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-[#9AFD0D] tracking-widest">
                  {service.num} / 06
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mt-2 mb-3">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9AFD0D] shrink-0 mt-0.5" />
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-2 flex lg:justify-end pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: service.title,
                      source: `services_page_${service.num}`,
                    })
                  }
                  className="inline-flex items-center gap-2 text-sm font-semibold text-black bg-[#9AFD0D] hover:bg-[#8fed00] px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Call <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
