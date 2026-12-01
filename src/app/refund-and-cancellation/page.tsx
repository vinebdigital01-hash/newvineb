import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Refund & Cancellation Policy',
  description: `Refund, cancellation, milestone settlement, and 5-7 working day processing policy for ${SITE_CONFIG.legalName} (${SITE_CONFIG.udyamNumber}).`,
  path: '/refund-and-cancellation',
});

export default function RefundAndCancellationPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Legal &amp; Billing Policy
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-sm text-white/55">
            Last updated: December 2026 · {SITE_CONFIG.legalName} ({SITE_CONFIG.entityType} ·{' '}
            {SITE_CONFIG.udyamNumber})
          </p>
        </div>

        <section className="space-y-3 text-white/75 leading-relaxed pt-6 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">1. Overview</h2>
          <p>
            At {SITE_CONFIG.legalName} (Proprietor: {SITE_CONFIG.founderName}), all website
            development, e-commerce, SEO, Google Business Profile, and performance marketing
            engagements are governed by transparent pre-approved project scopes or monthly service
            retainers billed in Indian Rupees (INR). This policy outlines how cancellations and
            refunds are handled fairly for both one-time projects and ongoing retainers.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            2. Pre-Kickoff Cancellation (Full Eligibility)
          </h2>
          <p>
            If a client cancels an order in writing via email to{' '}
            <a href={`mailto:${SITE_CONFIG.grievanceEmail}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.grievanceEmail}
            </a>{' '}
            or{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            within <strong>48 hours of payment</strong> and <strong>prior to onboarding / kickoff initiation</strong>, a full refund of the paid fee (less any non-recoverable payment gateway transaction processing fee, if charged by the payment network) will be approved.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            3. Milestone-Based Projects (Website &amp; E-Commerce Development)
          </h2>
          <p>
            Once architecture, design mockups, staging environments, or code development have commenced, project milestones represent dedicated senior engineering hours:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/75">
            <li>
              Completed and approved milestone phases are non-refundable once delivered.
            </li>
            <li>
              If a project is discontinued mid-stage, only the unutilized balance above completed
              deliverable hours (or undelivered subsequent milestones) is eligible for partial refund
              based on written scope review.
            </li>
            <li>
              Third-party out-of-pocket costs paid on the client&apos;s behalf (domain names, web
              hosting plans, premium themes/plugins, SSL/API subscriptions) are strictly
              non-refundable once registered or purchased.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            4. Monthly Retainers (SEO, GMB, Paid Ads &amp; Marketplace Management)
          </h2>
          <p>
            Monthly marketing and SEO retainers may be cancelled anytime by sending written notice at
            least <strong>7 calendar days prior</strong> to the next billing date so no recurring invoice or charge is generated. Fees for the active service month already in progress are non-refundable once monthly strategy execution or campaign optimizations have begun.
          </p>
          <p>
            Note: Paid media budgets spent directly on Google Ads, Meta Ads, Amazon Ads, or Flipkart
            Ads are settled directly with those platforms and cannot be refunded by {SITE_CONFIG.legalName}.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            5. Refund Processing Timeline
          </h2>
          <p>
            Once a refund request is reviewed and approved by {SITE_CONFIG.legalName}, the refund
            amount will be credited back to the <strong>original mode of payment</strong> (UPI,
            Credit/Debit Card, NetBanking, or Bank Account) within{' '}
            <strong>5 to 7 working days</strong> (excluding bank/public holidays).
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">
            6. Cancellation &amp; Refund Support Desk
          </h2>
          <div className="rounded-2xl bg-[#0D111C] border border-white/10 p-5 space-y-1.5 text-sm">
            <p>
              <strong className="text-white">Business Name:</strong> {SITE_CONFIG.legalName} (
              {SITE_CONFIG.entityType})
            </p>
            <p>
              <strong className="text-white">Proprietor / Grievance Contact:</strong>{' '}
              {SITE_CONFIG.founderName}
            </p>
            <p>
              <strong className="text-white">MSME Registration:</strong> {SITE_CONFIG.udyamNumber}
            </p>
            <p>
              <strong className="text-white">Email:</strong>{' '}
              <a href={`mailto:${SITE_CONFIG.grievanceEmail}`} className="text-[#22D3EE] underline">
                {SITE_CONFIG.grievanceEmail}
              </a>{' '}
              / {SITE_CONFIG.email}
            </p>
            <p>
              <strong className="text-white">Phone:</strong> {SITE_CONFIG.callOnlyPhoneDisplay} (Call Only) ·{' '}
              {SITE_CONFIG.phoneDisplay} (Support / WhatsApp)
            </p>
            <p>
              <strong className="text-white">Registered Address:</strong> {SITE_CONFIG.address.full}
            </p>
          </div>
          <p className="text-xs text-white/50 pt-2">
            Related policies:{' '}
            <Link href="/service-delivery-policy" className="text-[#22D3EE] hover:underline">
              Service Delivery Policy
            </Link>{' '}
            ·{' '}
            <Link href="/terms-and-conditions" className="text-[#22D3EE] hover:underline">
              Terms &amp; Conditions
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
