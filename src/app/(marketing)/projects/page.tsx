import React from 'react';
import type { Metadata } from 'next';
import DemoShowcaseStage from '@/components/DemoShowcaseStage';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: '15 Website & Shopify Demos to Test Free (2027) | Vine B Digital',
  description:
    'Test 15 live website, Shopify and CRM demos before you hire. Real estate, D2C, makhana stores, schools and custom CRMs. Built by Vine B Digital, Patel Nagar, Ghaziabad. Websites from ₹14,999.',
  path: '/projects',
});

export default function ProjectsPage() {
  const pageUrl = `${SITE_CONFIG.domain}/projects`;
  const projectsGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Live Websites, CRM & Shopify Demos (Test Online)',
        description:
          'Preview 15 interactive Desktop & Mobile demos built by Vine B Digital, covering Real Estate, Makhana D2C, Schools, Lead Funnels, B2B Portals, and Shopify Stores.',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.domain,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#projects`,
        name: 'Vine B Digital Live Websites & Interactive Demos',
        numberOfItems: SHOWCASE_ITEMS.length,
        itemListElement: SHOWCASE_ITEMS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: `${SITE_CONFIG.domain}/projects/${item.id}`,
        })),
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsGraph).replace(/</g, '\\u003c'),
        }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <header className="max-w-4xl mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Interactive Demo Stage &amp; Live Client Work · 10+ Delivered Brands
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.04] mb-5">
            Live Website, Shopify, CRM &amp; Funnel Demos in Delhi NCR
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Switch between Desktop and Mobile views below across live client platforms and
            industry demos, then launch a tailored project brief in one click.
          </p>
        </header>

        <DemoShowcaseStage />
      </div>
    </div>
  );
}
