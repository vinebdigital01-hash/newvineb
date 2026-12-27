import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { TricityNicheSamplePreview } from '@/components/TricityNicheSamplePreview';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/clinic-website';

export const metadata: Metadata = generateSEO({
  title: 'Clinic and Dentist Website Design | Vine B',
  description:
    'Mobile-first clinic and dentist websites with doctor profiles, treatment lists and WhatsApp appointment requests for Chandigarh, Mohali, Panchkula and Ghaziabad.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'clinic website design chandigarh',
    'dentist website design mohali',
    'doctor appointment website chandigarh',
    'clinic website design ghaziabad',
    'dental clinic website india',
    'whatsapp appointment clinic website',
  ],
});

const CLINIC_FAQS = [
  {
    question: 'Do patients book online payments or just request a slot on WhatsApp?',
    answer:
      'Most independent clinics and dental practices convert best with WhatsApp appointment requests: the patient picks a treatment and preferred time slot, taps once, and your reception confirms immediately without forcing patients to download an app or pay upfront.',
  },
  {
    question: 'What details should a clinic or dentist website display?',
    answer:
      'Your real doctor name, verified qualifications and state council registration number, treatment menu, clear OPD morning/evening timings, parking/address note, Google Maps pin, and direct call or WhatsApp buttons.',
  },
  {
    question: 'Do you publish guaranteed cure or pain-free claims?',
    answer:
      'No. Healthcare copy stays factual, respectful and compliant with Indian medical ethics guidelines. Every photo and clinical detail comes directly from your approved records.',
  },
  {
    question: 'How much does a clinic website cost?',
    answer:
      'A standalone clinic website starts at ₹14,999 (7 to 14 days once doctor details and photos are ready). Our Clinic Growth Pack starts at ₹24,999 and includes structured treatment pages plus Google Business Profile optimization guidance.',
  },
  {
    question: 'We also run a retail medical store inside or next to our clinic. Can you cover that?',
    answer:
      'Yes. For UP medical stores needing a separate public licence, pharmacist and weekly stock page under reported FSDA UP rules, see our dedicated UP Medical Store Website page.',
  },
] as const;

const WHATSAPP_URL = getWhatsAppUrl(
  'Clinic website: my clinic is ___ in ___ (specialty: ___)'
);

export default function ClinicWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Clinic and Dentist Website Design | Vine B',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: 'Clinic and Dentist Website', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Clinic & Dentist Website Design with WhatsApp Appointments',
        serviceType: 'Website Development for Clinics & Dentists',
        description:
          'Doctor profile, treatment menu, OPD timings, Google Maps integration, and preferred-slot WhatsApp appointment request website for clinics and dentists.',
        url: pageUrl,
        areaServed: ['Chandigarh', 'Mohali', 'Panchkula', 'Ghaziabad', 'Delhi NCR'],
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        offers: [
          {
            '@type': 'Offer',
            name: 'Standalone Clinic / Dentist Website',
            price: 14999,
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Clinic Growth Pack (Treatments + GBP Guidance + Slot Tracking)',
            price: 24999,
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CLINIC_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        <section className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/start" className="hover:text-white transition-colors">Start</Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Clinic &amp; Dentist Website</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Chandigarh · Mohali · Panchkula · Ghaziabad &amp; NCR
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08]">
            Clinic websites with WhatsApp appointment requests
          </h1>
          <p className="text-base sm:text-xl text-white/75 leading-relaxed">
            Patients check your doctor qualifications, clinic timings, treatments and Google Maps
            pin before calling. We build fast, calm, mobile-first websites for dentists and
            specialty clinics with one-tap preferred-slot WhatsApp requests and full domain/code
            ownership in your clinic name.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Request Clinic Sample on WhatsApp
            </a>
            <a
              href="#sample-preview"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Test Slot Picker <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </a>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Patient-Trust Note:</strong> We never add fabricated medical ratings, fake
              patient reviews, or guaranteed-cure promises. Your website displays factual doctor
              registration details, clinic timings and clear appointment request routing.
            </span>
          </div>
        </section>

        <section id="sample-preview" className="scroll-mt-24 space-y-5">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Interactive Preview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Try picking a treatment and preferred appointment slot
            </h2>
            <p className="text-sm text-white/70">
              Reception keeps full control over confirming the final time. No patient login wall or
              complicated booking app required.
            </p>
          </div>
          <TricityNicheSamplePreview variant="clinic" />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  Standalone Clinic Website
                </span>
                <span className="text-xs font-mono text-white/60">7 to 14 days</span>
              </div>
              <p className="text-3xl font-bold font-mono tabular-nums">
                ₹14,999 <span className="text-sm font-normal text-white/60">one-time build</span>
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  'Doctor degree, experience & state council registration section',
                  'Structured treatment menu (dental, skin, ortho, physio or general OPD)',
                  'Preferred-slot WhatsApp appointment request button & click-to-call',
                  'Clear OPD morning/evening timings, parking note & Google Maps pin',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppUrl('Clinic website (₹14,999 Standalone): clinic ___ in ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-3 text-xs font-bold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Request ₹14,999 Scope
            </a>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                  Clinic Growth Pack
                </span>
                <span className="text-xs font-mono text-white/60">10 to 18 days</span>
              </div>
              <p className="text-3xl font-bold font-mono tabular-nums">
                ₹24,999 <span className="text-sm font-normal text-white/60">one-time build</span>
              </p>
              <p className="text-xs text-[#7DD3FC] font-medium inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Includes treatment SEO &amp; GBP guidance
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  'Dedicated service pages for your priority treatments & multi-doctor team',
                  'Google Business Profile category, service & photo optimization guidance',
                  'Appointment request logging to reception sheet + WhatsApp routing',
                  'Clean MedicalClinic / Dentist schema with zero fake ratings',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppUrl('Clinic Growth Pack (₹24,999): clinic ___ in ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-105 px-4 py-3 text-xs font-bold text-white transition-all"
            >
              <MessageCircle className="w-4 h-4" /> Book ₹24,999 Growth Pack Sample
            </a>
          </div>
        </section>

        {/* Companion Services Cross-Links */}
        <section className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Companion Local Services
            </p>
            <h2 className="text-xl font-bold tracking-tight">
              Pair with Google Maps optimization or an attached UP pharmacy site
            </h2>
            <p className="text-sm text-white/70">
              Help nearby patients discover your clinic pin first, or launch a compliant public licence + weekly stock website for an attached UP retail or hospital pharmacy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/start/google-business-profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              Google Business Profile
            </Link>
            <Link
              href="/start/medical-store-website"
              className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-2.5 text-xs font-bold text-[#06080F] transition-colors"
            >
              UP Medical Store Website <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <section className="space-y-6 border-t border-white/12 pt-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CLINIC_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialService="Website Development (Business & Custom Web)" />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh &amp; Mohali
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/google-business-profile" className="text-[#38BDF8] hover:underline">
            Google Business Profile Setup
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
            UP Medical Store Website
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
          </Link>
        </div>
      </div>
    </div>
  );
}
