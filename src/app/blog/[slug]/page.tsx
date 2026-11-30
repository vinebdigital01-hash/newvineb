import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { generateSEO } from "@/lib/seo";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-posts";
import { ArticleStructuredData } from "@/components/StructuredData";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return generateSEO({
      title: slug.split("-").join(" "),
      description:
        "Digital engineering, Local SEO, and growth playbooks from Vine B Digital in Delhi NCR.",
      path: `/blog/${slug}`,
    });
  }
  return generateSEO({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.publishedDate,
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogPostBySlug(slug) || {
    slug,
    category: "Insights",
    title: slug.split("-").join(" "),
    description:
      "Engineering high-converting websites, Local SEO systems, and performance marketing pipelines.",
    readTime: "5 min read",
    publishedDate: "2026-12-01",
    market: "Delhi NCR Playbook",
    image: "/bento_web_experience_1784821364703.jpg",
    lead: "Engineering high-converting websites, Local SEO systems, and performance marketing pipelines for ambitious Delhi NCR & global brands.",
    sections: [
      {
        heading: "1. Architecture First, Traffic Second",
        body: "Sustainable digital growth starts with a fast, indexable web platform built around buyer clarity—making every Meta, Google Search, or organic visit work harder.",
      },
      {
        heading: "2. Measurable Growth Loops",
        body: "Combining technical SEO, Google Business Profile visibility, and real-time lead routing guarantees no high-intent prospect waits overnight for a response.",
      },
    ],
    takeaway:
      "Need help applying this playbook to your business? Book a 45-minute strategy audit with Vine B Digital.",
  };

  return (
    <article className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <ArticleStructuredData article={article} />

      <div className="px-6 sm:px-8 max-w-4xl mx-auto mb-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/60 hover:text-[#22D3EE] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Insights
        </Link>

        <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider">
          <span className="text-[#22D3EE] border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1 rounded-full">
            {article.category}
          </span>
          <time dateTime={article.publishedDate} className="text-white/45">
            {article.publishedDate}
          </time>
          <span className="text-white/45">· {article.readTime}</span>
          <span className="text-white/45">· {article.market}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
          {article.title}
        </h1>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-8 mb-14">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D111C] aspect-[16/9] relative">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
            className="object-cover"
          />
        </div>
      </div>

      <div className="px-6 sm:px-8 max-w-3xl mx-auto space-y-10">
        <p className="geo-summary text-xl sm:text-2xl leading-relaxed font-medium text-white">
          {article.lead}
        </p>

        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3 border-t border-white/10 pt-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {section.heading}
            </h2>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              {section.body}
            </p>
          </section>
        ))}

        <blockquote className="geo-takeaway border-l-4 border-[#22D3EE] bg-[#0D111C] rounded-r-2xl p-6 sm:p-8 text-lg sm:text-xl font-medium text-white">
          {article.takeaway}
        </blockquote>

        <div className="rounded-2xl bg-[#0D111C] border border-[#2563EB]/30 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] mb-1">
              Free Strategy Audit
            </p>
            <h3 className="text-xl sm:text-2xl font-bold">
              Want this implemented for your brand?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SITE_CONFIG.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-sm font-semibold px-5 py-3 rounded-full hover:brightness-110 transition-all"
            >
              <Calendar className="w-4 h-4" /> Book 45-Min Call
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 border border-white/20 text-white text-sm font-medium px-5 py-3 rounded-full hover:border-[#22D3EE] transition-colors"
            >
              Send Brief <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
