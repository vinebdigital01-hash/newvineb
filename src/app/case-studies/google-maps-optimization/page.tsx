import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { GOOGLE_MAPS_CASE_STUDIES } from '@/lib/case-studies';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = generateSEO({
  title: 'Google Maps Optimization Case Studies NCR',
  description:
    'Verified Google Business Profile and Google Maps optimization case studies by Vine B Digital in Ghaziabad and Delhi NCR, including Fashion4rock, SK Chevron, M/S Bhumika Kitchen Center, and Gauraa Creation.',
  path: '/case-studies/google-maps-optimization',
});

const GBP_CHECKLIST = [
  'Primary & Secondary Category Alignment',
  'Services & Product Catalog Structuring',
  'Official Phone Number Verification & Approval',
  'Name, Address & Phone (NAP) Consistency',
  'Policy-Compliant Business Description',
  'Owner Photos & Visual Media Updates',
  'Q&A Seeding & Weekly Profile Posts',
  'Compliant Non-Gated Review Process',
  'Local Service Areas & Website Entity Sync',
];

const HUB_FAQS = [
  {
    question: 'What is Google Business Profile (Google My Business) optimization?',
    answer:
      'Google Business Profile optimization is the process of configuring your primary and secondary categories, services catalog, approved phone numbers, NAP consistency, photos, Q&A, and review workflows so your business ranks higher in Google Maps Local 3-Pack and AI search recommendations.',
  },
  {
    question: 'How to optimize a Google Business Profile page for Local 3-Pack and AI Search?',
    answer:
      'Set an exact primary category, populate every service and product tab, verify official phone numbers, match your Name, Address, and Phone (NAP) across your website and directories, upload real owner photos, post weekly updates, and collect non-gated WhatsApp reviews.',
  },
  {
    question: 'What is the Google Business Profile optimization service price in India?',
    answer:
      'At Vine B Digital, Google Business Profile (GMB) and Local 3-Pack optimization starts at ₹9,999/month, with initial setup completed in 7 days.',
  },
  {
    question: 'How do I choose a Google Business Profile optimization agency near me?',
    answer:
      'Choose an agency that keeps primary ownership in your Google account, avoids keyword-stuffed business names that risk suspension, tracks real calls and directions in GBP Performance, and aligns your Maps listing with structured website schema.',
  },
  {
    question: 'Why are some before/after metrics omitted on these case studies?',
    answer:
      'Vine B Digital never invents numbers, rankings, or review counts. Metric blocks are displayed only when verifiable before/after GBP Performance data is available, such as M/S Bhumika Kitchen Center (690 interactions, 239 calls, 440 directions) and Gauraa Creation (202 directions, 8 calls).',
  },
  {
    question: 'Can you help if our business phone number is not getting approved on Google Maps?',
    answer:
      'Yes. We regularly resolve pending or rejected phone number edits alongside full profile optimization, as completed for SK Chevron, M/S Bhumika Kitchen Center, and Gauraa Creation.',
  },
] as const;

export default function GoogleMapsCaseStudiesHubPage() {
  const published = GOOGLE_MAPS_CASE_STUDIES.filter((c) => c.clientConsent);

  const hubSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Google Maps Optimization Case Studies, Ghaziabad & Delhi NCR',
    url: `${SITE_CONFIG.domain}/case-studies/google-maps-optimization`,
    description:
      'Google Business Profile and Google Maps optimization case studies delivered by Vine B Digital across Ghaziabad and Delhi NCR.',
    publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: published.map((study, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_CONFIG.domain}/case-studies/google-maps-optimization/${study.slug}`,
        name: `${study.clientName} Google Maps Optimization Case Study`,
      })),
    },
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hubSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Case Studies', url: `${SITE_CONFIG.domain}/case-studies/google-maps-optimization` },
        ]}
      />
      <FAQStructuredData faqs={[...HUB_FAQS]} />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-white/50 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Google Maps Optimization Case Studies</span>
        </nav>

        <header className="max-w-4xl space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Vine B Digital · Ghaziabad &amp; Delhi NCR
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
            Google Maps Optimization Case Studies, Ghaziabad &amp; Delhi NCR
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital (UDYAM-UP-29-0208780, Patel Nagar, Ghaziabad) optimizes Google Business Profiles for local manufacturers, B2B suppliers, and retail brands across Ghaziabad and Delhi NCR. Starting at <strong>₹9,999/month</strong>, our work covers category precision, phone number approvals, NAP consistency, and compliant Local 3-Pack growth.
          </div>
          <p className="text-xs font-mono text-white/50">
            By {SITE_CONFIG.founderName}, Founder, {SITE_CONFIG.brandName} · Last updated 2026-12-07
          </p>
        </header>

        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {published.map((study) => (
              <div
                key={study.slug}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/40 transition-colors p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#38BDF8]">
                    <span>{study.industry}</span>
                    <span className="text-white/60">
                      {study.city} · {study.optimizedYear}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-white">{study.clientName}</h2>
                  <p className="text-sm text-white/70 leading-relaxed">{study.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {study.phoneApproved && (
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                        Phone Numbers Approved
                      </span>
                    )}
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-white/75">
                      Full GBP Optimization
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs font-medium">
                  <Link
                    href={`/case-studies/google-maps-optimization/${study.slug}`}
                    className="inline-flex items-center gap-1 text-white hover:text-[#38BDF8] transition-colors"
                  >
                    Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={study.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                  >
                    Live Google Maps Listing <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16 rounded-2xl bg-[#0B0E14] border border-white/10 p-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            What We Optimize on Every Google Business Profile
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {GBP_CHECKLIST.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="pt-6 border-t border-white/10">
            <h3 className="text-lg font-semibold text-white mb-2">
              Why Google Maps Optimization Now Powers AI Search (GEO)
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              When buyers ask ChatGPT, Perplexity, Claude, or Google AI Mode for local agency or supplier recommendations, AI engines cross-check your verified Google Business Profile categories, phone number consistency, customer reviews, and structured website schema. Clean GBP + LocalBusiness JSON-LD gives both Google Maps and AI answers verifiable facts to cite.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {HUB_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2">
                <h3 className="text-base sm:text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-[#0B0E14] border border-[#2563EB]/30 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Need Google Maps Optimization in Ghaziabad or Delhi NCR?</h2>
            <p className="text-sm text-white/70">
              Start with our ₹9,999/month GBP retainer or explore our{' '}
              <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
                Ghaziabad HQ page
              </Link>
              ,{' '}
              <Link href="/our-services" className="text-[#38BDF8] hover:underline">
                Services &amp; Pricing
              </Link>
              , and{' '}
              <Link href="/blog/google-business-profile-greater-noida-faridabad" className="text-[#38BDF8] hover:underline">
                Local 3-Pack Guide
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I want to optimize my Google Business Profile.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#22c35e] text-[#06080F] font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp {SITE_CONFIG.phoneDisplay}
            </a>
            <Link
              href="/locations/ghaziabad"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/45 text-white font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              Ghaziabad Hub
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
