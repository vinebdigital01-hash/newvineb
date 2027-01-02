import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';

const LIVE_WEB_CLIENTS = [
  {
    name: 'Maa Kali Property Solution',
    url: 'https://maakaliproperty.in',
    domain: 'maakaliproperty.in',
    scope: 'Ghaziabad Real Estate Platform (3-unit compare, Stamp Duty calc, RERA checks)',
    projectHref: '/projects/maakaliproperties',
  },
  {
    name: 'SK Chevron',
    url: 'https://skchevron.com',
    domain: 'skchevron.com',
    scope: 'B2B Architectural Glass Manufacturing Catalog & Export Enquiries',
    projectHref: '/projects/skchevron',
  },
  {
    name: 'Cuberro UK',
    url: 'https://cuberro.com',
    domain: 'cuberro.com',
    scope: 'UK Baby Gear & Nursery E-Commerce Storefront',
    projectHref: '/projects/cuberro',
  },
  {
    name: 'Duti Heritage',
    url: 'https://dutiheritage.co.in',
    domain: 'dutiheritage.co.in',
    scope: 'Gurugram Ethnic Apparel Storefront ("Technical infrastructure by Vine B Digital")',
    projectHref: '/projects/dutiheritage',
  },
] as const;

const GBP_ONLY_CLIENTS = [
  {
    name: 'M/S Bhumika Kitchen Center',
    city: 'Ghaziabad',
    metrics: '690 GBP interactions, 239 calls, 440 directions (Local SEO / GBP only, not a web build)',
    href: '/case-studies/google-maps-optimization/bhumika-kitchen-center',
  },
  {
    name: 'Gauraa Creation',
    city: 'Ghaziabad',
    metrics: '202 directions, 8 calls (Local SEO / GBP only, not a web build)',
    href: '/case-studies/google-maps-optimization/gauraa-creation',
  },
] as const;

const CONCEPT_DEMOS = [
  { label: 'Ham Makhana', href: '/projects/makhana' },
  { label: 'Evergreen Academy', href: '/projects/school' },
  { label: 'Green Homes', href: '/projects/greenhomes' },
  { label: 'fashion4rock Preview', href: '/projects/fashion4rock' },
  { label: 'Neox Studio', href: '/projects/neoxagency' },
  { label: 'LeadFind', href: '/projects/leadfind' },
] as const;

export function HonestProofStrip() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
            Verified Live Website Builds (4 Production Client Sites)
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" /> Inspectable Live
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {LIVE_WEB_CLIENTS.map((c) => (
            <div
              key={c.domain}
              className="rounded-xl border border-white/12 bg-[#0B0E14] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm sm:text-[15px] font-semibold text-white">{c.name}</h4>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 shrink-0">
                    Live Client
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{c.scope}</p>
              </div>
              <div className="flex items-center gap-4 pt-2 border-t border-white/8 text-xs">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-white transition-colors font-mono"
                >
                  {c.domain} <ArrowUpRight className="w-3 h-3" />
                </a>
                <Link
                  href={c.projectHref}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  Case Preview
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-4 space-y-2.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-300 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> Local SEO / GBP-Only Clients (Not Web Builds)
          </p>
          <ul className="space-y-2">
            {GBP_ONLY_CLIENTS.map((g) => (
              <li key={g.name} className="text-xs text-slate-300 leading-relaxed">
                <Link href={g.href} className="text-white font-semibold hover:text-[#38BDF8] transition-colors">
                  {g.name} ({g.city})
                </Link>
                : {g.metrics}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-4 space-y-2.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
            Concept Demos (Sample Builds, Not Live Clients)
          </p>
          <div className="flex flex-wrap gap-2">
            {CONCEPT_DEMOS.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="text-xs px-2.5 py-1 rounded-lg border border-white/10 bg-[#06080F] text-white/75 hover:text-white hover:border-[#38BDF8]/40 transition-colors"
              >
                {d.label} · Concept Demo
              </Link>
            ))}
          </div>
          <p className="text-[11px] text-white/45 leading-relaxed">
            fashion4rock was a documented 2020 GBP client; its storefront preview is an interactive concept demo.
          </p>
        </div>
      </div>
    </div>
  );
}
