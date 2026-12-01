import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Clock, CreditCard, ShieldCheck } from 'lucide-react';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import { SITE_CONFIG } from '@/lib/site-config';
import { generateSEO } from '@/lib/seo';
import { ServiceOrderButton } from '@/components/ServiceOrderButton';

export const metadata: Metadata = generateSEO({
  title: 'Services & INR Pricing Packages',
  description:
    'Transparent INR service packages for Custom Website Development (from ₹14,999), Shopify & E-Commerce Stores (from ₹24,999), SEO & Google Business Profile (from ₹9,999/mo), and Performance Marketing in Delhi NCR & India.',
  path: '/our-services',
});

export default function ServicesPage() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mb-16 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            Services &amp; Pricing (INR) · Delhi NCR &amp; Pan-India
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Website development, SEO &amp; performance marketing that convert.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Every core agency service below includes clear starting INR pricing, defined scope
            deliverables, turnaround timelines, and direct onboarding under one accountable team.
          </p>
        </div>

        {/* Service Catalog with Transparent INR Pricing */}
        <div className="border-t border-white/15">
          {PUBLIC_SERVICES.map((service) => (
            <div
              key={service.num}
              className="py-10 sm:py-14 border-b border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-[#22D3EE] tracking-widest">
                    {service.num} / 0{PUBLIC_SERVICES.length}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-white/75">
                    <Clock className="w-3 h-3 text-[#22D3EE]" /> {service.deliveryTimeline}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-3">
                  {service.name}
                </h2>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4 pt-1">
                <div className="lg:text-right">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                    Starting Price ({service.billingModel})
                  </p>
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                    {service.startingPriceInr}
                  </div>
                  <p className="text-[11px] text-white/50 mt-0.5">
                    Transparent INR Invoice · Scope confirmed pre-pay
                  </p>
                </div>

                <ServiceOrderButton
                  serviceLabel={service.name}
                  priceInr={service.startingPriceInr}
                  billingModel={service.billingModel}
                  source={`services_page_${service.num}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Payment, Billing & Gateway Compliance Disclosure Banner */}
        <div className="mt-16 rounded-3xl bg-[#0D111C] border border-white/12 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">
              <ShieldCheck className="w-4 h-4" /> Transparent INR Billing &amp; Digital Delivery
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Simple milestone billing with full buyer protection.
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              Projects are billed clearly in INR via UPI, Credit/Debit Cards, NetBanking, or Bank
              Transfer. One-time website builds follow 50% advance on scope sign-off and 50% prior
              to launch; monthly SEO, GMB &amp; ads retainers bill per 30-day cycle with formal INR
              billing receipts. Paid media spend goes directly from your account to Meta or Google.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#22D3EE]" /> UPI · Cards · NetBanking
              </span>
              <span>·</span>
              <span>
                {SITE_CONFIG.legalName} ({SITE_CONFIG.udyamNumber})
              </span>
              <span>·</span>
              <Link href="/refund-and-cancellation" className="text-[#22D3EE] hover:underline">
                Refund Policy
              </Link>
              <span>·</span>
              <Link href="/service-delivery-policy" className="text-[#22D3EE] hover:underline">
                Digital Delivery Policy
              </Link>
              <span>·</span>
              <Link href="/terms-and-conditions" className="text-[#22D3EE] hover:underline">
                Terms
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <ServiceOrderButton
              serviceLabel="Custom Agency Proposal"
              priceInr="Custom Quote"
              billingModel="INR Scope"
              source="services_billing_banner"
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
