import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, ExternalLink } from "lucide-react";
import { generateSEO } from "@/lib/seo";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-posts";
import { ArticleStructuredData, FAQStructuredData } from "@/components/StructuredData";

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
      title: "Article Not Found",
      description:
        "Explore digital engineering, Local SEO, and growth playbooks from Vine B Digital in Delhi NCR.",
      path: "/blog",
      noIndex: true,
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
  const article = getBlogPostBySlug(slug);
  if (!article) {
    notFound();
  }

  return (
    <article className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <ArticleStructuredData article={article} />
      {article.faqs && article.faqs.length > 0 && (
        <FAQStructuredData faqs={article.faqs} />
      )}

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
        {article.author && (
          <p className="mt-4 text-xs sm:text-sm font-mono text-white/55">
            By {article.author}
          </p>
        )}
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
          <section key={section.heading} className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {section.heading}
            </h2>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              {section.body}
            </p>

            {section.paragraphs &&
              section.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="text-base sm:text-lg text-white/75 leading-relaxed">
                  {para}
                </p>
              ))}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2.5 pl-1">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-base text-white/80 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0 mt-2.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="overflow-x-auto rounded-xl border border-white/12 bg-[#0B0E14]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-white/12 bg-white/[0.03]">
                      {section.table.headers.map((header) => (
                        <th
                          key={header}
                          className="py-3 px-4 font-mono text-xs uppercase tracking-wider text-[#38BDF8]"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.02]">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 leading-relaxed ${
                              cIdx === 0 ? "font-medium text-white" : "text-white/75"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.note && (
              <p className="text-xs sm:text-sm text-white/55 border-l-2 border-white/20 pl-3.5 leading-relaxed">
                {section.note}
              </p>
            )}
          </section>
        ))}

        {article.faqs && article.faqs.length > 0 && (
          <section className="space-y-5 border-t border-white/12 pt-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8] mb-1">
                Frequently Asked Questions
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Common Buyer Questions Answered
              </h2>
            </div>
            <div className="space-y-4">
              {article.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#0B0E14] border border-white/10 p-5 space-y-2"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <blockquote className="geo-takeaway border-l-4 border-[#22D3EE] bg-[#0D111C] rounded-r-2xl p-6 sm:p-8 text-lg sm:text-xl font-medium text-white">
          {article.takeaway}
        </blockquote>

        {article.sources && article.sources.length > 0 && (
          <section className="border-t border-white/10 pt-6 space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-white/50">
              Primary Sources &amp; Verification References
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-white/65">
              {article.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                  >
                    {src.label} <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="rounded-2xl bg-[#0D111C] border border-[#2563EB]/30 p-7 sm:p-9 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] mb-1">
                Transparent Year-1 Scope &amp; Quote
              </p>
              <h3 className="text-xl sm:text-2xl font-bold">
                Want this implemented for your brand?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact-us/call"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-sm font-semibold px-5 py-3 rounded-full hover:brightness-110 transition-all"
              >
                <Calendar className="w-4 h-4" /> Book 45-Min Call
              </Link>
              <Link
                href="/start"
                className="inline-flex items-center gap-1.5 border border-white/20 text-white text-sm font-medium px-5 py-3 rounded-full hover:border-[#22D3EE] transition-colors"
              >
                Configure Brief <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {article.ctaLinks && article.ctaLinks.length > 0 && (
            <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/10">
              {article.ctaLinks.map((cta) => (
                <Link
                  key={cta.href}
                  href={cta.href}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-white/75 hover:text-white hover:border-[#38BDF8]/50 transition-colors"
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
