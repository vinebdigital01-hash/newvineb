'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

const VERIFIED_CLIENTS = [
  {
    name: 'Duti Heritage',
    domain: 'dutiheritage.co.in',
    url: 'https://dutiheritage.co.in',
    location: 'Gurugram, Delhi NCR',
    sector: 'D2C E-Commerce · Women’s Ethnic & Fusion Apparel',
    summary:
      'Pan-India online fashion storefront showcasing curated cotton suit sets, co-ord sets, and festive anarkalis with mobile-first catalog browsing, order fulfillment workflows, and conversion-focused merchandising.',
    deliverables: ['E-Commerce Storefront', 'Catalog & Collection UX', 'Mobile Shopping Flow'],
  },
  {
    name: 'SK Chevron',
    domain: 'skchevron.com',
    url: 'https://www.skchevron.com',
    location: 'Delhi NCR · Global Exports',
    sector: 'B2B Manufacturing & Exports · Architectural Glass Interlayers',
    summary:
      'B2B industrial & architectural showcase for EVA, PVB, and SGP lamination interlayers, Switchable Smart PDLC films, and luxury metal/woven mesh inserts—built to convert architect and distributor inquiries.',
    deliverables: ['B2B Website Development', 'Product Catalog Architecture', 'Lead & Quotation Flow'],
  },
];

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
        <div className="max-w-4xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            Verified Client Work · 10+ Brands Served Across India
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Websites &amp; growth systems built to convert attention into revenue.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Explore live client websites alongside the D2C e-commerce, B2B manufacturing, Local SEO,
            and paid acquisition systems we build for partners.
          </p>
        </div>

        {/* Live Featured Client Portfolio */}
        <div className="mb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Featured Live Client Builds
            </h2>
            <span className="font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE]">
              10+ Active &amp; Delivered Clients
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client.domain}
                className="rounded-3xl bg-[#0D111C] border border-white/12 hover:border-[#22D3EE]/45 transition-colors p-7 sm:p-9 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE]">
                      <Globe className="w-3.5 h-3.5" /> {client.domain}
                    </span>
                    <span className="text-xs font-mono text-white/50">{client.location}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1.5">
                    {client.name}
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/55 mb-4">
                    {client.sector}
                  </p>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-5">
                    {client.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {client.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:underline underline-offset-4"
                  >
                    Visit Live Website <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        service: `Similar build to ${client.name} (${client.domain})`,
                        source: `client_card_${client.domain}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 px-4 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    Build Similar Project <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Capabilities Showcase */}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-10">
          Core Capabilities &amp; Solutions
        </h2>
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
