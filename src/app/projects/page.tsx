'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

const SHOWCASE_WORK = [
  {
    tag: 'Website Development · Delhi NCR',
    title: 'High-Speed Corporate & Service Website',
    scope: 'Custom Web Architecture, Mobile Conversion Layout, Technical SEO & WhatsApp Lead Pipeline',
    outcome: 'Fast-loading business website engineered around direct call & WhatsApp inquiries.',
    image: '/bento_web_experience_1784821364703.jpg',
  },
  {
    tag: 'Shopify & E-Commerce · D2C',
    title: 'Conversion-Focused Online Storefront',
    scope: 'Product Merchandising, UPI/Card/COD Checkout Tuning, Meta Retargeting & Google Shopping',
    outcome: 'Streamlined mobile checkout reducing cart drop-offs while maximizing average order value.',
    image: '/bento_commerce_1784821385431.jpg',
  },
  {
    tag: 'Client Portals & Lead Automation',
    title: 'Client Reporting & Growth Dashboards',
    scope: 'Interactive Lead & ROAS Dashboards, Automated Follow-Ups & Google Analytics Tracking',
    outcome: 'Unified acquisition and performance dashboards replacing messy spreadsheets.',
    image: '/bento_product_design_1784821374070.jpg',
  },
  {
    tag: 'Brand Identity & Ad Creatives',
    title: 'Packaging, Brand Guidelines & Performance Creatives',
    scope: 'Brand Positioning, Visual Storytelling, Scroll-Stopping Meta & Google Ad Creatives',
    outcome: 'Cohesive omnichannel creative systems engineered for instant trust across Instagram, Google & Web.',
    image: '/images/hero/brand-identity-hero.webp',
  },
];

export default function ProjectsPage() {
  const { openBooking } = useBookingModal();

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            Selected Capabilities &amp; Builds
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Websites &amp; growth systems built to convert attention into revenue.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            From high-converting business websites to Shopify stores, Local SEO ecosystems, and paid ad systems—explore what we build for partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {SHOWCASE_WORK.map((item, i) => (
            <div key={i} className={`group ${i % 2 !== 0 ? 'md:mt-16' : ''}`}>
              <div className="overflow-hidden rounded-2xl mb-6 bg-[#0D111C] border border-white/10 aspect-[16/11] relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={900}
                  height={620}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] mb-2">
                {item.tag}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-white/60 mb-2">{item.scope}</p>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-4">
                {item.outcome}
              </p>
              <button
                type="button"
                onClick={() => openBooking({ service: item.title, source: `projects_card_${i}` })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#22D3EE] transition-colors cursor-pointer"
              >
                Request Walkthrough on Call <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
