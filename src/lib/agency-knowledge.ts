import { SITE_CONFIG } from './site-config';
import { BLOG_POSTS } from './blog-posts';
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS } from './demos';

export interface PublicServiceItem {
  num: string;
  slug: string;
  name: string;
  startingPriceInr: string;
  startingPriceNumeric: number;
  billingModel: string;
  deliveryTimeline: string;
  summary: string;
  deliverables: string[];
}

export const PUBLIC_SERVICES: PublicServiceItem[] = [
  {
    num: '01',
    slug: 'website-development',
    name: 'Website Development',
    startingPriceInr: '₹14,999',
    startingPriceNumeric: 14999,
    billingModel: 'One-Time Project',
    deliveryTimeline: '7–14 Business Days',
    summary:
      'High-speed business websites, custom landing pages, corporate portals, and web applications engineered cleanly for mobile speed, search visibility, and lead generation.',
    deliverables: [
      'Custom Responsive Website Build',
      'Core Web Vitals & Mobile Speed Optimization',
      'Lead Capture & WhatsApp Integration',
      'On-Page SEO & Google Analytics Setup',
    ],
  },
  {
    num: '02',
    slug: 'shopify-ecommerce',
    name: 'Shopify & E-Commerce Development',
    startingPriceInr: '₹24,999',
    startingPriceNumeric: 24999,
    billingModel: 'One-Time Store Build',
    deliveryTimeline: '2–4 Weeks Delivery',
    summary:
      'Conversion-focused Shopify and custom online stores built with product merchandising, fast prepaid UPI/card checkout flows, and shipping integration for Indian D2C brands.',
    deliverables: [
      'Complete Store Setup & Custom Storefront',
      'UPI / Card / COD Payment Gateway Integration',
      'Shipping Courier & Invoice Workflow',
      'Cart Recovery & Conversion Optimization',
    ],
  },
  {
    num: '03',
    slug: 'seo',
    name: 'Search Engine Optimization (SEO & GEO)',
    startingPriceInr: '₹9,999',
    startingPriceNumeric: 9999,
    billingModel: 'Monthly Retainer',
    deliveryTimeline: 'Ongoing Monthly Sprint',
    summary:
      'Technical SEO, commercial service pages, structured schema graphs, and AI Search / Google Overview content engineered to bring qualified organic leads across Delhi NCR & pan-India.',
    deliverables: [
      'Technical Crawl & Indexation Fixes',
      'Local City & High-Intent Service Pages',
      'AI Search / Answer Engine Content',
      'Monthly Keyword & Traffic Reporting',
    ],
  },
  {
    num: '04',
    slug: 'google-business-profile',
    name: 'Google Business Profile (GMB) & Local Pack',
    startingPriceInr: '₹9,999',
    startingPriceNumeric: 9999,
    billingModel: 'Monthly Retainer',
    deliveryTimeline: '7 Days Setup · Monthly',
    summary:
      'Built for local businesses across Ghaziabad, Noida, Gurugram, New Delhi & Faridabad, turning Google Maps searches into direct phone calls, direction clicks, and walk-in customers.',
    deliverables: [
      'Primary/Secondary Category Optimization',
      'Customer Review Growth Workflows',
      'Weekly Map Posts & Service Catalogs',
      'Local NCR Directory & NAP Citations',
    ],
  },
  {
    num: '05',
    slug: 'performance-marketing',
    name: 'Performance Marketing (Google & Meta Ads)',
    startingPriceInr: '₹12,000',
    startingPriceNumeric: 12000,
    billingModel: 'Monthly Management Fee',
    deliveryTimeline: '3–5 Days Campaign Launch',
    summary:
      'ROI-focused Google Search, Meta Ads, YouTube & Instagram acquisition campaigns built around lead quality and clear attribution. (Ad spend is paid directly by client to Meta/Google.)',
    deliverables: [
      'Search, Shopping & Meta Funnel Setup',
      'Pixel + Conversion API Tracking',
      'Weekly Ad Creative & Copy Testing',
      'Transparent CPL & ROAS Reporting',
    ],
  },
  {
    num: '06',
    slug: 'marketplace-management',
    name: 'Amazon & Flipkart Seller Management',
    startingPriceInr: '₹9,999',
    startingPriceNumeric: 9999,
    billingModel: 'Monthly Retainer',
    deliveryTimeline: '5 Days Catalog Audit · Monthly',
    summary:
      'End-to-end marketplace growth for Indian sellers across Amazon India and Flipkart, improving organic catalog ranking, A+ detail pages, and profitable sponsored product ads.',
    deliverables: [
      'Keyword-Indexed Product Titles & Bullets',
      'A+ Brand Story & Visual Graphics',
      'Amazon PPC & Flipkart Ads ACOS Control',
      'Inventory & Buy Box Health Monitoring',
    ],
  },
  {
    num: '07',
    slug: 'sales-funnels',
    name: 'Sales Funnels & Lead Automation',
    startingPriceInr: '₹14,999',
    startingPriceNumeric: 14999,
    billingModel: 'One-Time Setup',
    deliveryTimeline: '7–10 Business Days',
    summary:
      'Dedicated conversion landing pages connected seamlessly to WhatsApp alerts, email follow-ups, booking calendars, and lead CRM sheets so inquiries never slip through the cracks.',
    deliverables: [
      'High-Converting Dedicated Landing Page',
      'WhatsApp & Instant Email Lead Alerts',
      'Calendar Booking & Qualification Flow',
      'CRM / Google Sheets Pipeline Sync',
    ],
  },
  {
    num: '08',
    slug: 'crm-development',
    name: 'Custom CRM Development',
    startingPriceInr: '₹25,000',
    startingPriceNumeric: 25000,
    billingModel: 'Milestone Project',
    deliveryTimeline: '2–4 Weeks Delivery',
    summary:
      'Custom CRM built around how your team sells: captures leads from ads, website, and WhatsApp in one place, automates follow-up reminders, and tracks source-wise ROI with 100% code and data ownership.',
    deliverables: [
      'Lead Capture (Website, Ads & WhatsApp)',
      'Custom Pipeline & Follow-Up Reminders',
      'Role-Based Access & Quotation Flow',
      'Full Code, Database & Domain Ownership',
    ],
  },
  {
    num: '09',
    slug: 'custom-web-apps',
    name: 'Custom Web Apps & System Design',
    startingPriceInr: '₹45,000',
    startingPriceNumeric: 45000,
    billingModel: 'Milestone Project',
    deliveryTimeline: '4–8 Weeks Delivery',
    summary:
      'Scalable Next.js web applications, client portals, inventory/billing tools, and startup MVPs engineered to replace manual Excel workflows with clean system architecture.',
    deliverables: [
      'System Architecture & Database Design',
      'Client / Admin Portal & Auth',
      'Payment Gateway & API Integrations',
      'Production Deployment & Handover',
    ],
  },
];

export function getServiceBySlug(slug: string): PublicServiceItem | undefined {
  return PUBLIC_SERVICES.find((s) => s.slug === slug);
}

/**
 * Resolves any internal service label, short title, or slug into its canonical SEO route slug.
 */
export function getServiceSlug(input: string): string {
  const clean = input.trim().toLowerCase();
  const exact = PUBLIC_SERVICES.find(
    (s) => s.slug === clean || s.name.toLowerCase() === clean
  );
  if (exact) return exact.slug;

  if (clean.includes('shopify') || clean.includes('e-commerce') || clean.includes('ecommerce') || clean.includes('store')) {
    return 'shopify-ecommerce';
  }
  if (clean.includes('gmb') || clean.includes('business profile') || clean.includes('local')) {
    return 'google-business-profile';
  }
  if (clean.includes('seo') || clean.includes('search engine') || clean.includes('geo')) {
    return 'seo';
  }
  if (clean.includes('marketplace') || clean.includes('amazon') || clean.includes('flipkart')) {
    return 'marketplace-management';
  }
  if (clean.includes('performance') || clean.includes('ads') || clean.includes('meta') || clean.includes('google ads')) {
    return 'performance-marketing';
  }
  if (clean.includes('crm')) {
    return 'crm-development';
  }
  if (clean.includes('web app') || clean.includes('system design') || clean.includes('portal') || clean.includes('mvp')) {
    return 'custom-web-apps';
  }
  if (clean.includes('funnel') || clean.includes('automation')) {
    return 'sales-funnels';
  }
  return 'website-development';
}

export const PUBLIC_FAQS = [
  {
    question: 'What core services does Vine B Digital provide?',
    answer:
      'We specialize in Custom Website Development, Custom CRM Development, Custom Web Apps & System Design, Shopify & E-Commerce Storefronts, Search Engine Optimization (SEO), Google Business Profile (GMB / Local Maps), Performance Marketing (Google & Meta Ads), Amazon & Flipkart Seller Management, and Sales Funnels & Lead Automation.',
  },
  {
    question: 'What are your pricing packages and billing terms?',
    answer:
      'Starter Website Development projects start from ₹14,999 (one-time), Shopify & E-Commerce storefronts from ₹24,999, Custom CRM Development from ₹25,000, Custom Web Apps & System Design from ₹45,000, SEO / Google Business Profile retainers from ₹9,999/month, and Performance Marketing management from ₹12,000/month. Custom enterprise scopes are quoted clearly in INR with formal digital invoices before work begins.',
  },
  {
    question: 'Do we keep ownership of our domain, website code, and ad accounts?',
    answer:
      'Yes, 100%. Clients retain full administrative ownership of domains, hosting, source files, Google Business Profiles, and Meta/Google Ad accounts. For paid advertising, clients pay ad spend budgets directly to Meta or Google while paying Vine B Digital only the agreed management fee.',
  },
  {
    question: 'How long does it take to launch a website or marketing campaign?',
    answer:
      'Business websites and sales funnels are typically delivered in 7–14 business days after onboarding. Shopify and E-Commerce storefronts take 2–4 weeks. Paid ad campaigns launch within 3–5 business days, and Google Business Profile / Local SEO campaigns initiate within 2–3 business days with measurable compounding results over 60–90 days.',
  },
  {
    question: 'What payment methods, cancellation, and refund policies apply?',
    answer:
      'We accept UPI, Credit/Debit Cards, NetBanking, and bank transfers via authorized Indian payment gateways and direct invoicing. Standard projects follow 50% advance upon scope sign-off and 50% on delivery. Approved pre-kickoff cancellations are refunded back to the original payment method within 5–7 working days as outlined in our Refund & Cancellation Policy.',
  },
  {
    question: 'Do you serve businesses across Ghaziabad, Noida, Gurugram, and Delhi?',
    answer:
      'Yes. Vine B Digital (MSME Registered: UDYAM-UP-29-0208780) is based in Ghaziabad (Patel Nagar 2nd, UP 201001) and serves clinics, D2C brands, real estate groups, manufacturers, and B2B companies across Delhi NCR and pan-India.',
  },
] as const;

/**
 * Generates curated Markdown index at /llms.txt following llmstxt.org standards.
 * Contains exclusively verified public brand, service, INR pricing, NCR coverage, and compliance links.
 */
export function buildLlmsIndexMarkdown(): string {
  const base = SITE_CONFIG.domain;
  const blogLines = BLOG_POSTS.map(
    (p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.description}`
  ).join('\n');

  const serviceFunnelLines = PUBLIC_SERVICES.map(
    (s) => `- [${s.name} - From ${s.startingPriceInr}](${base}/start/${s.slug}): ${s.summary}`
  ).join('\n');

  const categoryLines = SHOWCASE_CATEGORIES.filter((c) => c.id !== 'all')
    .map((c) => `- [${c.label} Portfolio](${base}/projects/category/${c.id}): Curated client builds and interactive prototypes in ${c.label}.`)
    .join('\n');

  const projectLines = SHOWCASE_ITEMS.map(
    (item) => `- [${item.name} - ${item.categoryLabel}](${base}/projects/${item.id}): ${item.industry} (${item.url})`
  ).join('\n');

  return `# ${SITE_CONFIG.brandName}

> ${SITE_CONFIG.brandName} (${base}) is a Delhi NCR and Ghaziabad website development, e-commerce, SEO, Google Business Profile, and performance marketing agency helping Indian & global brands convert online traffic into measurable leads and sales.

- **Legal Entity:** ${SITE_CONFIG.legalName} (${SITE_CONFIG.entityType})
- **Founder & Strategist:** ${SITE_CONFIG.founderName}
- **MSME Registration:** ${SITE_CONFIG.udyamNumber}

## Full Machine-Readable Knowledge Companion
- [Full Content Compendium (llms-full.txt)](${base}/llms-full.txt): Complete Markdown knowledge file containing agency profile, INR pricing packages, deliverables, live project showcases, Delhi NCR markets, verified FAQs, and full text of published playbooks.
- [RSS Insights Feed (feed.xml)](${base}/feed.xml): Syndicated XML feed of latest playbooks and guides.

## Core Agency Pages & Transparent Pricing
- [Home & Capabilities Overview](${base}/): Overview of ${SITE_CONFIG.brandName}, website development, custom CRM, system design, SEO, e-commerce, ads, NCR coverage, and 45-minute strategy call booking.
- [Services & INR Pricing Packages](${base}/our-services): Transparent INR catalog: Custom CRM Development (from ₹25,000), Custom Web Apps & System Design (from ₹45,000+), Website Development (from ₹14,999), E-Commerce & Shopify (from ₹24,999), SEO & GMB Retainers (from ₹9,999/mo), Performance Ads Management (from ₹12,000/mo), Marketplace Growth, and Sales Funnels.
- [Selected Work & Live Interactive Demos](${base}/projects): Interactive Desktop/Mobile live preview stage featuring 15 verified clients & demos.
- [AI Website Rescue & Custom Domain Hub (₹6,999–₹14,999)](${base}/start/ai-website-rescue): Fixed-price rescue for Lovable, v0, Google AI Studio, Antigravity custom domains, Vercel Hobby 503 pauses, Razorpay live-key blocks, developer domain lockouts, Wix exits, and dead .business.site links.
- [Makhana Website Launch Kit (₹14,999–₹24,999)](${base}/start/makhana-website): WhatsApp-first makhana selling website with flavour/pack selector, GBP setup, and live demo at /projects/makhana.
- [UP Medical Store Website & Counter QR (₹4,999–₹14,999)](${base}/start/medical-store-website): Public retail pharmacy website displaying licence, pharmacist details, weekly stock list (no login), and printable counter QR poster. Not FSDA; domain in store name.
- [Hospital Pharmacy PTR/PTC/MRP Website (₹9,999–₹14,999)](${base}/start/hospital-pharmacy-website): Public hospital indoor pharmacy portal with searchable PTR/PTC/MRP ledger, 24x7 multi-shift pharmacist roster, onboarding-configured 7-module Compliance Vault, and custom .in domain ownership.
- [Pharmacy Website Referral Partner Program (15% UPI)](${base}/partners/pharmacy-website-referral): Flat 15% same-day UPI referral payout for Marg ERP, Vyapar, Busy dealers, Drug Licence consultants, CAs, and agencies (zero billing-software disruption).
- [UP Pharmacy Website Template - Early Access (Planned ₹1,999)](${base}/templates/up-fsda-pharmacy-website): Developer & agency specification page for our upcoming self-hosted Quiet-Luxury bilingual UP pharmacy website template (early access on request via WhatsApp).
- [Immigration Consultant & IELTS Websites (₹14,999–₹24,999)](${base}/start/immigration-consultant-website): Licence-first websites for licensed immigration consultants, travel agents, and IELTS institutes with branch tabs and WhatsApp routing.
- [Coaching Institute Websites (₹14,999–₹24,999)](${base}/start/coaching-institute-website): Course batch schedules, educator profiles, demo class WhatsApp booking, and optional lead tracking CRM.
- [Clinic & Dentist Websites (₹14,999–₹24,999)](${base}/start/clinic-website): Doctor qualifications, treatment menus, OPD timings, and preferred-slot WhatsApp appointment requests.
- [Google Maps Optimization Case Studies](${base}/case-studies/google-maps-optimization): Documented GBP case studies across Fashion4rock, SK Chevron, M/S Bhumika Kitchen Center, and Gauraa Creation.
- [Real Estate Website Case Study (Ghaziabad)](${base}/case-studies/real-estate-website-ghaziabad): Full technical case study of Maa Kali Property Solution (Crossings Republik & NH-24, Ghaziabad).
- [Ghaziabad Agency Hub](${base}/locations/ghaziabad): Patel Nagar HQ page covering Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension, Kaushambi, and Sahibabad.
- [Noida Agency Hub](${base}/locations/noida): Sector 62, Sector 63, Sector 18, and Noida Expressway web systems, CRM, and e-commerce builds.
- [Gurugram Agency Hub](${base}/locations/gurugram): DLF Cyber City, Golf Course Road, Udyog Vihar, and Sohna Road custom web apps, CRMs, and D2C builds.
- [New Delhi Agency Hub](${base}/locations/delhi): South Delhi, Connaught Place, Okhla, and East Delhi websites, Shopify stores, and SEO retainers.
- [Faridabad Agency Hub](${base}/locations/faridabad): Mathura Road, NIT Faridabad, Sector 15, and Neharpar B2B websites, CRMs, and marketplace growth.
- [Chandigarh, Mohali & Panchkula Hub](${base}/locations/chandigarh): Remote-delivered business, immigration, coaching, and clinic websites for Chandigarh Tricity (Ghaziabad HQ, no fake local office address).
- [Panchkula Website Development (From ₹14,999)](${base}/locations/panchkula): Custom Next.js websites, Shopify stores, and WhatsApp CRMs serving Panchkula Sectors 5/11/14/20, MDC, and Industrial Area Phase 1-2 (Ghaziabad HQ, no fake Panchkula office).
- [Kharar & Sunny Enclave Website Development (From ₹14,999)](${base}/locations/kharar): Mobile-first websites and CRMs for Sunny Enclave, Sector 125, Gillco Valley, and Landran Road builders, coaching institutes, and clinics (Ghaziabad HQ, no fake Kharar office).
- [Zirakpur Websites & WhatsApp CRM (From ₹14,999 / ₹25,000)](${base}/locations/zirakpur): Next.js websites and zero-seat-fee WhatsApp Lead CRMs for VIP Road, PR-7 Airport Road builders, banquets, hotels, and PCD pharma (Ghaziabad HQ, no fake Zirakpur office).
- [Patiala Websites & Shopify Stores (From ₹14,999 / ₹24,999)](${base}/locations/patiala): Owned Next.js websites and international-ready Shopify stores for wedding palaces, coaching institutes, and Phulkari/Jutti D2C brands (no yearly rental lock-in).
- [Meerut B2B & Export Websites (From ₹14,999)](${base}/locations/meerut): Export RFQ catalogs and dealer portals for Suraj Kund sports goods exporters, Partapur MSMEs, and Garh Rd hospitals (~1 hr via Delhi-Meerut Expressway from Ghaziabad HQ).
- [Dehradun Websites for Schools, Stays & Pharma (From ₹14,999)](${base}/locations/dehradun): Fast Next.js sites for boarding/CBSE schools, Selaqui Pharma units, and Mussoorie-Doon boutique hotels (Ghaziabad HQ, zero fake Rajpur Rd pin).
- [Ludhiana Shopify D2C & B2B Dealer Portals (From ₹24,999 / ₹45,000+)](${base}/locations/ludhiana): Owned Shopify storefronts and custom B2B dealer ordering portals for hosiery, knitwear, bicycle, fastener, and auto-parts manufacturers (Ghaziabad HQ, zero fake Ludhiana pin).
- [Tricity Real Estate WhatsApp CRM (₹25,000 One-Time)](${base}/solutions/real-estate-crm-tricity): Zero-per-seat-fee role-isolated broker CRM for Chandigarh, Zirakpur, Panchkula, Kharar, and Mohali property desks.
- [Sports Goods Export Website India (From ₹14,999)](${base}/solutions/sports-goods-export-website-india): B2B MOQ/HSN/Incoterms RFQ catalog websites and ₹45,000+ dealer portals for Meerut and Jalandhar sports goods exporters.
- [Tricity Clinic & Dental Websites (From ₹14,999)](${base}/solutions/clinic-dental-website-tricity): Calm, factual doctor websites with OPD timings and one-tap WhatsApp slot requests for Panchkula, Chandigarh, Mohali, Zirakpur, and Kharar clinics.
- [Free Seller & Business ROI Tools Hub](${base}/tools): Index of all free no-login calculators built for Indian sellers and growing teams.
- [CRM, Website & Shopify COD ROI Calculator](${base}/tools/roi-calculator): Interactive payback and lead-leakage estimator (estimates only).
- [Flipkart Net Settlement Calculator](${base}/tools/flipkart-settlement-calculator): Free Hinglish calculator for Flipkart bank settlement, Marketplace Fee, Customer Logistics Fee, 18% GST ITC, TCS 0.5%, TDS 0.1%, return/RTO losses, break-even price (with Rs 1,000 commission jump alert), and reverse pricing (rates checked 26 Dec 2026).
- [Meesho Profit Calculator](${base}/tools/meesho-profit-calculator): Free Hinglish Meesho selling price and profit calculator with 0% commission, packing, shipping, return buffer estimator, 100-order return simulator, and A4 PDF slip (rates checked 27 Dec 2026).
- [Meesho & Flipkart Shipping Label Cropper](${base}/tools/meesho-label-cropper): Free browser-only PDF cropper trimming A4 marketplace labels to 4x6 thermal prints with optional invoice splitting and zero server upload.
- [Amazon India Fee & Profit Calculator](${base}/tools/amazon-india-fee-calculator): Free browser-only calculator testing 0% referral fee under ₹1,000, closing fee, Easy Ship/FBA weight handling, 18% GST ITC, TCS/TDS, return buffer, and ₹999 vs ₹1,049 jump check (checked 01 Jan 2027).
- [Free UP Pharmacy Counter QR & PvPI Standee Generator](${base}/tools/pharmacy-counter-qr-standee): Browser-only A4/A5 English/Hindi printable billing-counter poster with custom shop QR code and a visually separated upload slot for the official CDSCO PvPI 1800-180-3024 graphic (never redrawn).
- [Free Pharmacy Stock CSV Validator (Marg / Vyapar / Busy)](${base}/tools/pharmacy-stock-csv-validator): Browser-only stock CSV/TSV auto-mapper that merges duplicate batches, flags expired/near-expiry stock and PTR > MRP typos, and exports clean CSV/JSON with zero server upload.
- [AI Website Credits & 3-Year INR Cost Calculator (2027)](${base}/tools/ai-website-cost-calculator): Free 2027 INR + 18% GST (@ Rs 93/USD) browser-only calculator comparing 3-year costs of Lovable, v0+Vercel Pro, Google AI Studio, Antigravity, Wix, Durable, Hostinger AI, Framer, WordPress.com, and owned Next.js.
- [Fix vs Rebuild Website Decision Calculator (Hinglish)](${base}/tools/fix-vs-rebuild-calculator): Free 8-question Hinglish triage calculator scoring Fit across ₹6,999 Finishing Sprint, ₹9,999 3-page Starter, ₹14,999 Full Next.js Rebuild, and 301 Platform Migration.
- [Website Renewal Bill Reality Checker (India 2027)](${base}/tools/website-renewal-checker): Free tool comparing developer annual renewal quotes against published ₹899 .in domain, ₹1,499 .com domain, and ₹0 standard DV SSL benchmarks with printable slip.
- [UP Pharmacy Websites - Lucknow](${base}/start/pharmacy-website/lucknow): Own-domain .in retail & hospital pharmacy websites serving Gomti Nagar, Aliganj, Indira Nagar, and Chowk (Ghaziabad HQ, not FSDA-affiliated).
- [UP Pharmacy Websites - Amroha](${base}/start/pharmacy-website/amroha): Own-domain .in medical store & hospital QR websites serving Amroha, Gajraula, and Hasanpur (Ghaziabad HQ, not FSDA-affiliated).
- [UP Pharmacy Websites - Sonbhadra](${base}/start/pharmacy-website/sonbhadra): Rapid 24-48h own-domain .in pharmacy portals serving Robertsganj, Renukoot, and Obra (Ghaziabad HQ, not FSDA-affiliated).
- [UP Pharmacy Websites - Kanpur](${base}/start/pharmacy-website/kanpur): Own-domain .in retail & hospital pharmacy websites serving Swaroop Nagar, Kakadeo, and Civil Lines (Ghaziabad HQ, not FSDA-affiliated).
- [Start Your Project Guided Funnel](${base}/start): 3-step guided project estimator & onboarding funnel without popups.
- [Book a 45-Min Strategy Call](${base}/contact-us/call): Dedicated scheduling route for direct discovery & architecture calls.
- [About ${SITE_CONFIG.brandName}](${base}/about-us): Agency background, based in Ghaziabad (${SITE_CONFIG.udyamNumber}), founder Neeraj Kumar, and client ownership standards.
- [Contact & Discovery Booking](${base}/contact-us): Project brief submission, WhatsApp (${SITE_CONFIG.phoneDisplay}), email (${SITE_CONFIG.email}), and Cal.id scheduler.

## Service Onboarding Funnels
${serviceFunnelLines}

## Portfolio Categories & Verified Client/Demo Builds
${categoryLines}
${projectLines}

## Published Insights & NCR Playbooks
${blogLines}

## Legal, Billing & Compliance Policies
- [Privacy Policy](${base}/privacy-policy): DPDP & IT Act data handling, PCI-DSS gateway security, and Grievance Officer contact.
- [Terms & Conditions](${base}/terms-and-conditions): Service scope, INR milestone billing, client ad spend separation, IP ownership, and Ghaziabad/UP jurisdiction.
- [Refund & Cancellation Policy](${base}/refund-and-cancellation): Pre-kickoff cancellations, retainer notice period, and 5–7 working day refund SLA to original payment source.
- [Service Delivery Policy](${base}/service-delivery-policy): 100% digital delivery mode (no physical shipping), onboarding timeline, and milestone turnaround SLAs.
`;
}

/**
 * Generates flattened public Markdown compendium at /llms-full.txt for single-request LLM retrieval.
 */
export function buildLlmsFullMarkdown(): string {
  const base = SITE_CONFIG.domain;

  const servicesBlock = PUBLIC_SERVICES.map(
    (s) =>
      `### ${s.num}. ${s.name} - Starting ${s.startingPriceInr} (${s.billingModel} · Delivery: ${s.deliveryTimeline})\n- Dedicated Brief Funnel: ${base}/start/${s.slug}\n${s.summary}\n**Key Deliverables:** ${s.deliverables.join(' · ')}`
  ).join('\n\n');

  const projectsBlock = SHOWCASE_ITEMS.map(
    (p) =>
      `### ${p.name} (${p.kind.toUpperCase()} · ${p.categoryLabel})\n- Canonical Case Page: ${base}/projects/${p.id}\n- Build Similar Funnel: ${base}/start/demo/${p.id}\n- External Live Build: ${p.url}\n- Scope: ${p.recommendedService} (${p.startingPriceInr} · ${p.deliveryTimeline})\n- Summary: ${p.summary}\n- Highlights: ${p.highlights.join(' · ')}`
  ).join('\n\n');

  const faqBlock = PUBLIC_FAQS.map(
    (f) => `### Q: ${f.question}\n${f.answer}`
  ).join('\n\n');

  const articlesBlock = BLOG_POSTS.map((p) => {
    const sections = p.sections
      .map((sec) => {
        const parts = [`#### ${sec.heading}\n${sec.body}`];
        if (sec.paragraphs?.length) parts.push(sec.paragraphs.join('\n\n'));
        if (sec.bullets?.length) parts.push(sec.bullets.map((b) => `- ${b}`).join('\n'));
        if (sec.table) {
          const head = `| ${sec.table.headers.join(' | ')} |`;
          const sep = `|${sec.table.headers.map(() => '---').join('|')}|`;
          const rows = sec.table.rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
          parts.push(`${head}\n${sep}\n${rows}`);
        }
        if (sec.note) parts.push(`Note: ${sec.note}`);
        return parts.join('\n\n');
      })
      .join('\n\n');
    const faqs = p.faqs?.length
      ? `\n\n#### FAQs\n${p.faqs.map((f) => `- **${f.question}**: ${f.answer}`).join('\n')}`
      : '';
    return `### ${p.title}\n- URL: ${base}/blog/${p.slug}\n- Category: ${p.category} | Market: ${p.market} | Published: ${p.publishedDate}\n- Summary: ${p.lead}\n\n${sections}${faqs}\n\n**Key Takeaway:** ${p.takeaway}`;
  }).join('\n\n---\n\n');

  return `# ${SITE_CONFIG.brandName} - Official Public Knowledge Compendium

> Verified agency facts, legal registration details, INR service pricing catalog, live client & demo builds, Delhi NCR geographic coverage, compliance policies, and published playbooks.

## 1. Organization Entity & Verified Contact Facts
- **Brand & Legal Name:** ${SITE_CONFIG.legalName} (${SITE_CONFIG.entityType})
- **Founder & Strategist:** ${SITE_CONFIG.founderName}
- **Official Domain:** ${base}
- **MSME Registration (India):** ${SITE_CONFIG.udyamNumber}
- **Office Address:** ${SITE_CONFIG.address.full}
- **Primary Service Areas:** ${SITE_CONFIG.serviceCities.join(', ')}, pan-India, and global remote clients
- **Support & Inquiry Email:** ${SITE_CONFIG.email}
- **Phone / WhatsApp:** ${SITE_CONFIG.phoneDisplay} (${SITE_CONFIG.phoneE164})
- **Strategy Call Route:** ${base}/contact-us/call (${SITE_CONFIG.calBookingUrl})
- **Google Maps Profile:** ${SITE_CONFIG.googleMapsUrl}
- **Clutch Verified Profile:** ${SITE_CONFIG.clutchUrl}
- **GoodFirms Verified Profile:** ${SITE_CONFIG.goodfirmsUrl}

## 2. Services & Transparent INR Pricing
${servicesBlock}

## 3. Verified Client Builds & Live Interactive Demos
${projectsBlock}

## 4. Free Tools, Billing, Refund & Digital Delivery Summary
- **Free Tools Hub:** [Free Seller & Business ROI Calculators](${base}/tools) - No-login interactive utilities built for Indian sellers and growing sales teams.
- **Free Seller Tool (Flipkart):** [Flipkart Net Settlement Calculator](${base}/tools/flipkart-settlement-calculator) - Free Hinglish calculator (checked 26 Dec 2026) covering 0% commission below Rs 1,000 & all Fashion, Marketplace Fee, Customer Logistics Fee, 18% GST ITC, TCS 0.5%, TDS 0.1%, customer return & RTO loss, break-even price, reverse pricing, and WhatsApp/PDF export.
- **Free Seller Tool (Meesho):** [Meesho Profit Calculator](${base}/tools/meesho-profit-calculator) - Free Hinglish selling price & profit calculator (checked 27 Dec 2026) covering 0% commission, packing, ads, shipping, return buffer estimator, 100-order simulator, and A4 PDF slip.
- **Free Seller Tool (Label Cropper):** [Meesho & Flipkart Shipping Label Cropper](${base}/tools/meesho-label-cropper) - Free browser-only PDF cropper trimming A4 labels to 4x6 thermal sheets with optional invoice splitting and zero server upload.
- **Free Seller Tool (Amazon India):** [Amazon India Fee & Profit Calculator](${base}/tools/amazon-india-fee-calculator) - Free browser-only calculator (checked 01 Jan 2027) covering 0% referral under ₹1,000, editable closing & Easy Ship/FBA fees, 18% GST ITC, TCS/TDS, return buffer, and ₹999 vs ₹1,049 jump check.
- **Free Business Tool (ROI):** [CRM, Website & Shopify COD ROI Calculator](${base}/tools/roi-calculator) - Estimates lead leakage, CRM/website payback months, and COD RTO savings from user-entered numbers.
- **Free Utility (Pharmacy Counter QR):** [UP Pharmacy Counter QR & PvPI Standee Generator](${base}/tools/pharmacy-counter-qr-standee) - Browser-only A4/A5 English/Hindi printable counter poster with shop website QR and separate official CDSCO PvPI (1800-180-3024) graphic slot.
- **Free Utility (Pharmacy CSV Validator):** [Marg / Vyapar / Busy Stock CSV Validator](${base}/tools/pharmacy-stock-csv-validator) - Browser-only CSV/TSV auto-mapper, duplicate batch combiner, expiry & PTR > MRP checker, and clean CSV/JSON exporter.
- **Free Business Tool (AI Builder Cost):** [AI Website Credits & 3-Year INR Cost Calculator](${base}/tools/ai-website-cost-calculator) - Free 2027 INR + 18% GST (@ Rs 93/USD) browser-only calculator comparing 3-year costs of Lovable, v0+Vercel Pro, Google AI Studio, Antigravity, Wix, Durable, Hostinger AI, Framer, WordPress.com, and owned Next.js.
- **Free Business Tool (Fix vs Rebuild):** [Fix vs Rebuild Website Decision Calculator](${base}/tools/fix-vs-rebuild-calculator) - Free 8-question Hinglish triage scoring ₹6,999 Finishing Sprint vs ₹9,999 Starter vs ₹14,999 Full Rebuild vs 301 Migration.
- **Free Business Tool (Renewal Checker):** [Website Renewal Bill Reality Checker](${base}/tools/website-renewal-checker) - Compares developer annual quotes against ₹899 .in, ₹1,499 .com, and ₹0 DV SSL benchmarks with printable breakdown slip.
- **UP District Pharmacy Pages:** [Lucknow](${base}/start/pharmacy-website/lucknow), [Amroha](${base}/start/pharmacy-website/amroha), [Sonbhadra](${base}/start/pharmacy-website/sonbhadra), [Kanpur](${base}/start/pharmacy-website/kanpur) (from ₹4,999 retail / ₹9,999 hospital; not FSDA-affiliated).
- **Vertical & Tricity Service Pages:** [AI Website Rescue Hub (₹6,999–₹14,999)](${base}/start/ai-website-rescue), [UP Medical Store Website](${base}/start/medical-store-website) (₹4,999–₹14,999), [Hospital Pharmacy PTR/PTC/MRP Website](${base}/start/hospital-pharmacy-website) (₹9,999–₹14,999), [Pharmacy Referral Partner Program (15%)](${base}/partners/pharmacy-website-referral), [UP Pharmacy Website Template (Early Access, Planned ₹1,999)](${base}/templates/up-fsda-pharmacy-website), [Sample Marg CSV Download](${base}/downloads/sample-pharmacy-stock-marg.csv), [Chandigarh, Mohali & Panchkula Hub](${base}/locations/chandigarh) (remote from Ghaziabad HQ, no local address), [Panchkula Websites](${base}/locations/panchkula) (from ₹14,999), [Kharar & Sunny Enclave Websites](${base}/locations/kharar) (from ₹14,999), [Zirakpur Websites & CRM](${base}/locations/zirakpur) (from ₹14,999 / ₹25,000), [Patiala Websites & Shopify](${base}/locations/patiala) (from ₹14,999 / ₹24,999), [Meerut B2B & Export Websites](${base}/locations/meerut) (from ₹14,999), [Dehradun Schools, Stays & Pharma Websites](${base}/locations/dehradun) (from ₹14,999), [Ludhiana Shopify & B2B Portals](${base}/locations/ludhiana) (from ₹24,999 / ₹45,000+), [Tricity Real Estate WhatsApp CRM](${base}/solutions/real-estate-crm-tricity) (₹25,000 one-time), [Sports Goods Export Website India](${base}/solutions/sports-goods-export-website-india) (from ₹14,999), [Tricity Clinic & Dental Websites](${base}/solutions/clinic-dental-website-tricity) (from ₹14,999), [Immigration & IELTS Websites](${base}/start/immigration-consultant-website), [Coaching Institute Websites](${base}/start/coaching-institute-website), [Clinic & Dentist Websites](${base}/start/clinic-website).
- **Payment Terms:** Starter fixed packages (upfront/milestone); Custom builds 50% advance + 50% upon delivery; Monthly retainers billed per 30-day cycle with formal INR invoices.
- **Refund SLA:** Approved refunds processed back to original payment method within 5–7 working days ([Full Policy](${base}/refund-and-cancellation)).
- **Delivery Mode:** 100% digital delivery (staging links, code repositories, credentials & reports via email; zero physical shipping) ([Full Policy](${base}/service-delivery-policy)).

## 5. Frequently Asked Questions
${faqBlock}

## 6. Complete Published Insights & Playbooks
${articlesBlock}
`;
}
