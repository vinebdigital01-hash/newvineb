import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DemoShowcaseStage from '@/components/DemoShowcaseStage';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS, type DemoCategory } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const INDEXABLE_CATEGORIES = SHOWCASE_CATEGORIES.filter(
  (c): c is { id: DemoCategory; label: string } => c.id !== 'all'
);

export function generateStaticParams() {
  return INDEXABLE_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = INDEXABLE_CATEGORIES.find((entry) => entry.id === category);
  if (!cat) {
    return generateSEO({
      title: 'Portfolio Category Not Found',
      description: 'Explore our live client builds and interactive industry demos.',
      path: '/projects',
      noIndex: true,
    });
  }

  return generateSEO({
    title: `${cat.label} — Live Client Builds & Interactive Demos`,
    description: `Explore live ${cat.label.toLowerCase()} builds and interactive prototypes engineered by Vine B Digital with transparent INR starting packages.`,
    path: `/projects/category/${cat.id}`,
  });
}

export default async function ProjectCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = INDEXABLE_CATEGORIES.find((entry) => entry.id === category);

  if (!cat) {
    notFound();
  }

  const matchingCount = SHOWCASE_ITEMS.filter((item) => item.category === cat.id).length;

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Selected Work', url: `${SITE_CONFIG.domain}/projects` },
          { name: cat.label, url: `${SITE_CONFIG.domain}/projects/category/${cat.id}` },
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
          <span className="text-[#38BDF8]">{cat.label}</span>
        </nav>

        <header className="max-w-4xl mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            {cat.label} · {matchingCount} Verified {matchingCount === 1 ? 'Build' : 'Builds'}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04] mb-5">
            {cat.label} engineered for measurable growth.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Inspect every live desktop and mobile build in this vertical, review key architecture
            highlights, and configure your own project scope without popups.
          </p>
        </header>

        <DemoShowcaseStage key={cat.id} initialCategory={cat.id} />
      </div>
    </div>
  );
}
