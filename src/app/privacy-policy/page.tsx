import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy',
  description: `Privacy Policy, PCI-DSS Payment Security, and Grievance Officer disclosure for ${SITE_CONFIG.legalName} (${SITE_CONFIG.domain}).`,
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-3">Legal</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">Privacy Policy</h1>
          <p className="text-sm text-white/55">
            Last updated: December 2026 · {SITE_CONFIG.legalName} ({SITE_CONFIG.entityType} ·{' '}
            {SITE_CONFIG.udyamNumber})
          </p>
        </div>

        <section className="space-y-3 text-white/75 leading-relaxed pt-6 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">1. Information We Collect</h2>
          <p>
            When you browse {SITE_CONFIG.domain}, submit an inquiry brief, book a consultation on
            Cal.id, or pay for services, we may collect your full name, business name, phone /
            WhatsApp number, email address, city, billing contact information, and project goals
            solely to respond to inquiries, execute contracted agency services, and issue invoices.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            2. Online Payment Security (PCI-DSS Compliant Gateways)
          </h2>
          <p>
            All online INR payments via UPI, Credit/Debit Cards, or NetBanking are processed over
            256-bit SSL encrypted connections through RBI-authorized, PCI-DSS compliant Indian
            payment aggregators (such as Razorpay or Cashfree).{' '}
            <strong>
              {SITE_CONFIG.legalName} never collects, views, or stores your card numbers, CVV, OTPs,
              or UPI PINs on our servers.
            </strong>{' '}
            Only transaction reference IDs and payment confirmation status are retained for
            accounting and invoicing.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            3. Data Storage, Analytics &amp; Security Infrastructure
          </h2>
          <p>
            Project inquiry records are stored using Google Firebase Cloud Firestore, transactional
            notifications are dispatched via Resend, and spam protection is handled by Cloudflare
            Turnstile. Website performance metrics are collected via Google Analytics 4 to improve
            site speed and user experience. We never sell, rent, or trade client personal data to
            third parties.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">
            4. Compliance with Indian Law (IT Act &amp; DPDP Act)
          </h2>
          <p>
            In accordance with the Information Technology Act, 2000, the Digital Personal Data
            Protection (DPDP) Act, and applicable RBI payment rules, you have the right to review,
            correct, or request deletion of your personal inquiry information held with us.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">5. Grievance Officer Contact</h2>
          <div className="rounded-2xl bg-[#0D111C] border border-white/10 p-5 space-y-1.5 text-sm">
            <p>
              <strong className="text-white">Grievance Officer / Proprietor:</strong>{' '}
              {SITE_CONFIG.founderName}
            </p>
            <p>
              <strong className="text-white">Legal Entity:</strong> {SITE_CONFIG.legalName} (
              {SITE_CONFIG.udyamNumber})
            </p>
            <p>
              <strong className="text-white">Email:</strong>{' '}
              <a href={`mailto:${SITE_CONFIG.grievanceEmail}`} className="text-[#22D3EE] underline">
                {SITE_CONFIG.grievanceEmail}
              </a>{' '}
              (Support: {SITE_CONFIG.email})
            </p>
            <p>
              <strong className="text-white">Direct Phone:</strong> {SITE_CONFIG.callOnlyPhoneDisplay}{' '}
              (Call Only) · Support/WhatsApp: {SITE_CONFIG.phoneDisplay}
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
