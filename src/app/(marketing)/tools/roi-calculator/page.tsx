import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import RoiCalculatorClient from '@/components/RoiCalculatorClient';

export const metadata: Metadata = generateSEO({
  title: 'CRM, Website & Shopify COD ROI Calculator',
  description:
    'Free calculator to estimate lead leakage, CRM and website payback months, and Shopify COD return (RTO) savings. Estimates only, not guarantees.',
  path: '/tools/roi-calculator',
});

const ROI_FAQS = [
  {
    question: 'How accurate is this ROI calculator?',
    answer:
      'It is as accurate as the numbers you enter. The model is deliberately simple and ignores factors such as seasonality, ad spend changes and team capacity. Treat the result as a rough range, and use the conservative case for planning.',
  },
  {
    question: 'Where do the preset numbers come from?',
    answer:
      'They are illustrative assumptions chosen to show how the maths works, not industry benchmarks or client results. Replace every value with your own before relying on the output.',
  },
  {
    question: 'What does "lead leak" mean?',
    answer:
      'A leaked lead is an enquiry that never gets a timely reply, for example a missed call, an unanswered WhatsApp message or a follow-up nobody remembered. A CRM reduces this by keeping every enquiry in one place and reminding your team to follow up.',
  },
  {
    question: 'What is RTO and why does it hurt COD sellers?',
    answer:
      'RTO means Return to Origin: the courier could not deliver, or the customer refused the parcel. You still pay shipping both ways plus packaging and handling. This calculator counts those costs per returned order, not the order value.',
  },
  {
    question: "Does the calculator include Vine B Digital's pricing?",
    answer:
      'The investment field is pre-filled with our starting prices (CRM from ₹25,000, website from ₹14,999). Your actual quote depends on scope, and you get it in writing before work starts. You can overwrite the field with any quote you have.',
  },
] as const;

export default function RoiCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}/tools/roi-calculator`;
  const roiGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        name: 'CRM, Website & Shopify COD ROI Calculator',
        url: pageUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        provider: { '@id': `${SITE_CONFIG.domain}/#organization` },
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
            name: 'ROI Calculator',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: ROI_FAQS.map((faq) => ({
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
          __html: JSON.stringify(roiGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/locations/ghaziabad" className="hover:text-white transition-colors">
            Ghaziabad Agency
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">ROI Calculator</span>
        </nav>

        <header className="space-y-5">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
            ROI Calculator: Lead Leakage, CRM &amp; Website Payback, Shopify COD Returns
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base text-white/85 leading-relaxed">
            This free calculator estimates how much profit a business loses when leads go
            unanswered, how many months a custom CRM or website takes to pay for itself, and how
            much a Shopify store saves by cutting COD returns (RTO). Enter your own numbers or start
            from a preset. Results are estimates, not guarantees.
          </div>
        </header>

        <RoiCalculatorClient />

        <section className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">How the Math Works</h2>
          <ul className="space-y-2.5 text-sm text-white/75 leading-relaxed list-disc pl-5">
            <li>
              <strong>Lead-leak recovery (CRM):</strong>{' '}
              <code>
                Leaked leads × Recovery rate × Conversion rate × 0.5 × Gross profit per customer
              </code>{' '}
              (0.5 factor applied because recovered leads are colder than fresh ones).
            </li>
            <li>
              <strong>Website lead lift:</strong>{' '}
              <code>
                Monthly visitors × (New enquiry rate − Current rate) × Conversion rate × Gross
                profit
              </code>
              .
            </li>
            <li>
              <strong>Shopify COD RTO savings:</strong>{' '}
              <code>COD orders × (Current RTO − Target RTO) × Cost per RTO</code>.
            </li>
            <li>
              <strong>Conservative case:</strong> Cuts base monthly gain by 50% before dividing into
              your one-time investment.
            </li>
          </ul>
          <p className="text-xs text-white/55 pt-2">
            <strong>Honest disclaimer:</strong> This calculator gives estimates based on the numbers
            you enter and the assumptions shown above. Preset values are illustrative examples, not
            industry benchmarks, and not results achieved by any client. Vine B Digital does not
            guarantee any outcome. Use the conservative case when making a decision.
          </p>
          <p className="text-xs text-white/75 pt-2">
            Selling on Flipkart? Try our free{' '}
            <Link
              href="/tools/flipkart-settlement-calculator"
              className="text-[#38BDF8] underline underline-offset-4 hover:text-white transition-colors"
            >
              Flipkart Net Settlement Calculator
            </Link>{' '}
            to see exact bank payout, Marketplace Fee, Customer Logistics Fee, GST ITC, TCS/TDS, and return losses.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Frequently Asked Questions</h2>
          {ROI_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
            >
              <h3 className="text-base sm:text-lg font-semibold text-white">{faq.question}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
