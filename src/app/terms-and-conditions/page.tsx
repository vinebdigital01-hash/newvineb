import type { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import LegalPageShell from '@/components/LegalPageShell';

export const metadata: Metadata = generateSEO({
  title: 'Terms & Conditions',
  description: `Clear, client-first Terms & Conditions for Website Development, SEO, E-Commerce & Digital Marketing by ${SITE_CONFIG.legalName}.`,
  path: '/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <LegalPageShell
      activePath="/terms-and-conditions"
      eyebrow="Terms of Engagement · Agency Standards"
      title="Clear rules. Client-first ownership."
      subtitle="No hidden lock-ins, no confusing fine print—everything governing scopes, INR billing, ad budgets, and 100% client ownership."
      updatedLabel="December 2026"
      tldr={[
        {
          code: '01 · 100% YOURS',
          title: 'Full IP & asset ownership',
          detail: 'Upon final settlement, your domain, website codebase, and ad accounts stay 100% owned by your business.',
        },
        {
          code: '02 · TRANSPARENT ADS',
          title: 'Ad spend goes straight to platforms',
          detail: 'Meta, Google & Amazon ad budgets are paid directly by you to those platforms—zero hidden markup.',
        },
        {
          code: '03 · CLEAR MILESTONES',
          title: 'Upfront INR scopes & timelines',
          detail: 'Every project starts only after written scope sign-off, milestone schedule, and clear INR invoicing.',
        },
      ]}
      toc={[
        { id: 'scope', num: '01', label: 'Contracting Entity & Scope' },
        { id: 'billing', num: '02', label: 'Pricing & Milestone Billing' },
        { id: 'ad-spend', num: '03', label: 'Ad Budgets & Third-Party Tools' },
        { id: 'disclaimer', num: '04', label: 'Ethical Performance Standard' },
        { id: 'ip-ownership', num: '05', label: 'IP & Source Ownership' },
        { id: 'refunds-delivery', num: '06', label: 'Refunds & Digital Delivery' },
        { id: 'governing-law', num: '07', label: 'Governing Law & Contact' },
      ]}
    >
      <section id="scope" className="pb-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">01 / SCOPE</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Contracting Entity &amp; Scope
        </h2>
        <p>
          By accessing {SITE_CONFIG.domain} or engaging {SITE_CONFIG.legalName} (MSME Registered:{' '}
          {SITE_CONFIG.udyamNumber}), you agree to these Terms &amp; Conditions. All Website
          Development, E-Commerce &amp; Shopify Storefront, SEO, Google Business Profile,
          Performance Marketing, Marketplace Management, and Lead Automation services are delivered
          per written proposals, package specs on{' '}
          <Link href="/our-services" className="text-[#22D3EE] underline">
            /our-services
          </Link>
          , or signed statements of work.
        </p>
      </section>

      <section id="billing" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">02 / BILLING</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Pricing, Milestone Billing &amp; Invoicing
        </h2>
        <p>
          Published service pricing is stated in Indian Rupees (INR). One-time website and
          e-commerce builds are typically billed at 50% advance prior to kickoff and 50% upon
          completion prior to live deployment; starter packages and monthly retainers are billed
          upfront per agreed billing cycle. {SITE_CONFIG.legalName} provides formal digital invoices
          and payment receipts for every transaction.
        </p>
      </section>

      <section id="ad-spend" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">03 / MEDIA BUDGETS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Advertising Budgets &amp; Third-Party Tools
        </h2>
        <p>
          For Meta Ads, Google Ads, Amazon Ads, and Flipkart Ads campaigns, media spend budgets are
          funded directly by the client through their own advertising accounts. Fees paid to{' '}
          {SITE_CONFIG.legalName} cover campaign setup, strategy, creative direction, and ongoing
          optimization management only. Domains, cloud hosting, paid Shopify apps, and software
          subscriptions are owned and paid directly by the client unless explicitly bundled.
        </p>
      </section>

      <section id="disclaimer" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">04 / ETHICS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Ethical Performance Standard
        </h2>
        <p>
          We apply proven development, SEO, and performance acquisition frameworks; however, search
          engine algorithms, ad auction costs, and buyer conversion depend on third-party platforms
          and market conditions outside our sole control. {SITE_CONFIG.legalName} makes no unlawful
          guarantee of fixed search ranking positions or predetermined financial returns.
        </p>
      </section>

      <section id="ip-ownership" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">05 / OWNERSHIP</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Intellectual Property &amp; Client Ownership
        </h2>
        <p>
          Upon full settlement of project invoices, the client receives 100% ownership of custom
          website source code, site content, advertising assets, and digital accounts created
          exclusively for their engagement. Pre-existing agency utilities or open-source libraries
          remain governed by their respective licenses.
        </p>
      </section>

      <section id="refunds-delivery" className="py-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">06 / POLICIES</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Cancellations, Refunds &amp; Digital Delivery
        </h2>
        <p>
          All cancellations, milestone settlements, and 5–7 working day refund timelines are governed
          by our{' '}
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

      <section id="governing-law" className="pt-10 space-y-3 text-white/75 leading-relaxed">
        <span className="font-mono text-xs text-[#22D3EE]">07 / JURISDICTION</span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Governing Law &amp; Contact
        </h2>
        <p>
          These Terms are governed by the laws of India, with exclusive jurisdiction vested in the
          competent courts of Ghaziabad, Uttar Pradesh. For legal or billing queries, write to{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] underline">
            {SITE_CONFIG.email}
          </a>{' '}
          or call {SITE_CONFIG.phoneDisplay}. Address: {SITE_CONFIG.address.full}.
        </p>
      </section>
    </LegalPageShell>
  );
}
