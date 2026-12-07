export interface CaseStudyMetric {
  label: string;
  before: string;
  after: string;
  period: string;
  source: string;
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
}

export interface GoogleMapsCaseStudy {
  slug: string;
  clientName: string;
  industry: string;
  city: string;
  mapsUrl: string;
  optimizedYear: string;
  servicesDelivered: string[];
  phoneApproved: boolean;
  clientConsent: boolean;
  summary: string;
  problem: string;
  actions: string[];
  metrics: CaseStudyMetric[];
  lessons: string[];
  faqs: CaseStudyFaq[];
  lastUpdated: string;
}

export const GOOGLE_MAPS_CASE_STUDIES: GoogleMapsCaseStudy[] = [
  {
    slug: 'fashion4rock',
    clientName: 'Fashion4rock',
    industry: 'Apparel & D2C Fashion',
    city: 'Delhi NCR',
    mapsUrl: 'https://share.google/I7sHv5TfShF7Ji7gy',
    optimizedYear: '2020',
    servicesDelivered: [
      'Primary & Secondary Category Alignment',
      'Full Services & Product Catalog Setup',
      'Business Description & Local NAP Consistency',
      'Profile Media, Posts & Q&A Structuring',
    ],
    phoneApproved: true,
    clientConsent: true,
    summary:
      'Vine B Digital completed full Google Business Profile optimization for Fashion4rock in 2020. Built around clean category alignment, complete service and catalog structure, and consistent entity details, the listing demonstrates long-term profile durability without risky keyword stuffing.',
    problem:
      'D2C and retail apparel brands often struggle to maintain consistent Google Maps entity signals over multiple years, especially when store categories, product lines, and contact details are left incomplete.',
    actions: [
      'Configured accurate primary and secondary Google Business Profile categories matching apparel and retail intent.',
      'Completed full GBP services and catalog setup with clean, non-spam descriptions.',
      'Standardized Name, Address, and Phone (NAP) consistency across the profile.',
      'Structured owner media, Q&A, and profile updates for long-term search durability.',
    ],
    metrics: [],
    lessons: [
      'Clean category selection and policy-compliant profile hygiene outlast short-term keyword-stuffing tricks.',
      'Keeping business details consistent from day one protects rankings across multi-year Google Maps updates.',
    ],
    faqs: [
      {
        question: 'When did Vine B Digital optimize the Fashion4rock Google Business Profile?',
        answer:
          'Vine B Digital completed full Google Business Profile optimization for Fashion4rock in 2020.',
      },
      {
        question: 'What services were completed on the Fashion4rock listing?',
        answer:
          'Full GBP setup and optimization including category alignment, services and catalog structuring, business description, NAP consistency, and profile hygiene.',
      },
      {
        question: 'Why are before/after 2020 GBP Insights metrics not shown?',
        answer:
          'Google Business Profile Performance data typically retains roughly 18 months of historical metrics, so unverified 2020 before/after numbers are omitted rather than guessed.',
      },
    ],
    lastUpdated: '2026-12-07',
  },
  {
    slug: 'skchevron',
    clientName: 'SK Chevron',
    industry: 'Architectural Glass Manufacturing & Exports',
    city: 'Delhi NCR',
    mapsUrl: 'https://share.google/wCKJznHFQLdkqcEWR',
    optimizedYear: '2025',
    servicesDelivered: [
      'Complete Google Business Profile Optimization',
      'Phone Number Verification & Approval',
      'B2B Manufacturing Category & Services Setup',
      'NAP & Website Entity Alignment',
    ],
    phoneApproved: true,
    clientConsent: true,
    summary:
      'In 2025, Vine B Digital completed end-to-end Google Business Profile optimization and phone number approval for SK Chevron, an architectural glass manufacturing and export business, aligning its Maps entity with its B2B industrial catalog.',
    problem:
      'B2B manufacturers frequently face unapproved or delayed phone number updates on Google Maps along with incomplete industrial service categories, blocking direct architect and distributor calls.',
    actions: [
      'Completed full Google Business Profile optimization tailored to architectural glass manufacturing and B2B export intent.',
      'Resolved and secured official Google approval for business phone numbers on the Maps listing.',
      'Structured B2B product and service descriptions aligned with the brand website.',
      'Verified Name, Address, Phone, and website URL parity for stronger entity trust.',
    ],
    metrics: [],
    lessons: [
      'For B2B manufacturers, getting official business phone numbers approved on GBP is critical before scaling Maps visibility.',
      'Aligning GBP categories with technical product terminology helps Google match high-intent distributor searches.',
    ],
    faqs: [
      {
        question: 'When was SK Chevron optimized on Google Maps?',
        answer: 'Vine B Digital completed full Google Business Profile optimization for SK Chevron in 2025.',
      },
      {
        question: 'Were business phone numbers approved on the SK Chevron listing?',
        answer:
          'Yes. Alongside full GBP optimization, the business phone numbers were verified and approved on Google Maps.',
      },
      {
        question: 'How does SK Chevron connect Google Maps with its B2B website?',
        answer:
          'The Maps listing uses consistent NAP and website entity signals aligned with its industrial glass catalog.',
      },
    ],
    lastUpdated: '2026-12-07',
  },
  {
    slug: 'bhumika-kitchen-center',
    clientName: 'M/S Bhumika Kitchen Center',
    industry: 'Kitchen Appliances & Home Store',
    city: 'Delhi NCR',
    mapsUrl: 'https://share.google/7v9cBl7OewRYFuPkE',
    optimizedYear: '2025',
    servicesDelivered: [
      'Full Google Business Profile Optimization',
      'Phone Number Verification & Approval',
      'Retail Category & Product Catalog Structuring',
      'Local Search & NAP Hygiene',
    ],
    phoneApproved: true,
    clientConsent: true,
    summary:
      'Vine B Digital completed full Google Business Profile optimization and phone number approval for M/S Bhumika Kitchen Center, ensuring local shoppers can discover the store, verify product categories, and call directly from Google Maps.',
    problem:
      'Local retail and appliance stores lose walk-in and phone inquiries when Google Maps phone numbers remain unapproved or when store categories and product offerings are missing.',
    actions: [
      'Completed end-to-end Google Business Profile optimization across categories, business description, and service areas.',
      'Secured Google Maps approval for official store phone numbers.',
      'Organized retail product and service listings for clearer local buyer discovery.',
      'Locked NAP consistency and clean profile hygiene.',
    ],
    metrics: [
      {
        label: 'Total GBP Interactions',
        before: '615 (Jul-Nov 2025 est. base)',
        after: '690 (+12.2% YoY)',
        period: 'Jul 2026 - Nov 2026',
        source: 'Google Business Profile Performance',
      },
      {
        label: 'Direct Phone Calls',
        before: '231 (Jul-Nov 2025 est. base)',
        after: '239 (+3.5% YoY)',
        period: 'Jul 2026 - Nov 2026',
        source: 'Google Business Profile Performance',
      },
      {
        label: 'Direction Requests',
        before: '381 (Jul-Nov 2025 est. base)',
        after: '440 (+15.5% YoY)',
        period: 'Jul 2026 - Nov 2026',
        source: 'Google Business Profile Performance',
      },
    ],
    lessons: [
      'Approved phone numbers and complete retail category tags directly remove friction for high-intent local buyers.',
      'Accurate profile completeness builds trust before a customer decides to call or request directions.',
    ],
    faqs: [
      {
        question: 'What optimization work did Vine B Digital complete for M/S Bhumika Kitchen Center?',
        answer:
          'Full Google Business Profile optimization including category alignment, retail listing setup, NAP hygiene, and official phone number approval on Google Maps.',
      },
      {
        question: 'Are the phone numbers live and approved on Google Maps?',
        answer:
          'Yes. Official business phone numbers were verified and approved as part of the optimization.',
      },
    ],
    lastUpdated: '2026-12-07',
  },
  {
    slug: 'gauraa-creation',
    clientName: 'Gauraa Creation',
    industry: 'Candle Manufacturing',
    city: 'Ghaziabad',
    mapsUrl: 'https://share.google/SQm0FPaG8SdUpSwIg',
    optimizedYear: '2025',
    servicesDelivered: [
      'Full Google Business Profile Optimization',
      'Phone Number Verification & Approval',
      'Ghaziabad Manufacturing Category & Catalog Setup',
      'Local Entity & NAP Consistency',
    ],
    phoneApproved: true,
    clientConsent: true,
    summary:
      'Vine B Digital completed full Google Business Profile optimization and phone number approval for Gauraa Creation, a candle manufacturing business in Ghaziabad, establishing clear local category relevance and direct inquiry readiness on Google Maps.',
    problem:
      'Local manufacturers in Ghaziabad often struggle with unverified phone edits and incomplete manufacturing categories on Google Maps, making it harder for wholesale and retail buyers to reach them.',
    actions: [
      'Completed full Google Business Profile optimization for candle manufacturing in Ghaziabad.',
      'Secured approval for official business phone numbers on the Google Maps listing.',
      'Structured business description, product categories, and service-area signals.',
      'Aligned NAP details for consistent local search indexing.',
    ],
    metrics: [
      {
        label: 'Direction Requests',
        before: 'Baseline setup',
        after: '202 direction requests',
        period: 'Jul 2026 - Nov 2026',
        source: 'Google Business Profile Performance',
      },
      {
        label: 'Direct Phone Calls',
        before: 'Baseline setup',
        after: '8 profile calls',
        period: 'Jul 2026 - Sept 2026',
        source: 'Google Business Profile Performance',
      },
    ],
    lessons: [
      'Manufacturing profiles in Ghaziabad benefit from precise category selection paired with approved direct phone numbers.',
      'Clean local entity setup avoids profile suspensions while supporting wholesale and local discovery.',
    ],
    faqs: [
      {
        question: 'Where is Gauraa Creation located and what does the business do?',
        answer:
          'Gauraa Creation is a candle manufacturing business based in Ghaziabad.',
      },
      {
        question: 'What did Vine B Digital optimize for Gauraa Creation on Google Maps?',
        answer:
          'Full Google Business Profile optimization including manufacturing category alignment, catalog and description setup, NAP hygiene, and official phone number approval.',
      },
    ],
    lastUpdated: '2026-12-07',
  },
];

export function getCaseStudyBySlug(slug: string): GoogleMapsCaseStudy | undefined {
  return GOOGLE_MAPS_CASE_STUDIES.find((c) => c.slug === slug && c.clientConsent);
}
