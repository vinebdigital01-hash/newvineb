import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/solutions/clinic-dental-website-tricity';

export const metadata: Metadata = generateSEO({
  title: 'Clinic & Dental Website Tricity ₹14,999 | Vine B',
  description:
    'Mobile-first Next.js websites from ₹14,999 for Chandigarh, Panchkula, Zirakpur & Mohali dental & specialty clinics. OPD timings & WhatsApp booking.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'clinic website design tricity',
    'dental clinic website panchkula chandigarh',
    'doctor website development mohali zirakpur',
    'opd whatsapp booking website india',
    'specialty clinic local seo tricity',
    'medical practice website 14999',
  ],
});

const CLINIC_FAQS = [
  {
    question: 'Why build an owned clinic website when patients already find us on aggregator apps?',
    answer:
      'Aggregator directories place competing clinics right beside your profile and charge recurring listing fees. An owned website ranks your own clinic name cleanly, presents verified doctor degrees and OPD shifts without competitor ads, and routes patients directly to your front-desk WhatsApp.',
  },
  {
    question: 'How do you handle ethical medical advertising and factual content?',
    answer:
      'We publish strictly factual qualifications, registration numbers you provide, treatment explanations, and OPD timings without miracle guarantees, fabricated ratings, or unverified before-and-after claims.',
  },
  {
    question: 'What is included in the ₹14,999 clinic website package?',
    answer:
      '5 to 8 fast mobile-first Next.js pages covering doctor bios, services/treatments, morning & evening OPD timings, Google Maps embed for your real clinic premises, preferred-slot WhatsApp request buttons, technical SEO schema, and 100% domain/code ownership.',
  },
  {
    question: 'Can multi-doctor clinics or diagnostic centers add online slot tracking later?',
    answer:
      'Yes. Upgrade anytime to a custom patient-inquiry CRM (₹25,000 one-time) or full appointment/report web portal (₹45,000+). Zero data lock-in.',
  },
  {
    question: 'Do you optimize our physical Panchkula, Chandigarh, Zirakpur, or Mohali Google Business Profile?',
    answer:
      'Yes, exclusively for verified physical clinics with genuine signboard premises (primary/secondary categories, appointment/WhatsApp link, real clinic photos, and compliant neutral review guidance).',
  },
] as const;

const CLINIC_BLOCKS = [
  {
    icon: Stethoscope,
    title: 'Doctor Credentials & Specialties',
    desc: 'Clear MDS/MBBS/MS qualifications, council registration numbers you supply, procedures explained simply, and calm trust-first design.',
  },
  {
    icon: CalendarClock,
    title: 'OPD Shifts & Instant WhatsApp Slot Request',
    desc: 'Morning/evening clinic timings plus one-tap WhatsApp pre-filled booking messages straight to your reception desk (zero patient friction).',
  },
  {
    icon: ShieldCheck,
    title: 'Real Premises SEO & Privacy Hygiene',
    desc: 'Clean Physician/MedicalClinic markup tied strictly to your verified real clinic address; no forced public storage of sensitive patient medical records on marketing pages.',
  },
] as const;

export default function ClinicDentalWebsiteTricityPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Clinic & Dental Website Tricity ₹14,999 | Vine B',
        dateModified: '2027-01-01',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Clinic Websites',
            item: `${SITE_CONFIG.domain}/start/clinic-website`,
          },
          { '@type': 'ListItem', position: 3, name: 'Tricity Clinic & Dental', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Clinic & Dental Website Development Serving Chandigarh Tricity',
        serviceType: 'Healthcare Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          { '@type': 'City', name: 'Chandigarh' },
          { '@type': 'City', name: 'Panchkula' },
          { '@type': 'City', name: 'Mohali' },
          { '@type': 'City', name: 'Zirakpur' },
          { '@type': 'City', name: 'Kharar' },
        ],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Clinic / Dental Next.js Website',
            price: '14999.00',
            priceCurrency: 'INR',
            hasMerchantReturnPolicy: {
              '@type': 'MerchantReturnPolicy',
              applicableCountry: 'IN',
              returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
              merchantReturnLink: `${SITE_CONFIG.domain}/refund-and-cancellation`,
            },
          },
          {
            '@type': 'Offer',
            name: 'Multi-Doctor Follow-Up CRM',
            price: '25000.00',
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
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/start/clinic-website" className="hover:text-white transition-colors">
              Clinic Websites
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Tricity Clinic &amp; Dental</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Panchkula · Chandigarh · Mohali · Zirakpur · Kharar
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Patient-First Clinic &amp; Dental Websites Across Tricity
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Give patients a calm, fast mobile website with real doctor credentials, OPD timings,
            Google Maps directions, and one-tap WhatsApp slot requests starting at ₹14,999
            one-time, with zero aggregator clutter or vendor lock-in.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Tricity clinic/dental website inquiry: clinic name ___, city/sector ___'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp for Clinic Sample
            </a>
            <Link
              href="/start/clinic-website"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              View Clinic Layout Preview <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Honest Sample &amp; HQ Note:</strong> Preview layouts
              are clearly marked as sample demos (never fake patient reviews). MSME-registered
              Ghaziabad HQ ({SITE_CONFIG.udyamNumber}); founder available in Chandigarh Tricity by
              appointment.
            </span>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CLINIC_BLOCKS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/25 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#38BDF8]" />
              </div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl bg-[#0B0E14] border border-white/12 p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Fixed One-Time Pricing · 7-14 Days
            </p>
            <h2 className="text-2xl font-bold text-white">
              ₹14,999 complete clinic &amp; dental Next.js website
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 pt-2">
              {[
                '5-8 mobile-first custom pages',
                'Reception WhatsApp booking buttons',
                'Hospital pharmacy add-on available',
                '100% domain & code ownership',
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/start/clinic-website"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] px-6 py-3 text-sm font-semibold text-[#06080F] transition-colors shrink-0"
          >
            Preview Sample Layout <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Clinic Website FAQs"
          title="Frequently Asked Questions"
          subtitle="Ethical compliance, OPD WhatsApp booking, multi-doctor upgrades, and Google Maps hygiene."
          faqs={CLINIC_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Chandigarh Tricity"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/panchkula" className="text-[#38BDF8] hover:underline">
            Panchkula Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh &amp; Mohali Hub
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/zirakpur" className="text-[#38BDF8] hover:underline">
            Zirakpur Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            Hospital Pharmacy Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
