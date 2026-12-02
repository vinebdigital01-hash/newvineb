import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

const POLICY_TABS = [
  { label: 'Privacy & DPDP', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-and-conditions' },
  { label: 'Refunds & Cancellation', href: '/refund-and-cancellation' },
  { label: 'Digital Delivery', href: '/service-delivery-policy' },
] as const;

export interface LegalTldrItem {
  code: string;
  title: string;
  detail: string;
}

export interface LegalSectionLink {
  id: string;
  num: string;
  label: string;
}

interface LegalPageShellProps {
  activePath: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  updatedLabel: string;
  tldr: [LegalTldrItem, LegalTldrItem, LegalTldrItem];
  toc: LegalSectionLink[];
  children: React.ReactNode;
}

/**
 * Editorial, human-readable legal architecture built for agency clarity,
 * DPDP compliance, and effortless Razorpay / Cashfree underwriter review.
 */
export default function LegalPageShell({
  activePath,
  eyebrow,
  title,
  subtitle,
  updatedLabel,
  tldr,
  toc,
  children,
}: LegalPageShellProps) {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Policy Switcher */}
        <nav
          aria-label="Legal policies navigation"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-white/10"
        >
          {POLICY_TABS.map((tab) => {
            const isActive = tab.href === activePath;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white text-[#06080F] font-semibold'
                    : 'bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.08] border border-white/10'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {/* Editorial Masthead */}
        <header className="max-w-4xl mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            {eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.05] mb-5">
            {title}
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl mb-6">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-white/45">
            <span>Updated: {updatedLabel}</span>
            <span>·</span>
            <span>Entity: {SITE_CONFIG.legalName}</span>
            <span>·</span>
            <span>MSME: {SITE_CONFIG.udyamNumber}</span>
            <span>·</span>
            <span>Ghaziabad, India</span>
          </div>
        </header>

        {/* 3-Column Plain-English Summary Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 mb-16 sm:mb-20 divide-y md:divide-y-0 md:divide-x divide-white/12">
          {tldr.map((item) => (
            <div key={item.code} className="py-6 md:px-7 first:md:pl-0 last:md:pr-0">
              <span className="font-mono text-xs text-[#22D3EE] tracking-widest block mb-2">
                {item.code}
              </span>
              <h2 className="text-lg font-semibold text-white mb-1.5 tracking-tight">
                {item.title}
              </h2>
              <p className="text-sm text-white/60 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric 12-Col Editorial Reading Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Index + Support */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45 mb-4">
                On This Page
              </p>
              <ul className="space-y-2.5 border-l border-white/10 pl-4">
                {toc.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      className="group flex items-baseline gap-2.5 text-sm text-white/65 hover:text-white transition-colors"
                    >
                      <span className="font-mono text-[11px] text-[#22D3EE]/80 group-hover:text-[#22D3EE]">
                        {entry.num}
                      </span>
                      <span>{entry.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-2.5 text-xs text-white/60">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                Compliance &amp; Billing Desk
              </p>
              <p className="text-white font-medium text-sm">{SITE_CONFIG.legalName}</p>
              <p>{SITE_CONFIG.address.full}</p>
              <p>
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#22D3EE] hover:underline">
                  {SITE_CONFIG.email}
                </a>{' '}
                · {SITE_CONFIG.phoneDisplay}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#22D3EE] transition-colors"
                >
                  Need help? Contact our desk <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Clause Column */}
          <div className="lg:col-span-8 divide-y divide-white/10">{children}</div>
        </div>
      </div>
    </div>
  );
}
