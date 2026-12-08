import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Book a 45-Min Strategy Call | Vine B Digital',
  description:
    'Reserve a dedicated 45-minute live audit, demo walkthrough, and itemized INR architecture call directly with Vine B Digital via Cal.id.',
  path: '/contact-us/call',
});

export default function StrategyCallPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Contact Us', url: `${SITE_CONFIG.domain}/contact-us` },
          { name: '45-Min Strategy Call', url: `${SITE_CONFIG.domain}/contact-us/call` },
        ]}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/contact-us" className="hover:text-white transition-colors">
            Contact Us
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">45-Min Strategy Call</span>
        </nav>

        <header className="max-w-3xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Direct Discovery Scheduling · Cal.id
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
            Book your 45-minute strategy &amp; demo call.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed">
            Walk through relevant live builds, audit your current site speed or search visibility,
            and leave with a clear INR scope and launch schedule.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialMode="calendar" />
          </div>
        </div>
      </div>
    </div>
  );
}
