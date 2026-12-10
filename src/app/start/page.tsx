import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';

export const metadata: Metadata = generateSEO({
  title: 'Start a Project: Websites, CRM & SEO (INR Pricing)',
  description:
    'Configure your Website (from ₹14,999), Custom CRM (from ₹25,000), Web App (from ₹45,000+), or SEO retainer (from ₹9,999/mo) in 30 seconds. Preview 14 live demos & get a written INR scope.',
  path: '/start',
});

export default function StartFunnelPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Start a Project', url: `${SITE_CONFIG.domain}/start` },
        ]}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <header className="max-w-3xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Interactive Conversion Funnel · Zero Popups
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
            Configure your project roadmap in 3 clean steps.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed">
            Jump straight to a dedicated service brief below or select a custom combination across
            website development, Shopify stores, SEO, and performance marketing.
          </p>

          {/* Direct SEO links to each static service funnel */}
          <div className="flex flex-wrap gap-2 mt-6">
            {PUBLIC_SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/start/${s.slug}`}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-white/75 hover:text-white hover:border-[#38BDF8]/50 transition-colors"
              >
                {s.name} ({s.startingPriceInr})
              </Link>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel />
          </div>
        </div>
      </div>
    </div>
  );
}
