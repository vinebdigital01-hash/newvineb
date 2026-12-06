import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code2, Target, Compass, ShieldCheck, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { generateSEO } from '@/lib/seo';
import { BreadcrumbStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = generateSEO({
  title: 'About Vine B Digital | Full-Service Digital Agency',
  description:
    'Meet Neeraj Kumar and the engineering team at Vine B Digital (UDYAM-UP-29-0208780) in Ghaziabad. Custom websites, CRM systems & 100% client asset ownership across Delhi NCR.',
  path: '/about-us',
});

const AGENCY_DIVISIONS = [
  {
    code: '01',
    role: 'Founder & Managing Strategist',
    name: 'Neeraj Kumar',
    focus: 'Conversion Architecture, Paid Acquisition Strategy & Multi-Market Scaling',
    Icon: Compass,
  },
  {
    code: '02',
    role: 'Engineering & E-Commerce Division',
    name: 'Web, CRM & Storefront Engineering',
    focus: 'Custom Next.js systems, full-stack business websites, Shopify stores & CRM pipelines',
    Icon: Code2,
  },
  {
    code: '03',
    role: 'Search, Local & Performance Division',
    name: 'SEO, Google Maps & Paid Media',
    focus: 'Organic search authority, Google Business Profile Local 3-Pack, Meta & Google Ads scale',
    Icon: Target,
  },
];

const PRINCIPLES = [
  {
    title: 'Speed & conversion first',
    detail:
      'Slow, bloated websites lose buyers. We build fast, clean websites and online stores engineered for mobile visitors and Google rankings.',
  },
  {
    title: 'Full client ownership',
    detail:
      'Your domain, ad accounts, analytics properties, and source code always remain 100% yours from day one.',
  },
  {
    title: 'Revenue-backed attribution',
    detail:
      'Vanity clicks don’t pay bills. We measure WhatsApp leads, qualified bookings, Local 3-Pack calls, and net ROAS.',
  },
];

export default function About() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'About Us', url: `${SITE_CONFIG.domain}/about-us` },
        ]}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            About {SITE_CONFIG.brandName} · Ghaziabad &amp; Delhi NCR
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] mb-8">
            Senior engineering and growth strategy under{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#22D3EE]">
              one accountable roof.
            </span>
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Based in Ghaziabad, Vine B Digital builds high-converting websites, online stores, Local SEO ecosystems, and predictable acquisition pipelines for ambitious brands across Delhi NCR and global markets.
          </p>
        </div>

        {/* Visual Editorial Feature */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0D111C] mb-20 sm:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[460px] overflow-hidden">
              <Image
                src="/images/image-2747.webp"
                alt="Vine B Digital Full-Service Engineering & Growth Agency"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">
                <ShieldCheck className="w-4 h-4" /> MSME Registered · {SITE_CONFIG.udyamNumber}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                Built to bridge the gap between design craft and measurable revenue.
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                Businesses should not have to coordinate separate vendors for web engineering, CRM systems, SEO, and paid media. Vine B Digital operates as one unified, full-service digital agency delivering design, software, and acquisition together.
              </p>
              <div className="pt-2 space-y-2 text-xs text-white/65 border-t border-white/10">
                <div className="flex items-start gap-2.5 pt-2">
                  <MapPin className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address.full}</span>
                </div>
                <p className="text-white/55">
                  <strong className="text-white/85">Legal Entity:</strong> {SITE_CONFIG.legalName} (
                  {SITE_CONFIG.entityType})
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Operating Principles */}
        <div className="mb-24 sm:mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-2">
                How We Work
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Standards behind every build.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0D111C] border border-white/10 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#22D3EE] tracking-widest">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold mt-3 mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Core Divisions */}
        <div className="border-t border-white/12 pt-16 sm:pt-24">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-2">
              Agency Divisions
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Dedicated specialist divisions under one roof.
            </h2>
            <p className="text-white/65 text-base sm:text-lg">
              Every project is backed by dedicated engineering, acquisition, and strategy specialists aligned on measurable revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {AGENCY_DIVISIONS.map((division) => (
              <div
                key={division.code}
                className="rounded-2xl bg-[#0D111C] border border-white/10 hover:border-[#22D3EE]/40 transition-colors p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB]/25 to-[#06B6D4]/20 border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE]">
                      <division.Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-white/40">{division.code}</span>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] mb-1.5">
                    {division.role}
                  </p>
                  <h3 className="text-2xl font-bold text-white mb-3">{division.name}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">{division.focus}</p>
                  {division.code === '01' && (
                    <div className="mt-4 pt-3 border-t border-white/10 space-y-1 text-xs text-white/60">
                      <p>
                        <strong className="text-white/85">Email:</strong>{' '}
                        <a href={`mailto:${SITE_CONFIG.grievanceEmail}`} className="text-[#22D3EE] hover:underline">
                          {SITE_CONFIG.grievanceEmail}
                        </a>
                      </p>
                      <p>
                        <strong className="text-white/85">Founder Desk (Call Only):</strong>{' '}
                        <a href={`tel:${SITE_CONFIG.callOnlyPhoneE164}`} className="text-white/85 hover:text-[#22D3EE] transition-colors">
                          {SITE_CONFIG.callOnlyPhoneDisplay}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0D111C] border border-[#2563EB]/30 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                Planning your next website or NCR growth sprint?
              </h3>
              <p className="text-sm sm:text-base text-white/65 max-w-xl">
                Walk through your goals in a free 45-minute strategy &amp; architecture call.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/45 text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-xl transition-colors"
              >
                Watch Live Demos
              </Link>
              <Link
                href="/start"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl transition-colors"
              >
                Start Guided Brief <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
