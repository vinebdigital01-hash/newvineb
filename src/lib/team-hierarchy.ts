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

export interface TeamDivisionNode {
  code: string;
  name: string;
  leadRole: string;
  reportsTo: string;
  summary: string;
  roles: {
    title: string;
    scope: string;
  }[];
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
    name: 'Co-Founder & Operations Partner',
    role: 'Co-Founder · Delivery & Client Operations',
    title: 'Profile & LinkedIn Updating Soon',
    status: 'updating',
    location: 'Ghaziabad, Delhi NCR',
    owns: [
      'Sprint Delivery & QA Governance',
      'Account Operations & Onboarding',
      'Cross-Division Resource Planning',
    ],
    bio: 'Oversees project delivery timelines, client onboarding workflows, and cross-functional QA across web engineering and growth sprints.',
  },
];

export const TEAM_DIVISIONS: TeamDivisionNode[] = [
  {
    code: '01',
    name: 'Engineering & Systems',
    leadRole: 'Technical Lead & Full-Stack Pod',
    reportsTo: 'Founder & Co-Founder',
    summary:
      'Builds Next.js web applications, custom CRM pipelines, and WhatsApp-first lead workflows with clean code ownership.',
    roles: [
      {
        title: 'Next.js & Full-Stack Engineers',
        scope: 'App Router builds, TypeScript APIs, PostgreSQL / CRM backends',
      },
      {
        title: 'UI / Frontend & Motion Specialists',
        scope: 'Mobile-first Core Web Vitals, interactive funnels, accessible DOM',
      },
      {
        title: 'QA & Deployment Ops',
        scope: 'Staging checks, Vercel CI/CD, DNS/SSL & zero-downtime handovers',
      },
    ],
  },
  {
    code: '02',
    name: 'E-Commerce & Marketplaces',
    leadRole: 'Commerce & Catalog Pod',
    reportsTo: 'Founder & Co-Founder',
    summary:
      'Launches high-converting Shopify storefronts alongside Amazon, Flipkart, Meesho, and quick-commerce readiness.',
    roles: [
      {
        title: 'Shopify & Storefront Builders',
        scope: 'Prepaid UPI checkout, COD RTO filters, product merchandising UX',
      },
      {
        title: 'Marketplace & Catalog Specialists',
        scope: 'A+ content, Buy Box optimization, Blinkit/Zepto document readiness',
      },
      {
        title: 'Conversion & Tracking Setup',
        scope: 'GA4 e-commerce events, Meta CAPI & Google Enhanced Conversions',
      },
    ],
  },
  {
    code: '03',
    name: 'Search, Maps & Paid Media',
    leadRole: 'SEO, Local Pack & Acquisition Pod',
    reportsTo: 'Founder & Co-Founder',
    summary:
      'Drives measurable inbound demand via Google Business Profile 3-Pack, technical SEO/GEO, and ROI-tracked ads.',
    roles: [
      {
        title: 'Technical SEO & GEO Strategists',
        scope: 'Schema graphs, entity alignment, AI search & Bing/GSC indexing',
      },
      {
        title: 'Local SEO & GBP Specialists',
        scope: 'Google Maps category/NAP optimization, review velocity & local citations',
      },
      {
        title: 'Performance Media Buyers',
        scope: 'Meta Click-to-WhatsApp, Google Search & lead-quality filtering',
      },
    ],
  },
];
