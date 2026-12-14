import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import LegalPageShell from '@/components/LegalPageShell';

export const metadata: Metadata = generateSEO({
  title: 'Service Delivery & Shipping Policy',
  description: `100% digital service fulfillment, 24-48 hour onboarding, and delivery turnaround SLAs for ${SITE_CONFIG.legalName}.`,
  path: '/service-delivery-policy',
});

export default function ServiceDeliveryPolicyPage() {
  return (
    <LegalPageShell
      activePath="/service-delivery-policy"
      eyebrow="Digital Fulfillment & Shipping Policy"
      title="Fast digital delivery. Zero shipping."
      subtitle="Every website, storefront, SEO audit, and campaign asset is delivered digitally with clear kickoff and turnaround timelines."
      updatedLabel="December 2026"
      tldr={[
        {
          code: '01 · 100% DIGITAL',
          title: 'Zero physical shipping',
          detail: 'All deliverables are digital (staging URLs, code, credentials & reports)-zero courier fees or delays.',
        },
        {
          code: '02 · 24–48H KICKOFF',
          title: 'Rapid onboarding SLA',
          detail: 'Payment confirmation triggers instant receipt plus onboarding kickoff within 24–48 business hours.',
        },
        {
          code: '03 · FIXED WINDOWS',
          title: 'Predictable launch dates',
          detail: 'Business sites ship in 7–14 days, Shopify stores in 2–4 weeks, and ad campaigns go live in 3–5 days.',
        },
      ]}
      toc={[
        { id: 'digital-fulfillment', num: '01', label: '100% Digital Fulfillment' },
        { id: 'initiation', num: '02', label: 'Order Confirmation & Kickoff' },
        { id: 'timelines', num: '03', label: 'Standard Delivery Timelines' },
        { id: 'delivery-mode', num: '04', label: 'Mode of Digital Delivery' },
        { id: 'delivery-support', num: '05', label: 'Delivery Support Contact' },
      ]}
    >
      <section id="digital-fulfillment" className="pb-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">01 / FULFILLMENT MODE</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          100% Digital Service Fulfillment (No Physical Shipping)
        </h2>
        <p>
          {SITE_CONFIG.legalName} renders digital agency services including Custom Website
          Development, E-Commerce &amp; Shopify Store Setup, Search Engine Optimization (SEO),
          Google Business Profile Optimization, Performance Marketing, Amazon/Flipkart Account
          Management, and Lead Automation. Because all services and deliverables are digital,{' '}
          <strong className="text-white">no physical products are shipped or couriered</strong>, and
          zero physical shipping charges apply.
        </p>
      </section>

      <section id="initiation" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">02 / ONBOARDING</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Order Confirmation &amp; Service Initiation
        </h2>
        <p>
          Upon confirmation of your advance or package payment, an automated payment receipt is sent
          to your registered email immediately, and onboarding begins within{' '}
          <strong className="text-white">24 to 48 business hours</strong> (Monday–Saturday, 10:00 AM
          – 7:30 PM IST).
        </p>
      </section>

      <section id="timelines" className="py-10 space-y-4 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">03 / TURNAROUND SLAS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Standard Delivery Turnaround Timelines
        </h2>
        <div className="rounded-xl border border-white/10 overflow-hidden bg-white/[0.02]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.04] text-white/85 font-mono text-[11px] uppercase">
              <tr>
                <th className="py-3 px-4">Service Category</th>
                <th className="py-3 px-4">Standard Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-white/75">
              <tr>
                <td className="py-3 px-4 font-medium text-white">Landing Pages &amp; Sales Funnels</td>
                <td className="py-3 px-4">7 – 10 business days</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">Business Website Development</td>
                <td className="py-3 px-4">7 – 14 business days</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">Shopify &amp; E-Commerce Storefronts</td>
                <td className="py-3 px-4">2 – 4 weeks</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">Performance Ads Campaign Launch</td>
                <td className="py-3 px-4">3 – 5 business days</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">SEO, GMB &amp; Marketplace Retainers</td>
                <td className="py-3 px-4">Setup in 2–7 days · Monthly reporting</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-white/50">
          Timelines assume timely provision of client brand assets, domain/hosting access, and
          feedback sign-offs.
        </p>
      </section>

      <section id="delivery-mode" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">04 / HANDOVER</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Mode of Digital Delivery</h2>
        <p>
          Completed deliverables-live website deployment on client domain, staging preview links,
          source repositories, dashboard logins, audit PDFs, creative files, and monthly analytics
          reports-are delivered electronically to the client&apos;s registered email and WhatsApp /
          project workspace.
        </p>
      </section>

      <section id="delivery-support" className="pt-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">05 / SUPPORT</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Delivery Support Contact</h2>
        <p>
          If you have not received an onboarding update or invoice within 48 hours of payment, reach
          us at{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
            {SITE_CONFIG.email}
          </a>{' '}
          or {SITE_CONFIG.phoneDisplay}. Registered office: {SITE_CONFIG.address.full}.
        </p>
        <p className="text-xs text-white/50 pt-2">
          See also:{' '}
          <Link href="/refund-and-cancellation" className="text-[#22D3EE] hover:underline">
            Refund &amp; Cancellation Policy
          </Link>{' '}
          ·{' '}
          <Link href="/privacy-policy" className="text-[#22D3EE] hover:underline">
            Privacy Policy
          </Link>
        </p>
      </section>
    </LegalPageShell>
  );
}
