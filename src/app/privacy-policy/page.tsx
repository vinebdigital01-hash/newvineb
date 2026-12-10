import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import LegalPageShell from '@/components/LegalPageShell';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy & DPDP Notice',
  description: `Plain-English Privacy Policy, India DPDP Act 2023 & Rules 2025 Consent Notice, and RBI/PCI-DSS payment security for ${SITE_CONFIG.legalName}.`,
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      activePath="/privacy-policy"
      eyebrow="Privacy & Data Protection · India DPDP Act 2023"
      title="Your data belongs to you."
      subtitle="Zero dark patterns, zero spam brokers, and clear consent controls-how Vine B Digital handles inquiry details, analytics, and online payments."
      updatedLabel="December 2026"
      tldr={[
        {
          code: '01 · ZERO RESALE',
          title: 'We never sell client data',
          detail: 'Your name, number, and project brief are used strictly to reply to your inquiry and deliver contracted work.',
        },
        {
          code: '02 · OPT-IN FIRST',
          title: 'Analytics off by default',
          detail: 'Google Analytics stays disabled until you click Accept, and you can withdraw consent anytime in Cookie Settings.',
        },
        {
          code: '03 · PCI-DSS SAFE',
          title: 'Card & UPI PINs never stored',
          detail: 'All INR payments run through encrypted RBI-compliant gateways (Razorpay / Cashfree) with zero card storage.',
        },
      ]}
      toc={[
        { id: 'itemized-notice', num: '01', label: 'What We Collect & Why' },
        { id: 'consent-withdrawal', num: '02', label: 'Explicit Consent & Withdrawal' },
        { id: 'payment-security', num: '03', label: 'Online Payment Security' },
        { id: 'dpdp-rights', num: '04', label: 'Your DPDP Rights & DPBI' },
        { id: 'minors', num: '05', label: 'Business Users Only (18+)' },
        { id: 'breach-sla', num: '06', label: 'Safeguards & 72h Breach SLA' },
        { id: 'grievance', num: '07', label: 'Grievance Desk Contact' },
      ]}
    >
      <section id="itemized-notice" className="pb-10 space-y-4">
        <span className="font-mono text-xs text-[#22D3EE]">01 / DATA &amp; PURPOSE</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Itemized DPDP Notice - What We Collect &amp; Why
        </h2>
        <p className="text-white/75 leading-relaxed">
          Under India&apos;s <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> and{' '}
          <strong>DPDP Rules, 2025</strong>, {SITE_CONFIG.legalName} collects personal data only
          for the specific purposes listed below:
        </p>
        <div className="rounded-xl border border-white/10 overflow-x-auto bg-white/[0.02]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.04] text-white/85 font-mono text-[11px] uppercase">
              <tr>
                <th className="py-3 px-4">Touchpoint</th>
                <th className="py-3 px-4">Personal Data</th>
                <th className="py-3 px-4">Exact Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-white/75">
              <tr>
                <td className="py-3 px-4 font-medium text-white">Inquiry &amp; Audit Forms</td>
                <td className="py-3 px-4">Name, Phone/WhatsApp, Email, City, Brief</td>
                <td className="py-3 px-4">Respond to inquiries &amp; prepare project quotes</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">Cal.id Strategy Calls</td>
                <td className="py-3 px-4">Name, Email, Preferred Time Slot</td>
                <td className="py-3 px-4">Schedule consultation &amp; send calendar invite</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">INR Payments</td>
                <td className="py-3 px-4">Billing Name, Contact &amp; Gateway Transaction Ref</td>
                <td className="py-3 px-4">Settle invoices &amp; issue payment receipts</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-white">Optional Analytics</td>
                <td className="py-3 px-4">Anonymized page views &amp; load speed (GA4)</td>
                <td className="py-3 px-4">Measure site performance (only if opted in)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="consent-withdrawal" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">02 / CONSENT CONTROLS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Explicit Consent &amp; Easy Withdrawal
        </h2>
        <p>
          Every lead form on {SITE_CONFIG.domain} requires your affirmative opt-in before submission.
          Optional analytics remains turned off by default until you click <strong>Accept</strong>.
          You can withdraw consent anytime via <strong>Cookie Settings</strong> in the footer or by
          emailing{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
            {SITE_CONFIG.email}
          </a>{' '}
          (subject to statutory invoice retention required by Indian tax law).
        </p>
      </section>

      <section id="payment-security" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">03 / PAYMENT INFRASTRUCTURE</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Online Payment Security (PCI-DSS Compliant Gateways)
        </h2>
        <p>
          All online INR payments via UPI, Credit/Debit Cards, or NetBanking are processed over
          256-bit SSL encrypted connections through RBI-authorized, PCI-DSS compliant Indian payment
          aggregators (such as Razorpay or Cashfree).{' '}
          <strong className="text-white">
            {SITE_CONFIG.legalName} never collects, views, or stores card numbers, CVV, OTPs, or
            UPI PINs on our servers.
          </strong>
        </p>
      </section>

      <section id="dpdp-rights" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">04 / DATA PRINCIPAL RIGHTS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Your Rights Under the DPDP Act &amp; DPBI Escalation
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-white">Right to Access:</strong> Request a summary of personal
            data held about you and the service processors used (Google Firebase, Resend, Cal.id,
            Cloudflare Turnstile).
          </li>
          <li>
            <strong className="text-white">Right to Correction &amp; Erasure:</strong> Request
            correction of inaccurate details or deletion of inquiry records no longer required.
          </li>
          <li>
            <strong className="text-white">Grievance Redressal &amp; DPBI:</strong> Write to our
            Grievance Desk below first; if unresolved, you may escalate to the{' '}
            <strong className="text-white">Data Protection Board of India (DPBI)</strong>.
          </li>
        </ul>
      </section>

      <section id="minors" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">05 / AGE POLICY</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Business Services Only (18+ Years)
        </h2>
        <p>
          Our website and agency services are intended strictly for businesses and individuals aged{' '}
          <strong className="text-white">18 years or older</strong>. We do not knowingly collect,
          track, or target personal data of children under 18.
        </p>
      </section>

      <section id="breach-sla" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">06 / SECURITY SAFEGUARDS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Security Measures &amp; 72-Hour Breach Notification
        </h2>
        <p>
          We enforce HTTPS encryption, server-side bot verification (Cloudflare Turnstile), and
          restricted access controls across our inquiry infrastructure. In the unlikely event of a
          personal data breach, affected users will be notified promptly and reported to the Data
          Protection Board of India within statutory timelines (within 72 hours of awareness where
          applicable).
        </p>
      </section>

      <section id="grievance" className="pt-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">07 / GRIEVANCE DESK</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Grievance Desk Contact</h2>
        <p>
          <strong className="text-white">{SITE_CONFIG.legalName} Compliance Desk</strong> ·{' '}
          {SITE_CONFIG.udyamNumber} · Email:{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
            {SITE_CONFIG.email}
          </a>{' '}
          · Phone/WhatsApp: {SITE_CONFIG.phoneDisplay}. Registered office: {SITE_CONFIG.address.full}.
          Grievances are acknowledged within 48 hours and resolved within 15 working days.
        </p>
        <p className="text-xs text-white/50 pt-2">
          See also:{' '}
          <Link href="/terms-and-conditions" className="text-[#22D3EE] hover:underline">
            Terms of Service
          </Link>{' '}
          ·{' '}
          <Link href="/refund-and-cancellation" className="text-[#22D3EE] hover:underline">
            Refund &amp; Cancellation
          </Link>
        </p>
      </section>
    </LegalPageShell>
  );
}
