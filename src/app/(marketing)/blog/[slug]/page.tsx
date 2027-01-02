import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, ExternalLink } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blog-posts';
import { SITE_CONFIG } from '@/lib/site-config';
import { MeeshoCalculatorClient } from '@/components/MeeshoCalculatorClient';
import { OwnershipSelfCheck } from '@/components/rescue/OwnershipSelfCheck';
import { WhatsAppRescueCta } from '@/components/rescue/WhatsAppRescueCta';
import { RichBlogText, stripMarkdownLinks } from '@/components/RichBlogText';
import {
  BlogFaqAccordion,
  BlogReadingProgress,
  BlogTableOfContents,
  CopyArticleLinkButton,
  type TocItem,
} from '@/components/BlogArticleClient';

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
      title: 'Article Not Found',
      description:
        'Explore digital engineering, Local SEO, and growth playbooks from Vine B Digital in Delhi NCR.',
      path: '/blog',
      noIndex: true,
    });
  }
  return generateSEO({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: 'article',
    publishedTime: post.publishedDate,
    modifiedTime: post.updatedDate ?? post.publishedDate,
    skipBrandSuffix: post.skipBrandSuffix,
    keywords: post.keywords,
    ogTitle: post.ogTitle,
    ogDescription: post.ogDescription,
    imageAlt: post.imageAlt,
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogPostBySlug(slug);
  if (!article) {
    notFound();
  }

  const currentIdx = BLOG_POSTS.findIndex((p) => p.slug === article.slug);
  const nextArticle =
    currentIdx >= 0 && BLOG_POSTS.length > 1
      ? BLOG_POSTS[(currentIdx + 1) % BLOG_POSTS.length]
      : null;

  const tocItems: TocItem[] = [
    ...article.sections.map((sec, idx) => ({
      id: `section-${idx + 1}`,
      label: stripMarkdownLinks(sec.heading),
    })),
    ...(article.faqs && article.faqs.length > 0
      ? [{ id: 'faq-section', label: 'Frequently Asked Questions' }]
      : []),
  ];

  const pageUrl = `${SITE_CONFIG.domain}/blog/${article.slug}`;
  const articleImageUrl = article.image.startsWith('http')
    ? article.image
    : `${SITE_CONFIG.domain}${article.image}`;
  const articleGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': article.schemaType ?? 'BlogPosting',
        '@id': `${pageUrl}#article`,
        headline: article.title,
        description: article.description,
        image: [articleImageUrl],
        ...(article.inLanguage ? { inLanguage: article.inLanguage } : {}),
        ...(article.about ? { about: article.about } : {}),
        datePublished: article.publishedDate,
        dateModified: article.updatedDate ?? article.publishedDate,
        author:
          article.authorType === 'Organization'
            ? {
                '@type': 'Organization',
                name: article.author || SITE_CONFIG.brandName,
                url: SITE_CONFIG.domain,
              }
            : {
                '@type': 'Person',
                name: SITE_CONFIG.founderName,
                url: `${SITE_CONFIG.domain}/about-us`,
                sameAs: [SITE_CONFIG.founderLinkedIn],
              },
        publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': pageUrl,
        },
      },
      ...(article.serviceSchema
        ? [
            {
              '@type': 'Service',
              '@id': `${pageUrl}#service`,
              name: article.serviceSchema.name,
              provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
              areaServed: article.serviceSchema.areaServed,
              url: pageUrl,
              offers: {
                '@type': 'Offer',
                price: article.serviceSchema.price,
                priceCurrency: article.serviceSchema.priceCurrency,
                url: pageUrl,
              },
            },
          ]
        : []),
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
            item: `${SITE_CONFIG.domain}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: pageUrl,
          },
        ],
      },
      ...(article.faqs && article.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${pageUrl}#faq`,
              mainEntity: article.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28 overflow-x-clip lg:overflow-x-visible">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleGraph).replace(/</g, '\\u003c'),
        }}
      />
      <BlogReadingProgress />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Top Breadcrumb + Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">
              Insights
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">{article.category}</span>
          </nav>

          <div className="flex items-center gap-3">
            <CopyArticleLinkButton />
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Guides
            </Link>
          </div>
        </div>

        {/* Crisp Editorial Masthead Above the Fold */}
        <header className="max-w-4xl mb-10 sm:mb-12 space-y-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-white/50">
            <span className="text-[#38BDF8] font-semibold">{article.category}</span>
            <span className="text-white/25">·</span>
            <time dateTime={article.publishedDate}>{article.publishedDate}</time>
            <span className="text-white/25">·</span>
            <span>{article.readTime}</span>
            <span className="text-white/25">·</span>
            <span>{article.market}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.1] text-white break-words">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="w-8 h-8 rounded-full bg-white text-[#06080F] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0">
              {article.authorType === 'Organization' ? 'VB' : 'NK'}
            </span>
            <div className="text-xs sm:text-sm min-w-0">
              <p className="font-medium text-white">
                {article.author || 'Neeraj Kumar, Founder - Vine B Digital'}
              </p>
              <p className="font-mono text-[11px] text-white/45">
                Ghaziabad &amp; Delhi NCR · Verified Agency Playbook
              </p>
            </div>
          </div>
        </header>

        {/* Main 12-Column Editorial Layout: default stretch gives sticky sidebar full scroll runway */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 w-full min-w-0">
            {/* Mobile Compact Jump Menu */}
            <div className="lg:hidden">
              <BlogTableOfContents items={tocItems} />
            </div>

            {/* Optional Opt-In Cover Image (only rendered when article.showCoverImage is true) */}
            {article.showCoverImage && (
              <div className="mb-8 overflow-hidden rounded-2xl border border-white/12 bg-[#0B0E14]">
                <Image
                  src={article.image}
                  alt={article.imageAlt ?? article.title}
                  width={1344}
                  height={756}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {/* Answer-First Short Executive Capsule (Zero Filler Cover Image Above Content) */}
            <div className="geo-summary rounded-r-xl border-l-2 border-[#38BDF8] bg-[#0B0E14] p-5 sm:p-8 mb-10 space-y-2 max-w-full">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8] block">
                  Executive Summary · Quick Answer
                </span>
                {article.lastVerified && (
                  <span className="font-mono text-[10px] sm:text-[11px] text-white/55 border border-white/10 rounded-full px-2.5 py-0.5">
                    Last Verified: {article.lastVerified}
                  </span>
                )}
              </div>
              <p className="text-base sm:text-xl leading-relaxed text-[#E2E8F0] font-normal">
                <RichBlogText text={article.lead} />
              </p>
              {article.leadExtra && (
                <p className="text-[16px] sm:text-[17px] leading-[1.8] text-[#CBD5E1] pt-2">
                  <RichBlogText text={article.leadExtra} />
                </p>
              )}
            </div>

            {/* Article Body */}
            <div className="space-y-12 w-full max-w-full lg:max-w-[74ch] min-w-0">
              {article.interactiveWidget === 'meesho-calculator' && (
                <MeeshoCalculatorClient />
              )}
              {article.interactiveWidget === 'ownership-self-check' && (
                <OwnershipSelfCheck />
              )}

              {article.sections.map((section, idx) => (
                <section
                  key={section.heading}
                  id={`section-${idx + 1}`}
                  className="scroll-mt-32 space-y-5 border-t border-white/10 pt-9 first:border-t-0 first:pt-0 min-w-0"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#38BDF8] block">
                      Section {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug break-words">
                      <RichBlogText text={section.heading} />
                    </h2>
                  </div>

                  {section.body && (
                    <p className="text-[16px] sm:text-[17px] text-[#CBD5E1] leading-[1.8]">
                      <RichBlogText text={section.body} />
                    </p>
                  )}

                  {section.paragraphs &&
                    section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[16px] sm:text-[17px] text-[#CBD5E1] leading-[1.8]"
                      >
                        <RichBlogText text={para} />
                      </p>
                    ))}

                  {section.subsections &&
                    section.subsections.map((sub) => (
                      <div key={sub.heading} className="space-y-2.5 pt-2">
                        <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                          <RichBlogText text={sub.heading} />
                        </h3>
                        {sub.paragraphs.map((para, spIdx) => (
                          <p
                            key={spIdx}
                            className="text-[16px] sm:text-[17px] text-[#CBD5E1] leading-[1.8]"
                          >
                            <RichBlogText text={para} />
                          </p>
                        ))}
                      </div>
                    ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-3 border-l border-white/15 pl-5 py-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-[15px] sm:text-[16px] text-[#E2E8F0] leading-relaxed"
                        >
                          <RichBlogText text={bullet} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="my-2">
                      {/* Mobile Stacked Key-Value Cards (Zero Horizontal Overflow or Clipped Columns) */}
                      <div className="sm:hidden divide-y divide-white/12 rounded-xl border border-white/12 bg-[#0B0E14]">
                        {section.table.rows.map((row, rIdx) => (
                          <div key={rIdx} className="p-4 space-y-2.5">
                            {row.map((cell, cIdx) => (
                              <div key={cIdx} className={cIdx === 0 ? 'pb-1' : 'flex flex-col gap-0.5'}>
                                {cIdx === 0 ? (
                                  <p className="text-sm font-semibold text-white">{cell}</p>
                                ) : (
                                  <>
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                                      {section.table?.headers[cIdx]}
                                    </span>
                                    <span className="text-sm text-[#CBD5E1] leading-snug">{cell}</span>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>

                      {/* Desktop / Tablet Clean Multi-Column Table */}
                      <div className="hidden sm:block overflow-x-auto rounded-xl border border-white/12 bg-[#0B0E14]">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-white/12 bg-[#0F141F]">
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-3.5 px-4 leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-semibold text-white'
                                        : 'text-[#CBD5E1]'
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
                    </div>
                  )}

                  {section.note && (
                    <p className="text-xs sm:text-sm text-white/60 border-l-2 border-white/20 pl-3.5 leading-relaxed">
                      <RichBlogText text={section.note} />
                    </p>
                  )}
                </section>
              ))}

              {/* Clean Interactive FAQ Accordion */}
              {article.faqs && article.faqs.length > 0 && (
                <section id="faq-section" className="scroll-mt-32 space-y-5 border-t border-white/12 pt-10">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] mb-1">
                      Questions &amp; Answers
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      Frequently Asked Buyer Questions
                    </h2>
                  </div>
                  <BlogFaqAccordion faqs={article.faqs} />
                </section>
              )}

              {/* Bottom Key Takeaway */}
              {!article.hideTakeaway && article.takeaway && (
                <blockquote className="geo-takeaway rounded-xl border border-white/12 bg-[#0B0E14] p-6 sm:p-7 space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8] block">
                    Bottom Line
                  </span>
                  <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                    {article.takeaway}
                  </p>
                </blockquote>
              )}

              {/* Verified Official Primary Sources */}
              {article.sources && article.sources.length > 0 && (
                <section className="border-t border-white/10 pt-6 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                    Primary Verification References
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/60">
                    {article.sources.map((src) => (
                      <li key={src.url} className="break-words">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                        >
                          <span>{src.label}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Optional Rescue WhatsApp Triage CTA (Only for rescue articles) */}
              {article.rescueRefTag && (
                <WhatsAppRescueCta
                  refTag={article.rescueRefTag}
                  tierHint={article.rescueTierHint}
                />
              )}

              {/* Crisp Editorial Conversion Bar (Clean Solid Contrast, Zero Raw Path Strings) */}
              <section className="rounded-xl border border-white/12 bg-[#0B0E14] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                      Actionable Next Step · Vine B Digital
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Inspect live builds before scoping yours.
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <Link
                      href="/start"
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
                    >
                      Configure Scope <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/contact-us/call"
                      className="inline-flex items-center gap-1.5 border border-white/15 hover:border-white/35 text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-[#38BDF8]" /> 45-Min Call
                    </Link>
                  </div>
                </div>

                {article.ctaLinks && article.ctaLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {article.ctaLinks.map((cta) => (
                      <Link
                        key={cta.href}
                        href={cta.href}
                        className="text-xs font-medium px-3.5 py-2 rounded-lg border border-white/12 bg-[#06080F] text-white/80 hover:text-white hover:border-[#38BDF8]/50 transition-colors"
                      >
                        {cta.label}
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {/* Next Playbook Navigation Strip */}
              {nextArticle && (
                <Link
                  href={`/blog/${nextArticle.slug}`}
                  className="group block border-t border-white/12 pt-8"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45 mb-2">
                    Up Next Playbook
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                      {nextArticle.title}
                    </h4>
                    <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-[#38BDF8] shrink-0 transition-colors" />
                  </div>
                </Link>
              )}
            </div>
          </div>

          {/* Right Desktop Sticky TOC & Quick Brief Sidebar (Stretches full row height so aside sticks) */}
          <div className="lg:col-span-4 hidden lg:block self-stretch">
            <BlogTableOfContents items={tocItems} />
          </div>
        </div>
      </div>
    </article>
  );
}
