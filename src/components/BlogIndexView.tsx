'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Search, X } from 'lucide-react';
import type { BlogPostEntry } from '@/lib/blog-posts';

export default function BlogIndexView({ posts }: { posts: BlogPostEntry[] }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ['All', ...unique];
  }, [posts]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [featured, ...archive] = posts;

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? trimmedQuery
          ? posts
          : archive
        : posts.filter((p) => p.category === selectedCategory);
    if (!trimmedQuery) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(trimmedQuery) ||
        p.description.toLowerCase().includes(trimmedQuery) ||
        p.category.toLowerCase().includes(trimmedQuery) ||
        p.market.toLowerCase().includes(trimmedQuery) ||
        p.slug.toLowerCase().includes(trimmedQuery)
    );
  }, [archive, posts, selectedCategory, trimmedQuery]);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Editorial Hero Lead Story - Clean Split with Structured Pricing Snapshot (Zero Stock Clip-Art) */}
      {featured && (
        <section className="border-y border-white/12 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em]">
                <span className="text-[#38BDF8] font-semibold">Featured Guide</span>
                <span className="text-white/25">/</span>
                <span className="text-white/75">{featured.category}</span>
                <span className="text-white/25">·</span>
                <span className="text-white/50">{featured.publishedDate}</span>
                <span className="text-white/25">·</span>
                <span className="text-white/50">{featured.readTime}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12] text-white">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="hover:text-[#38BDF8] transition-colors"
                >
                  {featured.title}
                </Link>
              </h2>

              <p className="text-base sm:text-lg text-[#B8C0CC] leading-relaxed max-w-2xl">
                {featured.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  Read Full Guide <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/our-services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white border border-white/15 hover:border-white/35 px-5 py-3 rounded-xl transition-colors"
                >
                  Compare INR Packages
                </Link>
              </div>
            </div>

            {/* Editorial Benchmark Card Instead of Generic Sphere Image */}
            <aside className="lg:col-span-5 rounded-xl border border-white/12 bg-[#0B0E14] p-6 sm:p-7 space-y-5 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                  2027 NCR Budget Snapshot
                </span>
                <span className="font-mono text-[11px] text-white/45">INR · Updated Dec 2026</span>
              </div>

              <div className="divide-y divide-white/10 text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">Business Website</p>
                    <p className="text-xs text-white/50">Vine B Digital starter · 7–14 days</p>
                  </div>
                  <span className="font-mono font-semibold text-white shrink-0">From ₹14,999</span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">Shopify D2C Store</p>
                    <p className="text-xs text-white/50">UPI + COD flow · 2–4 weeks</p>
                  </div>
                  <span className="font-mono font-semibold text-white shrink-0">From ₹24,999</span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">SEO, GEO &amp; Maps 3-Pack</p>
                    <p className="text-xs text-white/50">Monthly growth retainer</p>
                  </div>
                  <span className="font-mono font-semibold text-white shrink-0">From ₹9,999/mo</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-white/65">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>100% domain, source code &amp; ad-account ownership included</span>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* Filter Bar & Clean Architectural Index */}
      <section className="space-y-8">
        <div className="flex flex-col gap-5 pb-5 border-b border-white/12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
                Playbook Archive
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                Engineering, SEO &amp; Growth Field Notes
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search playbooks (e.g. meesho, shopify)..."
                aria-label="Search blog playbooks"
                className="w-full rounded-xl border border-white/12 bg-[#0B0E14] pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#38BDF8] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#06080F] font-semibold'
                        : 'bg-white/[0.04] text-white/70 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-white/50 shrink-0">
              Showing {filteredPosts.length} of {posts.length} guides
            </span>
          </div>
        </div>

        {/* Pure Editorial Index Rows (Zero Fake Clip-Art Thumbnails) */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {filteredPosts.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-base text-white/80">
                No playbooks matched &ldquo;{searchQuery.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredPosts.map((post, idx) => (
            <article key={post.slug} className="group py-7 sm:py-8">
              <Link
                href={`/blog/${post.slug}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center"
              >
                <div className="md:col-span-3 flex flex-wrap md:flex-col gap-x-3 gap-y-1 font-mono text-xs">
                  <span className="text-white/40">
                    {String(idx + 1).padStart(2, '0')} · {post.publishedDate}
                  </span>
                  <span className="text-[#38BDF8] uppercase tracking-wider">{post.category}</span>
                  <span className="text-white/45">{post.readTime} · {post.market}</span>
                </div>

                <div className="md:col-span-7 space-y-2 min-w-0">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {post.description}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/80 group-hover:text-white border border-white/12 group-hover:border-white/35 px-3.5 py-2 rounded-lg transition-colors shrink-0">
                    Read <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
