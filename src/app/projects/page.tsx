import React from 'react';
import type { Metadata } from 'next';
import DemoShowcaseStage from '@/components/DemoShowcaseStage';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Live Client Work & Interactive Website Demos',
  description:
    'Test live websites and interactive industry demos built by Vine B Digital—covering E-Commerce (Cuberro, Duti Heritage, Vastra Studio), B2B Exports (SK Chevron), Real Estate, Schools, Travel & Lead Funnels.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Selected Work & Live Demos', url: `${SITE_CONFIG.domain}/projects` },
        ]}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <header className="max-w-4xl mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Interactive Demo Stage &amp; Live Client Work · 10+ Delivered Brands
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.04] mb-5">
            Inspect our live builds before you start yours.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Switch between Desktop and Mobile views below across live client platforms and
            industry demos—then launch a tailored project brief in one click.
          </p>
        </header>

        <DemoShowcaseStage />
      </div>
    </div>
  );
}
