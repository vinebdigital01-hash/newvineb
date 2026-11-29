'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

const audiences = [
  {
    id: 'dtc',
    title: 'D2C & E-Commerce',
    headline: 'Storefronts built for higher AOV & lower RTO.',
    scenario: 'Headless Shopify builds, COD/prepaid checkout optimization, and ROAS-focused Meta & Google Shopping funnels.',
    metric: { label: 'Focus Metric', value: 'AOV & Repeat ROAS' },
    activeColor: 'bg-emerald-50 border border-emerald-200',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    barColor: 'bg-emerald-500',
  },
  {
    id: 'local',
    title: 'Delhi NCR Local Brands',
    headline: 'Dominate Ghaziabad, Noida & Gurugram maps.',
    scenario: 'Google Business Profile Local 3-Pack rankings, hyper-local Search Ads, and direct WhatsApp call funnels for clinics, builders & showrooms.',
    metric: { label: 'Primary Channel', value: 'Maps + Search + WhatsApp' },
    activeColor: 'bg-blue-50 border border-blue-200',
    badgeColor: 'bg-blue-100 text-blue-800',
    barColor: 'bg-blue-500',
  },
  {
    id: 'startups',
    title: 'Startups & B2B SaaS',
    headline: 'Ship fast. Convert organic & outbound traffic.',
    scenario: 'Sub-second Next.js marketing sites, custom client portals, CRM automations, and high-intent demo request flows.',
    metric: { label: 'Core Engineering', value: '< 0.8s First Paint' },
    activeColor: 'bg-purple-50 border border-purple-200',
    badgeColor: 'bg-purple-100 text-purple-800',
    barColor: 'bg-purple-500',
  },
  {
    id: 'marketplace',
    title: 'Amazon & Flipkart Sellers',
    headline: 'Win the Buy Box & lower marketplace ACOS.',
    scenario: 'Keyword-engineered titles, A+ rich content creatives, and profitable sponsored product campaigns across Amazon India & Flipkart.',
    metric: { label: 'Growth Lever', value: 'Organic Rank + ACOS' },
    activeColor: 'bg-orange-50 border border-orange-200',
    badgeColor: 'bg-orange-100 text-orange-800',
    barColor: 'bg-orange-500',
  },
];

export default function UseCasesSection() {
  const [activeId, setActiveId] = useState('dtc');
  const { openBooking } = useBookingModal();

  return (
    <section className="bg-white py-16 lg:py-32">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <h2 className="text-[32px] md:text-[48px] lg:text-[56px] text-[#1D1D1D] font-medium tracking-tight mb-10 lg:mb-16 max-w-2xl">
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
                  ${isActive ? `lg:flex-[4] h-auto ${audience.activeColor}` : 'lg:flex-[0.7] h-[64px] lg:h-auto bg-[#F8FAFC] border border-zinc-200 hover:bg-zinc-100'}`}
              >
                <div
                  className={`p-4 lg:p-6 flex items-center justify-between lg:justify-center w-full lg:w-auto h-full absolute inset-0 z-10 transition-opacity duration-300 ${
                    isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <h3 className="text-[#1D1D1D] font-medium text-base sm:text-lg whitespace-nowrap lg:-rotate-90 origin-center">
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
                    <h3 className="text-[24px] sm:text-[28px] md:text-[36px] text-[#1D1D1D] font-semibold leading-tight mb-3 sm:mb-4">
                      {audience.headline}
                    </h3>
                    <p className="text-zinc-600 text-sm sm:text-base md:text-xl max-w-md">
                      {audience.scenario}
                    </p>
                  </div>

                  <div className="mt-6 sm:mt-8 flex flex-wrap items-end justify-between gap-4">
                    <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 shadow-sm w-full sm:w-auto sm:min-w-[240px]">
                      <div className="text-xs uppercase tracking-wider text-zinc-500 font-medium mb-1">
                        {audience.metric.label}
                      </div>
                      <div className="text-xl sm:text-2xl font-semibold text-[#1D1D1D]">
                        {audience.metric.value}
                      </div>
                      <div className="mt-3 h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full w-3/4 transition-colors duration-500 ${audience.barColor}`} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openBooking({
                          service: audience.title,
                          source: `usecase_${audience.id}`,
                        });
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D1D1D] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Plan My Growth Roadmap <ArrowRight className="w-4 h-4" />
                    </button>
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
