export type DemoCategory =
  | 'ecommerce'
  | 'business'
  | 'realestate'
  | 'travel'
  | 'growth-tools';

export interface ShowcaseItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  kind: 'Live Client' | 'Interactive Demo';
  category: DemoCategory;
  categoryLabel: string;
  industry: string;
  location: string;
  summary: string;
  highlights: string[];
  recommendedService: string;
  startingPriceInr: string;
  deliveryTimeline: string;
  /** False only when remote site explicitly sends X-Frame-Options: DENY */
  canEmbed: boolean;
}

export const SHOWCASE_CATEGORIES: { id: 'all' | DemoCategory; label: string }[] = [
  { id: 'all', label: 'All Work & Demos' },
  { id: 'ecommerce', label: 'E-Commerce & Stores' },
  { id: 'business', label: 'Business & Institutions' },
  { id: 'realestate', label: 'Real Estate' },
  { id: 'travel', label: 'Travel & Hospitality' },
  { id: 'growth-tools', label: 'Lead Tools & Funnels' },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'makhana',
    name: 'Ham Makhana',
    domain: 'makhana-vineb.vercel.app',
    url: 'https://makhana-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & D2C',
    industry: 'Mithila Makhana & D2C Food Brands',
    location: 'Bihar · Pan-India D2C',
    summary:
      'WhatsApp-first makhana selling website demo featuring Mithila 6-suta harvest storytelling, flavour & pack selector (Classic Salted, Family Pack), sticky order bar, direct WhatsApp checkout, and Pay Online flow.',
    highlights: [
      'Flavour & Pack Selector with Instant WhatsApp Order Pre-Fill',
      'Sticky Conversion Bar with COD, Free Delivery & 7-Day Guarantee',
      'Online Checkout + Mithila GI-Tag Trust Storytelling',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–10 Business Days',
    canEmbed: true,
  },
  {
    id: 'skchevron',
    name: 'SK Chevron',
    domain: 'www.skchevron.com',
    url: 'https://www.skchevron.com',
    kind: 'Live Client',
    category: 'business',
    categoryLabel: 'Business & B2B',
    industry: 'Architectural Glass Manufacturing & Exports',
    location: 'Delhi NCR · Global Exports',
    summary:
      'B2B industrial product catalog for EVA, PVB & SGP glass lamination interlayers, Switchable Smart PDLC films, and architectural mesh inserts, built to convert architect and distributor inquiries.',
    highlights: [
      'Technical SKU & Interlayer Product Catalog',
      'Direct Sales Quotation & Technical Support Flow',
      'Global Export Brand Positioning',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–14 Business Days',
    canEmbed: true,
  },
  {
    id: 'cuberro',
    name: 'Cuberro UK',
    domain: 'cuberro.com',
    url: 'https://cuberro.com',
    kind: 'Live Client',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & D2C',
    industry: 'Baby Gear, Pushchairs & Nursery E-Commerce',
    location: 'United Kingdom · D2C Store',
    summary:
      'International baby gear and nursery storefront featuring curated pushchairs, car seats, furniture, and baby essentials arranged in clean category flows for high-intent parents.',
    highlights: [
      'Structured Multi-Category Baby Gear Storefront',
      'Clean Product Discovery & Mobile Cart UX',
      'Conversion-Focused Category Navigation',
    ],
    recommendedService: 'Shopify & E-Commerce Development',
    startingPriceInr: '₹24,999',
    deliveryTimeline: '2–4 Weeks',
    canEmbed: true,
  },
  {
    id: 'dutiheritage',
    name: 'Duti Heritage',
    domain: 'dutiheritage.co.in',
    url: 'https://dutiheritage.co.in',
    kind: 'Live Client',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & D2C',
    industry: 'Women’s Ethnic & Fusion Apparel',
    location: 'Gurugram, Delhi NCR',
    summary:
      'Pan-India online apparel storefront for cotton suit sets, kurtis, co-ord sets, and festive anarkalis tailored around mobile shopping speed and instant WhatsApp order support.',
    highlights: [
      'Curated Cotton Suits, Kurtis & Festive Collections',
      '48–72h Dispatch & Exchange Policy Flows',
      'Mobile-First Catalog & Order Experience',
    ],
    recommendedService: 'Shopify & E-Commerce Development',
    startingPriceInr: '₹24,999',
    deliveryTimeline: '2–4 Weeks',
    canEmbed: false,
  },
  {
    id: 'realestate',
    name: 'Mara Kessler Real Estate',
    domain: 'realestate-vineb.vercel.app',
    url: 'https://realestate-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'realestate',
    categoryLabel: 'Real Estate',
    industry: 'Independent Real Estate & Property Showings',
    location: 'Residential Brokerage Architecture',
    summary:
      'Editorial property showcase engineered for luxury listings, neighborhood guides, property valuation capture, and direct private showing requests.',
    highlights: [
      'Active Listing Directory & Filterable Homes',
      'Home Valuation & Seller Appraisal Capture',
      'Private Showing Booking Funnel',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–14 Business Days',
    canEmbed: true,
  },
  {
    id: 'ethnicstore',
    name: 'Vastra Studio',
    domain: 'ethnicstore-vineb.vercel.app',
    url: 'https://ethnicstore-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & D2C',
    industry: 'Modern Indian Handloom & Bridal Luxury',
    location: 'Ethnic D2C Concept',
    summary:
      'High-craft Indian luxury e-commerce showcase for Banarasi sarees, bridal lehengas, kurta sets, and artisan craftsmanship with rich fabric storytelling.',
    highlights: [
      'Artisan Heritage & Lookbook Storytelling',
      'Men’s & Bridal Ethnic Collection Structure',
      'High-Ticket Product Merchandising',
    ],
    recommendedService: 'Shopify & E-Commerce Development',
    startingPriceInr: '₹24,999',
    deliveryTimeline: '2–4 Weeks',
    canEmbed: true,
  },
  {
    id: 'fashion4rock',
    name: 'fashion4rock',
    domain: 'fashion4rock-vineb.vercel.app',
    url: 'https://fashion4rock-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & D2C',
    industry: 'Small-Run Leather, Denim & Silver D2C',
    location: 'Social-First Apparel Store',
    summary:
      'Editorial film-inspired D2C fashion store turning short-form Instagram reels traffic into instant product shoppable drops for jackets, denim, and silver.',
    highlights: [
      'Shop-The-Reel Visual Merchandising',
      'Clean Drop-Focused Product Grid',
      'Mobile Social Ad Landing Speed',
    ],
    recommendedService: 'Shopify & E-Commerce Development',
    startingPriceInr: '₹24,999',
    deliveryTimeline: '2–4 Weeks',
    canEmbed: true,
  },
  {
    id: 'mall',
    name: 'Vine B Digital Mall',
    domain: 'mall-vineb.vercel.app',
    url: 'https://mall-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & D2C',
    industry: 'Lifestyle Destination, Brands, Dining & Events',
    location: 'Ghaziabad Commercial Concept',
    summary:
      'Large-format commercial destination experience showcasing 120+ retail brands, cinema, dining directories, floor navigation, and event calendars.',
    highlights: [
      'Interactive Store, Dining & Multiplex Directory',
      'Local Event & Timing Highlight Architecture',
      'Commercial High-Footfall Experience',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–14 Business Days',
    canEmbed: true,
  },
  {
    id: 'maakaliproperties',
    name: 'Maa Kali Property Solution',
    domain: 'maakaliproperties-vineb.vercel.app',
    url: 'https://maakaliproperties-vineb.vercel.app',
    kind: 'Live Client',
    category: 'realestate',
    categoryLabel: 'Real Estate',
    industry: 'Crossings Republik & NH-24 Real Estate Advisory, Ghaziabad',
    location: 'Crossings Republik, Ghaziabad',
    summary:
      'Full-stack real estate decision platform for Crossings Republik & NH-24, Ghaziabad, featuring UP RERA & 12-year legal pre-checks, 3-property side-by-side comparison, UP Stamp Duty calculator, per-unit EMI sliders, and responsive mobile shortlisting.',
    highlights: [
      'Shareable Unit Pages with Room Dimensions & Transit Matrix',
      '3-Unit Side-by-Side Comparison & UP Stamp Duty Calculator',
      '12-Yr Title/NOC Legal Check & Off-Market Query Fallback',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹25,000',
    deliveryTimeline: '2–3 Weeks',
    canEmbed: true,
  },
  {
    id: 'greenhomes',
    name: 'Green Homes',
    domain: 'greenhomes-vineb.vercel.app',
    url: 'https://greenhomes-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'realestate',
    categoryLabel: 'Real Estate',
    industry: 'Editorial Private Estate Advisory (₹14,999 Tier Showcase)',
    location: 'Delhi NCR · Ghaziabad',
    summary:
      'Reference ₹14,999 real estate website build featuring an editorial Private Estate Monograph aesthetic (#FBF9F5 ivory & #0F291E forest green), architectural property dossiers, carpet efficiency metrics, and legal due diligence layout.',
    highlights: [
      'Editorial Monograph Design (#FBF9F5 & #0F291E Trust Palette)',
      'Architectural Property Dossiers & Carpet Efficiency Metrics',
      'Legal Due Diligence Overview & Fast ₹14,999 Launch Scope',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–10 Business Days',
    canEmbed: true,
  },
  {
    id: 'tourtravel',
    name: 'Safarnama Journeys',
    domain: 'tourtravel-vineb.vercel.app',
    url: 'https://tourtravel-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'travel',
    categoryLabel: 'Travel & Hospitality',
    industry: 'Bespoke Indian & International Holidays',
    location: 'Boutique Travel Agency',
    summary:
      'Curated holiday and itinerary builder built for travel agencies, highlighting bespoke stays, destination packages, and direct trip inquiry forms.',
    highlights: [
      'Curated Itinerary & Destination Packages',
      'Custom Holiday Quotation Lead Funnel',
      'Editorial Visual Destination Cards',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–14 Business Days',
    canEmbed: true,
  },
  {
    id: 'school',
    name: 'Evergreen Academy',
    domain: 'school-vineb.vercel.app',
    url: 'https://school-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'business',
    categoryLabel: 'Business & Institutions',
    industry: 'K-12 CBSE School & Admissions Portal',
    location: 'New Delhi Institutional Model',
    summary:
      'Clean institutional school website showcasing academic results, campus facilities, faculty heritage, and frictionless admissions inquiry capture for parents.',
    highlights: [
      'Structured Admissions Enquiry Funnel',
      'Academic Results & Campus Trust Signals',
      'Parent-Friendly Information Architecture',
    ],
    recommendedService: 'Website Development',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–14 Business Days',
    canEmbed: true,
  },
  {
    id: 'neoxagency',
    name: 'Neox Studio',
    domain: 'neoxagency-vineb.vercel.app',
    url: 'https://neoxagency-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'growth-tools',
    categoryLabel: 'Lead Tools & Funnels',
    industry: 'High-Conversion Funnel & Landing Architecture',
    location: 'B2B Conversion Concept',
    summary:
      'Minimalist, conversion-engineered service landing architecture built for rapid launch sprints, sharp value propositions, and booked discovery calls.',
    highlights: [
      'Frictionless Discovery Call Conversion Flow',
      'Sharp Offer Clarity Above the Fold',
      'High-Contrast Editorial Typography',
    ],
    recommendedService: 'Sales Funnels & Lead Automation',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–10 Business Days',
    canEmbed: true,
  },
  {
    id: 'leadfind',
    name: 'LeadFind',
    domain: 'leadfind-vineb.vercel.app',
    url: 'https://leadfind-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'growth-tools',
    categoryLabel: 'Lead Tools & Funnels',
    industry: 'Local Business Gap Audit & Outreach',
    location: 'Delhi NCR Growth Tool',
    summary:
      'Local SEO and website gap-discovery interface identifying missing Google Business Profile details, speed issues, and outreach-ready prospects.',
    highlights: [
      'Google Business Profile & Website Gap Audit',
      'Custom Prospect Pitch Generator',
      'Structured Local Lead Export',
    ],
    recommendedService: 'Google Business Profile (GMB) & Local Pack',
    startingPriceInr: '₹9,999',
    deliveryTimeline: '7 Days Setup · Monthly',
    canEmbed: true,
  },
  {
    id: 'leadgenius',
    name: 'LeadGenius',
    domain: 'leadgenius-vineb.vercel.app',
    url: 'https://leadgenius-vineb.vercel.app',
    kind: 'Interactive Demo',
    category: 'growth-tools',
    categoryLabel: 'Lead Tools & Funnels',
    industry: 'B2B Lead Extraction & Prospecting Utility',
    location: 'SaaS Product Funnel',
    summary:
      'Direct SaaS landing funnel engineered for software suites targeting Indian B2B sales teams across Google Maps, IndiaMART, and directory channels.',
    highlights: [
      'Direct Product Offer & Pricing Clarity',
      'Structured Feature Breakdown Matrix',
      'Immediate Checkout & License Funnel',
    ],
    recommendedService: 'Sales Funnels & Lead Automation',
    startingPriceInr: '₹14,999',
    deliveryTimeline: '7–10 Business Days',
    canEmbed: true,
  },
];

export function getShowcaseByService(serviceName: string): ShowcaseItem[] {
  const normalized = serviceName.toLowerCase();
  if (normalized.includes('shopify') || normalized.includes('e-commerce')) {
    return SHOWCASE_ITEMS.filter((d) => d.category === 'ecommerce');
  }
  if (normalized.includes('amazon') || normalized.includes('flipkart')) {
    return SHOWCASE_ITEMS.filter((d) => ['cuberro', 'dutiheritage', 'fashion4rock'].includes(d.id));
  }
  if (normalized.includes('seo') || normalized.includes('google business') || normalized.includes('gmb')) {
    return SHOWCASE_ITEMS.filter((d) => ['leadfind', 'skchevron', 'school', 'mall'].includes(d.id));
  }
  if (normalized.includes('performance marketing') || normalized.includes('ads')) {
    return SHOWCASE_ITEMS.filter((d) => ['dutiheritage', 'cuberro', 'fashion4rock', 'tourtravel'].includes(d.id));
  }
  if (normalized.includes('funnel') || normalized.includes('automation') || normalized.includes('crm') || normalized.includes('web app') || normalized.includes('system design')) {
    return SHOWCASE_ITEMS.filter((d) => ['leadgenius', 'leadfind', 'neoxagency', 'maakaliproperties', 'realestate'].includes(d.id));
  }
  return SHOWCASE_ITEMS.filter((d) => ['maakaliproperties', 'greenhomes', 'skchevron', 'realestate', 'school', 'tourtravel', 'mall'].includes(d.id));
}
