import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { GOOGLE_MAPS_CASE_STUDIES, getCaseStudyBySlug } from '@/lib/case-studies';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';

export function generateStaticParams() {
  return GOOGLE_MAPS_CASE_STUDIES.filter((c) => c.clientConsent).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return generateSEO({
      title: 'Case Study Not Found',
      description: 'Google Maps optimization case study by Vine B Digital.',
      path: '/case-studies/google-maps-optimization',
      noIndex: true,
    });
  }

  return generateSEO({
    title: `${study.clientName} Google Maps Case Study`,
    description: study.summary,
    path: `/case-studies/google-maps-optimization/${study.slug}`,
  });
}

export default async function GoogleMapsCaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const others = GOOGLE_MAPS_CASE_STUDIES.filter((c) => c.clientConsent && c.slug !== study.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${study.clientName} Google Maps Optimization Case Study`,
    description: study.summary,
    image: `${SITE_CONFIG.domain}/images/services/google-maps-local-rank.jpg`,
    datePublished: study.lastUpdated,
    dateModified: study.lastUpdated,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.founderName,
      jobTitle: 'Founder',
      worksFor: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    },
    publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    about: {
      '@type': 'LocalBusiness',
      name: study.clientName,
      sameAs: study.mapsUrl,
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}/case-studies/google-maps-optimization/${study.slug}`,
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          {
            name: 'Google Maps Case Studies',
            url: `${SITE_CONFIG.domain}/case-studies/google-maps-optimization`,
          },
          {
            name: study.clientName,
            url: `${SITE_CONFIG.domain}/case-studies/google-maps-optimization/${study.slug}`,
          },
        ]}
      />
      <FAQStructuredData faqs={study.faqs} />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/case-studies/google-maps-optimization" className="hover:text-white transition-colors">
            Google Maps Case Studies
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">{study.clientName}</span>
        </nav>

        <header className="space-y-5 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> {study.industry} · {study.city} ({study.optimizedYear})
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
            {study.clientName}: Google Maps Optimization Case Study
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base text-white/85 leading-relaxed">
            {study.summary}
          </div>
          <p className="text-xs font-mono text-white/50">
            By {SITE_CONFIG.founderName}, Founder, {SITE_CONFIG.brandName} · Last updated {study.lastUpdated}
          </p>
        </header>

        {/* Snapshot Table */}
        <section className="mb-12 rounded-2xl border border-white/12 overflow-hidden bg-[#0B0E14]">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-white/10 text-white/80">
              <tr>
                <th className="py-3.5 px-5 font-mono text-xs uppercase text-white/60 w-44">Client</th>
                <td className="py-3.5 px-5 font-semibold text-white">{study.clientName}</td>
              </tr>
              <tr>
                <th className="py-3.5 px-5 font-mono text-xs uppercase text-white/60">Industry</th>
                <td className="py-3.5 px-5">{study.industry}</td>
              </tr>
              <tr>
                <th className="py-3.5 px-5 font-mono text-xs uppercase text-white/60">Location &amp; Year</th>
                <td className="py-3.5 px-5">
                  {study.city} · Optimized {study.optimizedYear}
                </td>
              </tr>
              <tr>
                <th className="py-3.5 px-5 font-mono text-xs uppercase text-white/60">Services</th>
                <td className="py-3.5 px-5">{study.servicesDelivered.join(', ')}</td>
              </tr>
              <tr>
                <th className="py-3.5 px-5 font-mono text-xs uppercase text-white/60">Live Maps URL</th>
                <td className="py-3.5 px-5">
                  <a
                    href={study.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                  >
                    Open Google Maps Profile <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="text-2xl font-bold">The Problem</h2>
          <p className="text-white/75 leading-relaxed">{study.problem}</p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="text-2xl font-bold">What We Did</h2>
          <ul className="space-y-3">
            {study.actions.map((act) => (
              <li key={act} className="flex items-start gap-2.5 text-white/80 text-sm sm:text-base">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </section>

        {study.metrics.length > 0 && (
          <section className="space-y-4 mb-10">
            <h2 className="text-2xl font-bold">Verified Results</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {study.metrics.map((m) => (
                <div key={m.label} className="rounded-xl bg-[#0B0E14] border border-white/10 p-5 space-y-1">
                  <p className="text-xs font-mono text-[#38BDF8]">{m.label}</p>
                  <p className="text-lg font-bold text-white">
                    {m.before} -&gt; {m.after}
                  </p>
                  <p className="text-xs text-white/50">
                    {m.period} · Source: {m.source}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4 mb-12">
          <h2 className="text-2xl font-bold">Key Lessons</h2>
          <ul className="space-y-2.5 text-white/75 text-sm sm:text-base list-disc pl-5">
            {study.lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4 mb-12">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {study.faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2">
                <h3 className="text-base sm:text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-[#0B0E14] border border-[#2563EB]/30 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-12">
          <div>
            <h2 className="text-xl font-bold mb-1">Want Similar Google Maps Optimization?</h2>
            <p className="text-sm text-white/70">
              Starting at ₹9,999/month · Explore{' '}
              <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
                Ghaziabad HQ
              </Link>
              ,{' '}
              <Link href="/our-services" className="text-[#38BDF8] hover:underline">
                Services
              </Link>
              , or our{' '}
              <Link href="/blog/google-business-profile-greater-noida-faridabad" className="text-[#38BDF8] hover:underline">
                Local 3-Pack Guide
              </Link>
              .
            </p>
          </div>
          <a
            href={getWhatsAppUrl(`Hi Vine B Digital, I saw the ${study.clientName} Google Maps case study and want GBP optimization.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#22c35e] text-[#06080F] font-semibold text-sm px-5 py-3 rounded-xl transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Us
          </a>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white/80 mb-4">More Google Maps Case Studies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/case-studies/google-maps-optimization/${o.slug}`}
                className="rounded-xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/40 p-4 transition-colors block"
              >
                <p className="text-xs font-mono text-[#38BDF8] mb-1">
                  {o.city} · {o.optimizedYear}
                </p>
                <p className="text-sm font-semibold text-white mb-1">{o.clientName}</p>
                <span className="inline-flex items-center gap-1 text-xs text-white/60">
                  Read Case Study <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
