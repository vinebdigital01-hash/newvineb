import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Book a 45-Min Strategy Call | Vine B Digital',
  description:
    'Reserve a dedicated 45-minute live audit, demo walkthrough, and itemized INR architecture call directly with Vine B Digital via Cal.id.',
  path: '/contact-us/call',
});

const CALL_FAQS = [
  {
    question: 'What happens on the 45-minute strategy call?',
    answer:
      'We audit your current website speed, Google Business Profile, or ad funnel live, walk through relevant interactive demos from our 15-build portfolio, and outline a clear technical roadmap.',
  },
  {
    question: 'What should I prepare before the call?',
    answer:
      'Share your existing website URL (if any), Google Maps listing link, target Delhi NCR or pan-India cities, and your primary goal (leads, D2C orders, or custom CRM/system build).',
  },
  {
    question: 'Do we get written INR pricing after the call?',
    answer:
      'Yes. Within 24 hours of the call, you receive an itemized INR scope, fixed delivery timeline, and 100% client asset ownership terms with zero lock-in.',
  },
];

export default function StrategyCallPage() {
  const pageUrl = `${SITE_CONFIG.domain}/contact-us/call`;
  const callGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Book a 45-Min Strategy Call | Vine B Digital',
        description:
          'Reserve a dedicated 45-minute live audit, demo walkthrough, and itemized INR architecture call directly with Vine B Digital via Cal.id.',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        mainEntity: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.phoneE164,
          email: SITE_CONFIG.email,
          contactType: 'customer support',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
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
            name: 'Contact',
            item: `${SITE_CONFIG.domain}/contact-us`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: '45-Min Strategy Call',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CALL_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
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
          __html: JSON.stringify(callGraph).replace(/</g, '\\u003c'),
        }}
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
          <Link href="/contact-us" className="hover:text-white transition-colors">
            Contact Us
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">45-Min Strategy Call</span>
        </nav>

        <header className="max-w-3xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Direct Discovery Scheduling · Cal.id
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
            Book your 45-minute strategy &amp; demo call.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed mb-6">
            Walk through relevant live builds, audit your current site speed or search visibility,
            and leave with a clear INR scope and launch schedule.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8]/60 text-white px-4 py-2.5 rounded-xl transition-colors"
            >
              Inspect 15 Live Demos <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8]/60 text-white px-4 py-2.5 rounded-xl transition-colors"
            >
              View Transparent INR Pricing <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
            <Link
              href="/tools/flipkart-settlement-calculator"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8]/60 text-white px-4 py-2.5 rounded-xl transition-colors"
            >
              Flipkart Settlement Calculator <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start mb-16">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialMode="calendar" />
          </div>
        </div>

        <section className="border-t border-white/12 pt-14 space-y-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Pre-Call Expectations
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CALL_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
