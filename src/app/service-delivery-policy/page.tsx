import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Service Delivery & Shipping Policy',
  description: `Digital service onboarding, turnaround timelines, and delivery confirmation policy for ${SITE_CONFIG.legalName} (${SITE_CONFIG.udyamNumber}).`,
  path: '/service-delivery-policy',
});

export default function ServiceDeliveryPolicyPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Legal &amp; Fulfillment Policy
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Service Delivery &amp; Shipping Policy
          </h1>
          <p className="text-sm text-white/55">
            Last updated: December 2026 · {SITE_CONFIG.legalName} ({SITE_CONFIG.entityType} ·{' '}
            {SITE_CONFIG.udyamNumber})
          </p>
        </div>

        <section className="space-y-3 text-white/75 leading-relaxed pt-6 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">
            1. 100% Digital Service Fulfillment (No Physical Shipping)
          </h2>
          <p>
            {SITE_CONFIG.legalName} renders digital agency services including Custom Website
            Development, E-Commerce &amp; Shopify Store Setup, Search Engine Optimization (SEO),
            Google Business Profile Optimization, Performance Marketing, Amazon/Flipkart Account
            Management, and Lead Automation. Because all services and deliverables are digital,{' '}
            <strong>no physical products are shipped or couriered</strong>, and zero physical shipping charges apply.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            2. Order Confirmation &amp; Service Initiation
          </h2>
          <p>
            Upon successful confirmation of your advance or package payment, an automated payment
            receipt and confirmation is sent to your registered email address immediately, and
            onboarding begins within <strong>24 to 48 business hours</strong> (Monday–Saturday,
            10:00 AM – 7:30 PM IST).
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            3. Standard Delivery Turnaround Timelines
          </h2>
          <div className="rounded-2xl bg-[#0D111C] border border-white/10 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-white/80 font-mono text-xs uppercase">
                <tr>
                  <th className="py-3 px-4">Service Category</th>
                  <th className="py-3 px-4">Standard Timeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/75">
                <tr>
                  <td className="py-3 px-4">Landing Pages &amp; Sales Funnels</td>
                  <td className="py-3 px-4">7 – 10 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Business Website Development</td>
                  <td className="py-3 px-4">7 – 14 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Shopify &amp; E-Commerce Storefronts</td>
                  <td className="py-3 px-4">2 – 4 weeks</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Performance Ads &amp; Campaign Launch</td>
                  <td className="py-3 px-4">3 – 5 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">SEO, GMB &amp; Marketplace Monthly Retainers</td>
                  <td className="py-3 px-4">Setup in 2–7 days · Monthly reporting</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-white/50">
            Timelines assume timely provision of client brand assets, domain/hosting access, and feedback sign-offs.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">4. Mode of Digital Delivery</h2>
          <p>
            Completed digital deliverables—including live website deployment on client domain,
            staging preview links, source code repositories, dashboard logins, audit PDFs, creative
            files, and monthly analytics summaries—are delivered electronically to the client&apos;s registered email address and WhatsApp / project workspace.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">5. Delivery Support Contact</h2>
          <p>
            If you have not received an onboarding kickoff update or invoice within 48 hours of payment, contact us directly at{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            or{' '}
            <a href={`mailto:${SITE_CONFIG.grievanceEmail}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.grievanceEmail}
            </a>
            , call {SITE_CONFIG.callOnlyPhoneDisplay} (Call Only), or reach support on{' '}
            {SITE_CONFIG.phoneDisplay}. Registered office: {SITE_CONFIG.address.full}.
          </p>
          <p className="text-xs text-white/50 pt-2">
            Related policies:{' '}
            <Link href="/refund-and-cancellation" className="text-[#22D3EE] hover:underline">
              Refund &amp; Cancellation Policy
            </Link>{' '}
            ·{' '}
            <Link href="/privacy-policy" className="text-[#22D3EE] hover:underline">
              Privacy Policy
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
