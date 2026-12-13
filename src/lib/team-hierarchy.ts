import { SITE_CONFIG } from './site-config';

export interface LeadershipMember {
  id: string;
  tier: 'founder' | 'cofounder';
  name: string;
  role: string;
  title: string;
  status: 'active' | 'updating';
  image?: string;
  linkedin?: string;
  email?: string;
  phoneDisplay?: string;
  phoneE164?: string;
  location: string;
  owns: string[];
  bio: string;
}

export interface TeamSeat {
  id: string;
  name: string;
  role: string;
  focus: string;
  status: 'active' | 'updating';
  linkedin?: string;
  image?: string;
}

export interface TeamDivisionNode {
  code: string;
  name: string;
  leadRole: string;
  reportsTo: string;
  summary: string;
  seats: TeamSeat[];
}

export const EXECUTIVE_LEADERSHIP: LeadershipMember[] = [
  {
    id: 'neeraj-kumar',
    tier: 'founder',
    name: SITE_CONFIG.founderName,
    role: 'Founder & Managing Strategist',
    title: 'Architecture, Conversion & Growth Strategy',
    status: 'active',
    image: SITE_CONFIG.founderImage,
    linkedin: SITE_CONFIG.founderLinkedIn,
    email: SITE_CONFIG.grievanceEmail,
    phoneDisplay: SITE_CONFIG.callOnlyPhoneDisplay,
    phoneE164: SITE_CONFIG.callOnlyPhoneE164,
    location: 'Ghaziabad, Delhi NCR',
    owns: [
      'System & Funnel Architecture',
      'Technical SEO & GEO Positioning',
      'Paid Acquisition & Client Accountability',
    ],
    bio: 'Leads technical architecture, conversion strategy, and multi-channel growth execution across Delhi NCR and pan-India D2C, real estate, and B2B clients.',
  },
  {
    id: 'co-founder',
    tier: 'cofounder',
    name: 'Co-Founder · Ad Operations',
    role: 'Co-Founder · Paid Media & Ad Operations',
    title: 'Ad Operations Leadership',
    status: 'updating',
    location: 'Ghaziabad, Delhi NCR',
    owns: [
      'Meta & Google Ad Operations',
      'Creative Testing & Lead Filtering',
      'Daily CPL & ROAS Optimization',
    ],
    bio: 'Leads paid acquisition execution, ad operations, and daily campaign optimization across Meta and Google Ads.',
  },
];

export const TEAM_DIVISIONS: TeamDivisionNode[] = [
  {
    code: '01',
    name: 'Engineering & Systems',
    leadRole: 'Full-Stack & App Development Team',
    reportsTo: 'Founder',
    summary:
      'Builds Next.js web applications, MERN backends, mobile apps, and WhatsApp-first CRM pipelines with 100% client code ownership.',
    seats: [
      {
        id: 'mern-next-dev',
        name: 'MERN / Next.js Developer',
        role: 'Full-Stack Web Engineer',
        focus: 'Next.js App Router, MongoDB / PostgreSQL, REST APIs & Custom CRM Systems',
        status: 'updating',
      },
      {
        id: 'app-dev',
        name: 'App Developer',
        role: 'Mobile & Cross-Platform Engineer',
        focus: 'iOS / Android mobile apps, API integrations & production release builds',
        status: 'updating',
      },
    ],
  },
  {
    code: '02',
    name: 'E-Commerce, SEO & Maps',
    leadRole: 'Storefronts, Marketplaces & Organic Search Team',
    reportsTo: 'Founder',
    summary:
      'Launches Shopify storefronts, Amazon/Flipkart/Blinkit readiness, technical SEO/GEO, and Google Business Profile 3-Pack rankings.',
    seats: [
      {
        id: 'shopify-storefront-spec',
        name: 'Shopify & Storefront Specialist',
        role: 'E-Commerce Conversion & Checkout',
        focus: 'Prepaid UPI flows, COD RTO protection, product merchandising & GA4 tracking',
        status: 'updating',
      },
      {
        id: 'marketplace-spec',
        name: 'Marketplace & Catalog Specialist',
        role: 'Amazon, Flipkart & Blinkit Ops',
        focus: 'A+ content, Buy Box optimization & quick-commerce onboarding readiness',
        status: 'updating',
      },
      {
        id: 'seo-geo-lead',
        name: 'SEO & Google Maps Specialist',
        role: 'Organic Search & Local 3-Pack',
        focus: 'Schema graphs, entity alignment, GBP optimization & Bing/GSC indexing',
        status: 'updating',
      },
    ],
  },
  {
    code: '03',
    name: 'Ad Operations',
    leadRole: 'Performance Marketing Team',
    reportsTo: 'Co-Founder',
    summary:
      'Executes daily Meta Click-to-WhatsApp, Google Search, Reels creative testing, and conversion-tracked ad campaigns.',
    seats: [
      {
        id: 'perf-intern-1',
        name: 'Performance Marketing Intern 01',
        role: 'Paid Social & Creative Ops',
        focus: 'Meta Ads campaign setup, Reels creative testing & Click-to-WhatsApp funnels',
        status: 'updating',
      },
      {
        id: 'perf-intern-2',
        name: 'Performance Marketing Intern 02',
        role: 'Search Ads & Attribution Ops',
        focus: 'Google Ads keyword hygiene, UTM tracking & weekly CPL/ROAS reporting',
        status: 'updating',
      },
    ],
  },
];
