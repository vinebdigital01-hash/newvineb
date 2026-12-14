import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import LegalPageShell from '@/components/LegalPageShell';

export const metadata: Metadata = generateSEO({
  title: 'Refund & Cancellation Policy',
  description: `Fair, clear refund, cancellation, and 5-7 working day processing policy for ${SITE_CONFIG.legalName} (${SITE_CONFIG.udyamNumber}).`,
  path: '/refund-and-cancellation',
});

export default function RefundAndCancellationPage() {
  return (
    <LegalPageShell
      activePath="/refund-and-cancellation"
      eyebrow="Billing & Buyer Protection"
      title="Fair cancellations. Fast refunds."
      subtitle="Clear pre-kickoff cancellation rights, honest milestone rules, and a strict 5–7 working day refund credit timeline."
      updatedLabel="December 2026"
      tldr={[
        {
          code: '01 · 48H WINDOW',
          title: 'Pre-kickoff cancellations',
          detail: 'Cancel within 48 hours of payment (before work kicks off) for a full refund minus any gateway charge.',
        },
        {
          code: '02 · 5–7 DAYS',
          title: 'Direct to original method',
          detail: 'Approved refunds return straight to your original UPI, Card, or NetBanking source in 5–7 working days.',
        },
        {
          code: '03 · FLEX RETAINERS',
          title: '7-day retainer notice',
          detail: 'Cancel monthly SEO, GMB, or Ads retainers anytime with 7 days written notice before the next cycle.',
        },
      ]}
      toc={[
        { id: 'overview', num: '01', label: 'Overview' },
        { id: 'pre-kickoff', num: '02', label: 'Pre-Kickoff Cancellations' },
        { id: 'milestones', num: '03', label: 'Milestone-Based Projects' },
        { id: 'retainers', num: '04', label: 'Monthly Retainers' },
        { id: 'timeline', num: '05', label: '5–7 Working Day Refund SLA' },
        { id: 'support', num: '06', label: 'Refund Support Desk' },
      ]}
    >
      <section id="overview" className="pb-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">01 / OVERVIEW</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Overview</h2>
        <p>
          At {SITE_CONFIG.legalName} ({SITE_CONFIG.udyamNumber}), all website development,
          e-commerce, SEO, Google Business Profile, and performance marketing engagements are
          governed by pre-approved scopes or monthly retainers billed in INR. This policy explains
          exactly how cancellations and refunds work across both project and retainer engagements.
        </p>
      </section>

      <section id="pre-kickoff" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">02 / PRE-KICKOFF</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Pre-Kickoff Cancellation (Full Eligibility)
        </h2>
        <p>
          If a client cancels an order in writing via email to{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
            {SITE_CONFIG.email}
          </a>{' '}
          within <strong className="text-white">48 hours of payment</strong> and{' '}
          <strong className="text-white">prior to onboarding / kickoff initiation</strong>, a full
          refund of the paid fee (less any non-recoverable payment gateway transaction processing fee,
          if charged by the payment network) will be approved.
        </p>
      </section>

      <section id="milestones" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">03 / DEVELOPMENT MILESTONES</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Milestone-Based Projects (Websites &amp; E-Commerce)
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Completed and approved milestone phases are non-refundable once delivered.</li>
          <li>
            If a project is discontinued mid-stage, only the unutilized balance above completed
            deliverable hours (or undelivered subsequent milestones) is eligible for partial refund
            based on written scope review.
          </li>
          <li>
            Third-party out-of-pocket costs paid on the client&apos;s behalf (domain names, web
            hosting plans, premium themes/plugins, SSL/API subscriptions) are non-refundable once
            registered or purchased.
          </li>
        </ul>
      </section>

      <section id="retainers" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">04 / RETAINERS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Monthly Retainers (SEO, GMB, Paid Ads &amp; Marketplaces)
        </h2>
        <p>
          Monthly marketing and SEO retainers may be cancelled anytime by sending written notice at
          least <strong className="text-white">7 calendar days prior</strong> to the next billing
          date so no recurring invoice or charge is generated. Fees for the active service month
          already in progress are non-refundable once monthly strategy execution or campaign
          optimizations have begun.
        </p>
        <p>
          Paid media budgets spent directly on Google Ads, Meta Ads, Amazon Ads, or Flipkart Ads are
          settled directly with those platforms and cannot be refunded by {SITE_CONFIG.legalName}.
        </p>
      </section>

      <section id="timeline" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">05 / PROCESSING SLA</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Refund Processing Timeline
        </h2>
        <p>
          Once a refund request is reviewed and approved by {SITE_CONFIG.legalName}, the refund
          amount will be credited back to the{' '}
          <strong className="text-white">original mode of payment</strong> (UPI, Credit/Debit Card,
          NetBanking, or Bank Account) within{' '}
          <strong className="text-white">5 to 7 working days</strong> (excluding bank/public
          holidays).
        </p>
      </section>

      <section id="support" className="pt-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">06 / SUPPORT DESK</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Cancellation &amp; Refund Support Desk
        </h2>
        <p>
          <strong className="text-white">{SITE_CONFIG.legalName} Support Team</strong> ·{' '}
          {SITE_CONFIG.udyamNumber} · Email:{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
            {SITE_CONFIG.email}
          </a>{' '}
          · Phone/WhatsApp: {SITE_CONFIG.phoneDisplay}. Registered office:{' '}
          {SITE_CONFIG.address.full}.
        </p>
        <p className="text-xs text-white/50 pt-2">
          See also:{' '}
          <Link href="/service-delivery-policy" className="text-[#22D3EE] hover:underline">
            Digital Delivery Policy
          </Link>{' '}
          ·{' '}
          <Link href="/terms-and-conditions" className="text-[#22D3EE] hover:underline">
            Terms &amp; Conditions
          </Link>
        </p>
      </section>
    </LegalPageShell>
  );
}
