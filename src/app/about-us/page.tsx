import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Target,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { generateSEO } from '@/lib/seo';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { EXECUTIVE_LEADERSHIP, TEAM_DIVISIONS } from '@/lib/team-hierarchy';

export const metadata: Metadata = generateSEO({
  title: 'About Vine B Digital | Leadership & Team Hierarchy',
  description:
    'Meet Founder Neeraj Kumar and the specialist engineering, e-commerce, and SEO/GEO pods at Vine B Digital (UDYAM-UP-29-0208780) in Ghaziabad, Delhi NCR.',
  path: '/about-us',
});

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
      'Vanity clicks do not pay bills. We measure WhatsApp leads, qualified bookings, Local 3-Pack calls, and net ROAS.',
  },
];

const DIVISION_ICONS = {
  '01': Code2,
  '02': ShoppingBag,
  '03': Target,
} as const;

export default function About() {
  const founder = EXECUTIVE_LEADERSHIP[0];
  const coFounder = EXECUTIVE_LEADERSHIP[1];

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
            Based in Ghaziabad, Vine B Digital builds high-converting websites, online stores,
            Local SEO ecosystems, and predictable acquisition pipelines for ambitious brands across
            Delhi NCR and pan-India markets.
          </p>
        </div>

        {/* Visual Editorial Feature */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B0E14] mb-20 sm:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="relative lg:col-span-7 h-[340px] sm:h-[420px] lg:h-[460px] bg-[#080B12] border-b lg:border-b-0 lg:border-r border-white/10 p-4 sm:p-6">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white/[0.02]">
                <Image
                  src="/images/services/system-design.jpg"
                  alt="Vine B Digital Full-Stack System Design & Growth Architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">
                <ShieldCheck className="w-4 h-4" /> MSME Registered · {SITE_CONFIG.udyamNumber}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                Built to bridge the gap between design craft and measurable revenue.
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                Businesses should not have to coordinate separate vendors for web engineering, CRM
                systems, SEO, and paid media. Vine B Digital operates as one unified, full-service
                digital agency delivering design, software, and acquisition together.
              </p>
              <div className="pt-2 space-y-2 text-xs text-white/65 border-t border-white/10">
                <div className="flex items-start gap-2.5 pt-2">
                  <MapPin className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address.full}</span>
                </div>
                <p className="text-white/55">
                  <strong className="text-white/85">Legal Entity:</strong> {SITE_CONFIG.legalName}{' '}
                  ({SITE_CONFIG.entityType})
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
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-7 sm:p-8 flex flex-col justify-between"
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

        {/* Agency Leadership & Org Hierarchy */}
        <section className="border-t border-white/12 pt-16 sm:pt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-2">
                Agency Hierarchy &amp; Team Structure
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                Clear leadership at the top. Specialist pods in execution.
              </h2>
              <p className="text-white/65 text-base sm:text-lg leading-relaxed">
                Every client account has direct founder-level architectural oversight backed by
                three dedicated execution pods across engineering, e-commerce, and search growth.
              </p>
            </div>
            <div className="inline-flex items-center gap-2.5 self-start lg:self-end rounded-full border border-white/10 bg-[#0B0E14] px-4 py-2 text-xs font-mono text-white/70">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Tier 01 Leadership -&gt; Tier 02 Specialist Pods</span>
            </div>
          </div>

          {/* Tier 01: Executive Leadership */}
          <div className="mb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45 mb-5">
              Tier 01 · Executive Leadership
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Founder Card (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
                <div className="sm:col-span-5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#06080F]">
                    <Image
                      src={founder.image || SITE_CONFIG.founderImage}
                      alt={`${founder.name} - ${founder.role} at ${SITE_CONFIG.brandName}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-top"
                    />
                    {/* Minimalist architectural corner SVG accent */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-3 w-5 h-5 text-[#22D3EE]/80"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path d="M1 7V1H7" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 text-[#22D3EE]/80"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path d="M19 13V19H13" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                      <Compass className="w-3.5 h-3.5" />
                      {founder.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/40">01 / LEAD</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      {founder.name}
                    </h3>
                    <p className="text-xs font-mono text-white/55 mt-1">{founder.location}</p>
                  </div>

                  <p className="text-sm text-white/70 leading-relaxed">{founder.bio}</p>

                  <ul className="border-t border-white/10 divide-y divide-white/8 text-xs text-white/75">
                    {founder.owns.map((item) => (
                      <li key={item} className="py-2 flex items-center justify-between gap-2">
                        <span>{item}</span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                          Owner
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {founder.linkedin && (
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-xs px-4 py-2.5 transition-colors"
                      >
                        LinkedIn Profile
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {founder.email && (
                      <a
                        href={`mailto:${founder.email}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#22D3EE]/50 text-white/85 text-xs font-medium px-3.5 py-2.5 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
                        {founder.email}
                      </a>
                    )}
                    {founder.phoneE164 && (
                      <a
                        href={`tel:${founder.phoneE164}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-white/35 text-white/80 text-xs font-mono px-3.5 py-2.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#22D3EE]" />
                        {founder.phoneDisplay}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Co-Founder Blueprint Slot (5 cols) */}
              <div className="lg:col-span-5 rounded-3xl bg-[#090C12] border border-dashed border-white/20 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                      {coFounder.role}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/60">
                      Profile Updating
                    </span>
                  </div>

                  {/* Architectural SVG Monogram Placeholder */}
                  <div className="flex items-center gap-4 pt-1">
                    <div className="w-16 h-16 rounded-2xl border border-white/15 bg-[#06080F] flex items-center justify-center shrink-0">
                      <svg
                        aria-hidden="true"
                        className="w-8 h-8 text-[#22D3EE]/70"
                        viewBox="0 0 32 32"
                        fill="none"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="26"
                          height="26"
                          rx="6"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                        />
                        <circle cx="16" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.4" />
                        <path
                          d="M9.5 24C10.8 20.6 13.1 19 16 19C18.9 19 21.2 20.6 22.5 24"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{coFounder.name}</h3>
                      <p className="text-xs font-mono text-white/50 mt-0.5">{coFounder.title}</p>
                    </div>
                  </div>

                  <p className="text-sm text-white/65 leading-relaxed">{coFounder.bio}</p>
                </div>

                <ul className="border-t border-white/10 divide-y divide-white/8 text-xs text-white/65">
                  {coFounder.owns.map((item) => (
                    <li key={item} className="py-2 flex items-center justify-between gap-2">
                      <span>{item}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        Co-Lead
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Architectural SVG Org Connector (Desktop) */}
          <div className="hidden lg:block w-full h-14 relative" aria-hidden="true">
            <svg
              className="w-full h-full"
              viewBox="0 0 1200 56"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Top stem from Leadership row */}
              <line x1="600" y1="0" x2="600" y2="28" stroke="rgba(34,211,238,0.32)" strokeWidth="1.5" />
              {/* Horizontal bus */}
              <line x1="200" y1="28" x2="1000" y2="28" stroke="rgba(34,211,238,0.32)" strokeWidth="1.5" />
              {/* Three vertical branches to Division Pods */}
              <line x1="200" y1="28" x2="200" y2="56" stroke="rgba(34,211,238,0.32)" strokeWidth="1.5" />
              <line x1="600" y1="28" x2="600" y2="56" stroke="rgba(34,211,238,0.32)" strokeWidth="1.5" />
              <line x1="1000" y1="28" x2="1000" y2="56" stroke="rgba(34,211,238,0.32)" strokeWidth="1.5" />
              <circle cx="600" cy="28" r="3" fill="#22D3EE" />
              <circle cx="200" cy="28" r="2.5" fill="#22D3EE" />
              <circle cx="1000" cy="28" r="2.5" fill="#22D3EE" />
            </svg>
          </div>

          {/* Tier 02: Specialist Execution Pods */}
          <div className="mt-8 lg:mt-0 mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45 mb-5">
              Tier 02 · Specialist Execution Divisions
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_DIVISIONS.map((division) => {
                const Icon = DIVISION_ICONS[division.code as keyof typeof DIVISION_ICONS] ?? Code2;
                return (
                  <div
                    key={division.code}
                    className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#22D3EE]/35 transition-colors p-7 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-[#22D3EE]/25 flex items-center justify-center text-[#22D3EE]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-xs text-white/40">
                          POD {division.code}
                        </span>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] mb-1">
                          {division.leadRole}
                        </p>
                        <h3 className="text-2xl font-bold text-white">{division.name}</h3>
                        <p className="text-xs font-mono text-white/45 mt-1">
                          Reports to: {division.reportsTo}
                        </p>
                      </div>

                      <p className="text-sm text-white/65 leading-relaxed">{division.summary}</p>
                    </div>

                    <ul className="border-t border-white/10 divide-y divide-white/8">
                      {division.seats.map((seat) => (
                        <li key={seat.id} className="py-3.5 flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg border border-dashed border-white/20 bg-[#06080F] flex items-center justify-center shrink-0 mt-0.5">
                            <svg
                              aria-hidden="true"
                              className="w-4 h-4 text-[#22D3EE]/70"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <circle cx="12" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.5" />
                              <path
                                d="M6.5 19C7.6 16.3 9.6 15 12 15C14.4 15 16.4 16.3 17.5 19"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-white/95">{seat.name}</p>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                                {seat.status === 'active' ? 'Active' : 'Profile Updating'}
                              </span>
                            </div>
                            <p className="text-[11px] font-mono text-[#22D3EE]/85 mt-0.5">
                              {seat.role}
                            </p>
                            <p className="text-xs text-white/55 mt-1 leading-relaxed">
                              {seat.focus}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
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
        </section>
      </div>
    </div>
  );
}
