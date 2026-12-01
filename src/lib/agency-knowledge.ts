import { SITE_CONFIG } from './site-config';
import { BLOG_POSTS } from './blog-posts';

export interface PublicServiceItem {
  num: string;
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
    name: 'Google Business Profile (GMB) & Local Pack',
    startingPriceInr: '₹9,999',
    startingPriceNumeric: 9999,
    billingModel: 'Monthly Retainer',
    deliveryTimeline: '7 Days Setup · Monthly',
    summary:
      'Built for local businesses across Ghaziabad, Noida, Gurugram, New Delhi & Faridabad—turning Google Maps searches into direct phone calls, direction clicks, and walk-in customers.',
    deliverables: [
      'Primary/Secondary Category Optimization',
      'Customer Review Growth Workflows',
      'Weekly Map Posts & Service Catalogs',
      'Local NCR Directory & NAP Citations',
    ],
  },
  {
    num: '05',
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
    name: 'Amazon & Flipkart Seller Management',
    startingPriceInr: '₹9,999',
    startingPriceNumeric: 9999,
    billingModel: 'Monthly Retainer',
    deliveryTimeline: '5 Days Catalog Audit · Monthly',
    summary:
      'End-to-end marketplace growth for Indian sellers across Amazon India and Flipkart—improving organic catalog ranking, A+ detail pages, and profitable sponsored product ads.',
    deliverables: [
      'Keyword-Indexed Product Titles & Bullets',
      'A+ Brand Story & Visual Graphics',
      'Amazon PPC & Flipkart Ads ACOS Control',
      'Inventory & Buy Box Health Monitoring',
    ],
  },
  {
    num: '07',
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
];

export const PUBLIC_FAQS = [
  {
    question: 'What core services does Vine B Digital provide?',
    answer:
      'We specialize in Custom Website Development, Shopify & E-Commerce Storefronts, Search Engine Optimization (SEO), Google Business Profile (GMB / Local Maps), Performance Marketing (Google & Meta Ads), Amazon & Flipkart Seller Management, and Sales Funnels & Lead Automation.',
  },
  {
    question: 'What are your pricing packages and billing terms?',
    answer:
      'Starter Website Development projects start from ₹14,999 (one-time), Shopify & E-Commerce storefronts from ₹24,999, SEO / Google Business Profile retainers from ₹9,999/month, and Performance Marketing management from ₹12,000/month. Custom enterprise scopes are quoted clearly in INR before work begins. As an MSME-registered sole proprietorship (Non-GST), we issue clear digital invoices with no hidden tax surprises.',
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
      'Yes. Vine B Digital (Sole Proprietorship of Neeraj Kumar · UDYAM-UP-29-0208780) is headquartered in Ghaziabad (Patel Nagar 2nd, UP 201001) and serves clinics, D2C brands, real estate groups, manufacturers, and B2B companies across Delhi NCR and pan-India.',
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

  return `# ${SITE_CONFIG.brandName}

> ${SITE_CONFIG.brandName} (${base}) is a Delhi NCR and Ghaziabad website development, e-commerce, SEO, Google Business Profile, and performance marketing agency helping Indian & global brands convert online traffic into measurable leads and sales.

- **Legal Entity:** ${SITE_CONFIG.legalName} (${SITE_CONFIG.entityType})
- **Proprietor / Founder:** ${SITE_CONFIG.founderName}
- **MSME Registration:** ${SITE_CONFIG.udyamNumber}

## Full Machine-Readable Knowledge Companion
- [Full Content Compendium (llms-full.txt)](${base}/llms-full.txt): Complete Markdown knowledge file containing agency profile, INR pricing packages, deliverables, Delhi NCR markets, verified FAQs, and full text of published playbooks.
- [RSS Insights Feed (feed.xml)](${base}/feed.xml): Syndicated XML feed of latest playbooks and guides.

## Core Agency Pages & Transparent Pricing
- [Home & Capabilities Overview](${base}/): Overview of ${SITE_CONFIG.brandName}, website development, SEO, e-commerce, ads, NCR coverage, and 45-minute strategy call booking.
- [Services & INR Pricing Packages](${base}/our-services): Transparent INR catalog—Website Development (from ₹14,999), E-Commerce & Shopify (from ₹24,999), SEO & GMB Retainers (from ₹9,999/mo), Performance Ads Management (from ₹12,000/mo), Marketplace Growth, and Sales Funnels.
- [Selected Work & Capabilities](${base}/projects): Showcase of business websites, e-commerce storefronts, analytics portals, and brand creative systems.
- [About ${SITE_CONFIG.brandName}](${base}/about-us): Studio background, Ghaziabad NCR headquarters (${SITE_CONFIG.udyamNumber}), proprietor Neeraj Kumar, and client ownership standards.
- [Contact & Discovery Booking](${base}/contact-us): Project brief submission, WhatsApp (${SITE_CONFIG.phoneDisplay}), Call-Only Desk (${SITE_CONFIG.callOnlyPhoneDisplay}), emails (${SITE_CONFIG.email}, ${SITE_CONFIG.grievanceEmail}), and Cal.id scheduler.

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
      `### ${s.num}. ${s.name} — Starting ${s.startingPriceInr} (${s.billingModel} · Delivery: ${s.deliveryTimeline})\n${s.summary}\n**Key Deliverables:** ${s.deliverables.join(' · ')}`
  ).join('\n\n');

  const faqBlock = PUBLIC_FAQS.map(
    (f) => `### Q: ${f.question}\n${f.answer}`
  ).join('\n\n');

  const articlesBlock = BLOG_POSTS.map((p) => {
    const sections = p.sections.map((sec) => `#### ${sec.heading}\n${sec.body}`).join('\n\n');
    return `### ${p.title}\n- URL: ${base}/blog/${p.slug}\n- Category: ${p.category} | Market: ${p.market} | Published: ${p.publishedDate}\n- Summary: ${p.lead}\n\n${sections}\n\n**Key Takeaway:** ${p.takeaway}`;
  }).join('\n\n---\n\n');

  return `# ${SITE_CONFIG.brandName} — Official Public Knowledge Compendium

> Verified agency facts, legal registration details, INR service pricing catalog, Delhi NCR geographic coverage, compliance policies, and published playbooks.

## 1. Organization Entity & Verified Contact Facts
- **Brand & Legal Name:** ${SITE_CONFIG.legalName} (${SITE_CONFIG.entityType})
- **Proprietor / Founder:** ${SITE_CONFIG.founderName}
- **Official Domain:** ${base}
- **MSME Registration (India):** ${SITE_CONFIG.udyamNumber}
- **Headquarters Address:** ${SITE_CONFIG.address.full}
- **Primary Service Areas:** ${SITE_CONFIG.serviceCities.join(', ')}, pan-India, and global remote clients
- **Support & Inquiry Email:** ${SITE_CONFIG.email}
- **Founder / Grievance Email:** ${SITE_CONFIG.grievanceEmail}
- **Sales Phone / WhatsApp:** ${SITE_CONFIG.phoneDisplay} (${SITE_CONFIG.phoneE164})
- **Founder Direct Phone (Call Only):** ${SITE_CONFIG.callOnlyPhoneDisplay} (${SITE_CONFIG.callOnlyPhoneE164})
- **45-Min Strategy Call Booking:** ${SITE_CONFIG.calBookingUrl}
- **Google Maps Profile:** ${SITE_CONFIG.googleMapsUrl}

## 2. Services & Transparent INR Pricing
${servicesBlock}

## 3. Billing, Refund & Digital Delivery Summary
- **Payment Terms:** Starter fixed packages (upfront/milestone); Custom builds 50% advance + 50% upon delivery; Monthly retainers billed per 30-day cycle (Non-GST MSME billing).
- **Refund SLA:** Approved refunds processed back to original payment method within 5–7 working days ([Full Policy](${base}/refund-and-cancellation)).
- **Delivery Mode:** 100% digital delivery (staging links, code repositories, credentials & reports via email; zero physical shipping) ([Full Policy](${base}/service-delivery-policy)).

## 4. Frequently Asked Questions
${faqBlock}

## 5. Complete Published Insights & Playbooks
${articlesBlock}
`;
}
