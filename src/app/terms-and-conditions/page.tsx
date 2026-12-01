import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Terms & Conditions',
  description: `Terms and Conditions of Service for ${SITE_CONFIG.legalName} (${SITE_CONFIG.udyamNumber}), Ghaziabad, India.`,
  path: '/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-3">Legal</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-white/55">
            Last updated: December 2026 · {SITE_CONFIG.legalName} ({SITE_CONFIG.entityType} ·{' '}
            {SITE_CONFIG.udyamNumber})
          </p>
        </div>

        <section className="space-y-3 text-white/75 leading-relaxed pt-6 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">1. Contracting Entity &amp; Scope</h2>
          <p>
            By accessing {SITE_CONFIG.domain} or engaging {SITE_CONFIG.legalName} (Sole
            Proprietorship of {SITE_CONFIG.founderName}, MSME Registered: {SITE_CONFIG.udyamNumber}
            ), you agree to these Terms &amp; Conditions. All Website Development, E-Commerce &amp;
            Shopify Storefront, SEO, Google Business Profile, Performance Marketing, Marketplace
            Management, and Lead Automation services are delivered per written proposals, package
            specifications on{' '}
            <Link href="/our-services" className="text-[#22D3EE] underline">
              /our-services
            </Link>
            , or signed statements of work.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            2. Pricing, Billing &amp; Non-GST MSME Invoicing
          </h2>
          <p>
            Published service pricing is stated in Indian Rupees (INR). One-time website and
            e-commerce builds are typically billed at 50% advance prior to kickoff and 50% upon
            completion prior to final live deployment; starter packages and monthly retainers are
            billed upfront per agreed billing cycle. {SITE_CONFIG.legalName} operates as an MSME
            sole proprietorship (currently Non-GST) and provides formal payment receipts and invoices
            for every transaction.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            3. Advertising Budgets &amp; Third-Party Tools
          </h2>
          <p>
            For Meta Ads, Google Ads, Amazon Ads, and Flipkart Ads campaigns, media spend budgets are
            funded directly by the client through their own advertising accounts. Fees paid to{' '}
            {SITE_CONFIG.legalName} cover campaign setup, strategy, creative direction, and ongoing
            optimization management only. Domains, cloud hosting, paid Shopify apps, and software
            subscriptions are owned and paid directly by the client unless explicitly bundled.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            4. Ethical Performance Disclaimer
          </h2>
          <p>
            We apply proven engineering, SEO, and performance acquisition frameworks; however,
            search engine algorithms, ad auction costs, and buyer conversion depend on third-party
            platforms and market conditions outside our sole control. {SITE_CONFIG.legalName} makes
            no unlawful guarantee of fixed search ranking positions or predetermined financial returns.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            5. Intellectual Property &amp; Client Ownership
          </h2>
          <p>
            Upon full and final settlement of project invoices, the client receives 100% ownership
            of custom website source code, site content, advertising assets, and digital accounts
            created exclusively for their engagement. Pre-existing agency utilities or open-source
            libraries remain governed by their respective licenses.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            6. Cancellations, Refunds &amp; Digital Delivery
          </h2>
          <p>
            All cancellations, milestone settlements, and 5–7 working day refund timelines are
            governed by our{' '}
            <Link href="/refund-and-cancellation" className="text-[#22D3EE] underline">
              Refund &amp; Cancellation Policy
            </Link>
            . Service onboarding and digital delivery timelines are governed by our{' '}
            <Link href="/service-delivery-policy" className="text-[#22D3EE] underline">
              Service Delivery Policy
            </Link>
            . Clients agree to contact our billing support desk prior to raising bank chargebacks so
            any discrepancy can be resolved promptly.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">7. Governing Law &amp; Contact</h2>
          <p>
            These Terms are governed by the laws of India, with exclusive jurisdiction vested in
            the competent courts of Ghaziabad, Uttar Pradesh. For legal or billing queries, write to{' '}
            <a href={`mailto:${SITE_CONFIG.grievanceEmail}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.grievanceEmail}
            </a>{' '}
            or{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.email}
            </a>
            , call {SITE_CONFIG.callOnlyPhoneDisplay} (Call Only), or {SITE_CONFIG.phoneDisplay}.
            Address: {SITE_CONFIG.address.full}.
          </p>
        </section>
      </div>
    </div>
  );
}
