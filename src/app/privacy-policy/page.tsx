import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy & DPDP Notice',
  description: `Privacy Policy, DPDP Act 2023 & Rules 2025 Consent Notice, PCI-DSS Payment Security, and Grievance Desk disclosure for ${SITE_CONFIG.legalName} (${SITE_CONFIG.domain}).`,
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Legal &amp; DPDP Act 2023 Compliance
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Privacy Policy &amp; Data Notice
          </h1>
          <p className="text-sm text-white/55">
            Last updated: December 2026 · Data Fiduciary: {SITE_CONFIG.legalName} (
            {SITE_CONFIG.entityType} · {SITE_CONFIG.udyamNumber})
          </p>
        </div>

        <section className="space-y-4 text-white/75 leading-relaxed pt-6 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">
            1. Itemized DPDP Notice — What Data We Collect &amp; Why
          </h2>
          <p>
            In accordance with India&apos;s <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong>{' '}
            and <strong>DPDP Rules, 2025</strong>, {SITE_CONFIG.legalName} collects personal data
            only for specific, clear, and lawful purposes disclosed below before collection:
          </p>
          <div className="rounded-2xl bg-[#0D111C] border border-white/10 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/[0.04] text-white/85 font-mono text-[11px] uppercase">
                <tr>
                  <th className="py-3 px-4">Activity</th>
                  <th className="py-3 px-4">Data Collected</th>
                  <th className="py-3 px-4">Specific Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/75">
                <tr>
                  <td className="py-3 px-4 font-medium text-white">Project &amp; Audit Forms</td>
                  <td className="py-3 px-4">Name, Phone/WhatsApp, Email, City, Project Notes</td>
                  <td className="py-3 px-4">Respond to inquiries &amp; prepare service proposals</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-white">Strategy Call Booking</td>
                  <td className="py-3 px-4">Name, Email, Selected Time Slot (via Cal.id)</td>
                  <td className="py-3 px-4">Schedule &amp; send calendar consultation invites</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-white">Online INR Payments</td>
                  <td className="py-3 px-4">Billing Name, Contact &amp; Gateway Transaction Ref ID</td>
                  <td className="py-3 px-4">Process payments &amp; issue formal invoices</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-white">Optional Site Analytics</td>
                  <td className="py-3 px-4">Anonymized page views &amp; device speed metrics (GA4)</td>
                  <td className="py-3 px-4">Improve site performance (only when opted in)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            2. Explicit Consent &amp; Easy Withdrawal
          </h2>
          <p>
            Every inquiry form on {SITE_CONFIG.domain} requires your affirmative opt-in checkbox
            before submission. Optional analytics (Google Analytics 4) remains disabled by default
            until you click <strong>Accept Analytics</strong> in our consent banner. You may
            withdraw consent anytime by clicking <strong>Cookie Settings</strong> in the footer or
            writing to{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            (subject to statutory billing/invoice record retention under Indian tax laws).
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            3. Online Payment Security (PCI-DSS Compliant Gateways)
          </h2>
          <p>
            All online INR payments via UPI, Credit/Debit Cards, or NetBanking are processed over
            256-bit SSL encrypted connections through RBI-authorized, PCI-DSS compliant Indian
            payment aggregators (such as Razorpay or Cashfree).{' '}
            <strong>
              {SITE_CONFIG.legalName} never collects, views, or stores your card numbers, CVV, OTPs,
              or UPI PINs on our servers.
            </strong>
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            4. Your Rights as a Data Principal (India DPDP Act)
          </h2>
          <p>Under the DPDP Act, 2023, you have the legal right to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/75">
            <li>
              <strong>Right to Access:</strong> Request a summary of personal data held about you and
              the processors/partners used (Google Firebase, Resend, Cal.id, Cloudflare Turnstile).
            </li>
            <li>
              <strong>Right to Correction &amp; Erasure:</strong> Request correction of inaccurate
              details or permanent deletion of inquiry records no longer required.
            </li>
            <li>
              <strong>Right to Grievance Redressal &amp; DPBI Escalation:</strong> Contact our
              Grievance Desk below first; if an issue remains unresolved, you have the right to
              file a complaint with the <strong>Data Protection Board of India (DPBI)</strong>.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            5. Business Services Only (No Children&apos;s Data)
          </h2>
          <p>
            Our website and agency services are intended strictly for businesses and individuals
            aged <strong>18 years or older</strong>. We do not knowingly collect, track, or target
            personal data of minors under 18.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            6. Security Safeguards &amp; 72-Hour Breach Notification
          </h2>
          <p>
            We enforce HTTPS encryption, server-side spam verification (Cloudflare Turnstile), and
            restricted access controls across our inquiry infrastructure. We never sell or rent your
            contact details to third parties. In the unlikely event of a personal data breach, we
            will notify affected users promptly and report to the Data Protection Board of India
            within statutory timelines (within 72 hours of awareness where applicable).
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">7. Grievance Desk Contact</h2>
          <div className="rounded-2xl bg-[#0D111C] border border-white/10 p-5 space-y-1.5 text-sm">
            <p>
              <strong className="text-white">Data Fiduciary &amp; Grievance Desk:</strong>{' '}
              {SITE_CONFIG.legalName} Compliance Desk
            </p>
            <p>
              <strong className="text-white">MSME Registration:</strong> {SITE_CONFIG.udyamNumber}
            </p>
            <p>
              <strong className="text-white">Email:</strong>{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
                {SITE_CONFIG.email}
              </a>
            </p>
            <p>
              <strong className="text-white">Support Phone / WhatsApp:</strong>{' '}
              {SITE_CONFIG.phoneDisplay}
            </p>
            <p>
              <strong className="text-white">Office Address:</strong> {SITE_CONFIG.address.full}
            </p>
            <p className="text-xs text-white/50 pt-1">
              Grievances are acknowledged within 48 hours and resolved within 15 working days.
            </p>
          </div>
          <p className="text-xs text-white/50 pt-2">
            Related:{' '}
            <Link href="/refund-and-cancellation" className="text-[#22D3EE] hover:underline">
              Refund &amp; Cancellation Policy
            </Link>{' '}
            ·{' '}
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
