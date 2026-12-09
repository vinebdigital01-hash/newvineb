import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export function generateStaticParams() {
  return SHOWCASE_ITEMS.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = SHOWCASE_ITEMS.find((item) => item.id === slug);
  if (!demo) {
    return generateSEO({
      title: 'Start a Project',
      description: 'Configure your digital growth scope with Vine B Digital.',
      path: '/start',
      noIndex: true,
    });
  }

  return generateSEO({
    title: `Build Like ${demo.name} (${demo.startingPriceInr})`,
    description: `Launch a project inspired by ${demo.name} (${demo.industry}) with ${demo.recommendedService}. Starts at ${demo.startingPriceInr} · ${demo.deliveryTimeline}.`,
    path: `/start/demo/${demo.id}`,
  });
}

export default async function StartDemoFunnelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = SHOWCASE_ITEMS.find((item) => item.id === slug);

  if (!demo) {
    notFound();
  }

  const numericPrice = demo.startingPriceInr.replace(/[^\d]/g, '') || '14999';
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${demo.recommendedService} (${demo.name} Architecture)`,
    description: `${demo.summary} Timeline: ${demo.deliveryTimeline}.`,
    url: `${SITE_CONFIG.domain}/start/demo/${demo.id}`,
    provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    areaServed: ['Ghaziabad', 'Noida', 'Gurugram', 'New Delhi', 'Faridabad'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: numericPrice,
      availability: 'https://schema.org/InStock',
      url: `${SITE_CONFIG.domain}/start/demo/${demo.id}`,
    },
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Selected Work', url: `${SITE_CONFIG.domain}/projects` },
          { name: demo.name, url: `${SITE_CONFIG.domain}/projects/${demo.id}` },
          { name: `Build Like ${demo.name}`, url: `${SITE_CONFIG.domain}/start/demo/${demo.id}` },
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
          <Link href="/projects" className="hover:text-white transition-colors">
            Selected Work
          </Link>
          <span>/</span>
          <Link href={`/projects/${demo.id}`} className="hover:text-white transition-colors">
            {demo.name}
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Configure Brief</span>
        </nav>

        <header className="max-w-4xl mb-12 sm:mb-14 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Demo-Anchored Funnel · Pre-Selected Architecture: {demo.name}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            Build your platform inspired by {demo.name}.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-3xl">
            Pre-configured for <strong>{demo.recommendedService}</strong> ({demo.startingPriceInr}{' '}
            · {demo.deliveryTimeline}). Customize your target market, budget range, and timeline in
            seconds.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService={demo.recommendedService}
              initialDemoId={demo.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
