import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = generateSEO({
  title: 'Terms of Use',
  description: `Terms of Use for ${SITE_CONFIG.brandName} (${SITE_CONFIG.domain}).`,
  path: '/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <div className="bg-[#04060D] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AFD0D]">Legal</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Terms of Use</h1>
        <p className="text-sm text-white/50">Last updated: November 2026 · {SITE_CONFIG.brandName}</p>

        <section className="space-y-3 text-white/75 leading-relaxed pt-4 border-t border-white/10">
          <h2 className="text-xl font-semibold text-white">1. Services &amp; Proposals</h2>
          <p>
            All web development, UI/UX design, Local SEO, Google Business Profile, and performance marketing engagements by {SITE_CONFIG.brandName} ({SITE_CONFIG.udyamNumber}) are governed by written project scopes, milestone schedules, and mutual sign-offs shared prior to kickoff.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">2. Intellectual Property &amp; Accounts</h2>
          <p>
            Upon full milestone settlement, clients retain 100% ownership of custom deliverables, domains, and paid advertising accounts. Third-party software licenses remain governed by their respective providers.
          </p>
        </section>

        <section className="space-y-3 text-white/75 leading-relaxed">
          <h2 className="text-xl font-semibold text-white">3. Jurisdiction &amp; Contact</h2>
          <p>
            All agreements are subject to Ghaziabad / Uttar Pradesh, India jurisdiction. Questions? Reach us at{' '}
            <a href={`mailto:${SITE_CONFIG.backupEmail}`} className="text-[#9AFD0D] underline">
              {SITE_CONFIG.backupEmail}
            </a>{' '}
            or {SITE_CONFIG.phoneDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}
