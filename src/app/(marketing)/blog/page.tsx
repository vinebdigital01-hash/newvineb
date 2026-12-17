import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { BLOG_POSTS } from '@/lib/blog-posts';
import BlogIndexView from '@/components/BlogIndexView';

export const metadata: Metadata = generateSEO({
  title: 'Insights & Growth Playbooks',
  description:
    'Practical engineering architectures, 2027 website & Shopify cost breakdowns, AI search (GEO) tactics, and Local SEO playbooks for Delhi NCR brands by Vine B Digital.',
  path: '/blog',
});

export default function Blog() {
  const pageUrl = `${SITE_CONFIG.domain}/blog`;
  const blogIndexGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Insights & Growth Playbooks',
        description:
          'Practical engineering architectures, 2027 website & Shopify cost breakdowns, AI search (GEO) tactics, and Local SEO playbooks for Delhi NCR brands by Vine B Digital.',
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
            name: 'Blog',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#posts`,
        name: 'Vine B Digital Insights & Playbooks',
        numberOfItems: BLOG_POSTS.length,
        itemListElement: BLOG_POSTS.map((post, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
            datePublished: post.publishedDate,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogIndexGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Clean Editorial Masthead */}
        <header className="mb-10 sm:mb-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 pb-5 border-b border-white/10">
            <span className="text-[#38BDF8]">Vine B Digital Journal · Insights</span>
            <span>{BLOG_POSTS.length} Published Playbooks · Delhi NCR &amp; India</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-bold tracking-tight leading-[1.03] text-white">
                Field notes on web speed, search rankings &amp; D2C scale.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                Practical breakdowns of real INR build costs, Shopify checkout economics, Google
                Business Profile tactics, and AI search citations written from daily execution.
              </p>
            </div>
          </div>
        </header>

        <BlogIndexView posts={BLOG_POSTS} />

        {/* Clean Bottom Studio Bridge */}
        <section className="mt-16 rounded-2xl border border-white/12 bg-[#0B0E14] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Test Before You Commit
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Inspect 15 live client storefronts &amp; industry demos first.
            </h2>
            <p className="text-sm sm:text-base text-white/65">
              Compare live Desktop &amp; Mobile builds, review transparent INR packages starting
              at ₹14,999, or configure your Year-1 roadmap in 60 seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              Inspect Live Demos <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/35 text-white font-medium text-sm px-5 py-3.5 rounded-xl transition-colors"
            >
              INR Pricing Catalog
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
