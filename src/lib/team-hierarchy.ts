import { SITE_CONFIG } from './site-config';

export interface LeadershipMember {
  id: string;
  tier: 'founder';
  name: string;
  role: string;
  title: string;
  status: 'active';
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
  summary: string;
}

/**
 * Honest founder-led studio structure (2-9 core specialists model),
 * matching live Clutch, GoodFirms, and TechBehemoths profiles with zero placeholder seats.
 */
export const EXECUTIVE_LEADERSHIP: LeadershipMember[] = [
  {
    id: 'neeraj-kumar',
    tier: 'founder',
    name: SITE_CONFIG.founderName,
    role: 'Founder & Lead Strategist',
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
      'Client Scoping, QA & Delivery Accountability',
    ],
    bio: 'Directly scopes and oversees web engineering, Shopify builds, WhatsApp CRM pipelines, SEO, and paid media execution across Delhi NCR and pan-India clients.',
  },
];

export const TEAM_DIVISIONS: TeamDivisionNode[] = [
  {
    code: '01',
    name: 'Engineering & Systems Pod',
    summary:
      'Next.js App Router storefronts, custom WhatsApp Lead CRMs, PostgreSQL portals, and mobile apps shipped with 100% client Git and domain ownership.',
  },
  {
    code: '02',
    name: 'E-Commerce, SEO & Maps Pod',
    summary:
      'Shopify D2C checkouts (prepaid UPI + COD verification), Amazon/Flipkart/Meesho readiness, technical SEO/GEO, and compliant Google Business Profile work.',
  },
  {
    code: '03',
    name: 'Paid Media & Attribution Pod',
    summary:
      'Meta Click-to-WhatsApp, Google Search campaigns, creative iteration, and clean GA4/CAPI lead attribution focused on booked calls and real bank payouts.',
  },
];
