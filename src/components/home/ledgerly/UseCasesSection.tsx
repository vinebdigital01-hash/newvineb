'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServiceSlug } from '@/lib/agency-knowledge';

const audiences = [
  {
    id: 'dtc',
    title: 'D2C & E-Commerce',
    headline: 'Storefronts built for higher AOV & lower RTO.',
    scenario: 'Custom Shopify storefronts, prepaid UPI/card checkout optimization, and ROAS-focused Meta & Google Shopping funnels.',
    metric: { label: 'Focus Metric', value: 'AOV & Repeat ROAS' },
    activeColor: 'bg-gradient-to-br from-white to-[#EFF6FF] border border-[#2563EB]/25 shadow-[0_12px_36px_-10px_rgba(37,99,235,0.12)]',
    badgeColor: 'bg-[#2563EB]/10 text-[#1D4ED8] border border-[#2563EB]/20',
    barColor: 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4]',
  },
  {
    id: 'local',
    title: 'Delhi NCR Local Brands',
    headline: 'Dominate Ghaziabad, Noida & Gurugram maps.',
    scenario: 'Google Business Profile Local 3-Pack rankings, hyper-local Search Ads, and direct WhatsApp call funnels for clinics, builders & showrooms.',
    metric: { label: 'Primary Channel', value: 'Maps + Search + WhatsApp' },
    activeColor: 'bg-gradient-to-br from-white to-[#ECFEFF] border border-[#0891B2]/25 shadow-[0_12px_36px_-10px_rgba(6,182,212,0.12)]',
    badgeColor: 'bg-[#0891B2]/10 text-[#0E7490] border border-[#0891B2]/20',
    barColor: 'bg-gradient-to-r from-[#0891B2] to-[#22D3EE]',
  },
  {
    id: 'startups',
    title: 'Startups & B2B Services',
    headline: 'Launch fast. Convert organic & outbound traffic.',
    scenario: 'High-speed business websites, custom client portals, CRM automations, and high-intent consultation booking flows.',
    metric: { label: 'Core Engineering', value: '< 0.8s First Paint' },
    activeColor: 'bg-gradient-to-br from-white to-[#EFF6FF] border border-[#2563EB]/25 shadow-[0_12px_36px_-10px_rgba(37,99,235,0.12)]',
    badgeColor: 'bg-[#2563EB]/10 text-[#1D4ED8] border border-[#2563EB]/20',
    barColor: 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4]',
  },
  {
    id: 'marketplace',
    title: 'Amazon & Flipkart Sellers',
    headline: 'Win the Buy Box & lower marketplace ACOS.',
    scenario: 'Keyword-engineered titles, A+ rich content creatives, and profitable sponsored product campaigns across Amazon India & Flipkart.',
    metric: { label: 'Growth Lever', value: 'Organic Rank + ACOS' },
    activeColor: 'bg-gradient-to-br from-white to-[#ECFEFF] border border-[#0891B2]/25 shadow-[0_12px_36px_-10px_rgba(6,182,212,0.12)]',
    badgeColor: 'bg-[#0891B2]/10 text-[#0E7490] border border-[#0891B2]/20',
    barColor: 'bg-gradient-to-r from-[#0891B2] to-[#22D3EE]',
  },
];

export default function UseCasesSection() {
  const [activeId, setActiveId] = useState('dtc');

  return (
    <section className="bg-[#F8FAFC] py-16 lg:py-32 border-t border-slate-200/70">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <h2 className="text-[32px] md:text-[48px] lg:text-[56px] text-[#0F172A] font-medium tracking-tight mb-10 lg:mb-16 max-w-2xl">
          Tailored growth systems for ambitious teams.
        </h2>

        <div className="flex flex-col lg:flex-row h-auto lg:h-[600px] gap-4 w-full">
          {audiences.map((audience) => {
            const isActive = activeId === audience.id;
            return (
              <div
                key={audience.id}
                onMouseEnter={() => setActiveId(audience.id)}
                onClick={() => setActiveId(audience.id)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col lg:flex-row items-stretch will-change-[flex,transform,opacity]
                  ${isActive ? `lg:flex-[4] h-auto ${audience.activeColor}` : 'lg:flex-[0.7] h-[64px] lg:h-auto bg-white border border-slate-200/80 hover:bg-slate-50'}`}
              >
                <div
                  className={`p-4 lg:p-6 flex items-center justify-between lg:justify-center w-full lg:w-auto h-full absolute inset-0 z-10 transition-opacity duration-300 ${
                    isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <h3 className="text-[#0F172A] font-medium text-base sm:text-lg whitespace-nowrap lg:-rotate-90 origin-center">
                    {audience.title}
                  </h3>
                </div>

                <div
                  className={`p-6 md:p-10 h-full w-full flex flex-col justify-between transition-opacity duration-700 delay-100 ${
                    isActive ? 'opacity-100' : 'opacity-0 pointer-events-none hidden lg:flex'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 sm:mb-6 transition-colors duration-500 ${audience.badgeColor}`}
                    >
                      {audience.title}
                    </span>
                    <h3 className="text-[24px] sm:text-[28px] md:text-[36px] text-[#0F172A] font-semibold leading-tight mb-3 sm:mb-4">
                      {audience.headline}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base md:text-xl max-w-md">
                      {audience.scenario}
                    </p>
                  </div>

                  <div className="mt-6 sm:mt-8 flex flex-wrap items-end justify-between gap-4">
                    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm w-full sm:w-auto sm:min-w-[240px]">
                      <div className="text-xs uppercase tracking-wider text-slate-500 font-medium mb-1">
                        {audience.metric.label}
                      </div>
                      <div className="text-xl sm:text-2xl font-semibold text-[#0F172A]">
                        {audience.metric.value}
                      </div>
                      <div className="mt-3 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full w-3/4 transition-colors duration-500 ${audience.barColor}`} />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href={
                          audience.id === 'dtc'
                            ? '/projects/category/ecommerce'
                            : audience.id === 'local'
                            ? '/projects/leadfind'
                            : audience.id === 'startups'
                            ? '/projects/neoxagency'
                            : '/projects/category/ecommerce'
                        }
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                      >
                        See Live Demos <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/start/${getServiceSlug(audience.title)}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#2563EB] hover:underline underline-offset-4"
                      >
                        Plan Roadmap <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
