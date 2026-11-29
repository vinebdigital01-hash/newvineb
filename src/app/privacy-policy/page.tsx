import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${SITE_CONFIG.brandName} (${SITE_CONFIG.domain}). How we handle inquiry data, Firebase analytics, and Cal.id scheduling securely.`,
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#04060D] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AFD0D]">Legal</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-white/50">Last updated: November 2026 · {SITE_CONFIG.brandName}</p>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">1. Information We Collect</h2>
          <p>
            When you submit a project brief, audit inquiry, or book a strategy call through our website ({SITE_CONFIG.domain}) or Cal.id scheduler, we collect your name, phone/WhatsApp number, email address, city, and project notes solely to respond to your inquiry and prepare your requested consultation.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">2. How We Store &amp; Process Data</h2>
          <p>
            Inquiry submissions are stored securely in Google Firebase Cloud Firestore. Website performance analytics and click-path telemetry are processed via Google Analytics 4 / Firebase Analytics to help us improve site speed and user experience. We never sell or rent your contact details to third-party lead brokers.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">3. Your Rights &amp; Contact</h2>
          <p>
            You may request correction or deletion of your inquiry data at any time by writing to{' '}
            <a href={`mailto:${SITE_CONFIG.backupEmail}`} className="text-[#9AFD0D] underline">
              {SITE_CONFIG.backupEmail}
            </a>{' '}
            or calling {SITE_CONFIG.phoneDisplay}. Address: {SITE_CONFIG.address.full}.
          </p>
        </section>
      </div>
    </div>
  );
}
