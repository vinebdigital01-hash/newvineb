/**
 * Centralized verified configuration for Vine B Digital (vinebdigital.com).
 * Keeps NAP (Name, Address, Phone), booking URLs, and NCR targeting consistent.
 */

export const SITE_CONFIG = {
  brandName: 'Vine B Digital',
  legalName: 'Vine B Digital',
  entityType: 'MSME Registered Agency',
  founderName: 'Neeraj Kumar',
  founderLinkedIn: 'https://in.linkedin.com/in/neeraj791',
  founderImage: '/images/team/neeraj-kumar.jpg',
  udyamNumber: 'UDYAM-UP-29-0208780',
  domain: 'https://vinebdigital.com',
  email: 'hello@vinebdigital.com',
  grievanceEmail: 'neeraj@vinebdigital.com',
  backupEmail: 'vinebdigital01@gmail.com',
  phoneDisplay: '+91 97174 66626',
  phoneE164: '+919717466626',
  callOnlyPhoneDisplay: '+91 82875 78025',
  callOnlyPhoneE164: '+918287578025',
  whatsappDigits: '919717466626',
  calBookingUrl: 'https://cal.id/vinebdigital/strategy-call?duration=45',
  googleMapsUrl: 'https://share.google/BS5FOCbvrkhPYmqea',
  clutchUrl: 'https://clutch.co/profile/vine-b-digital',
  goodfirmsUrl: 'https://www.goodfirms.co/company/vine-b-digital',
  sameAs: [
    'https://clutch.co/profile/vine-b-digital',
    'https://www.goodfirms.co/company/vine-b-digital',
    'https://themanifest.com/company/vine-b-digital-0',
    'https://techbehemoths.com/company/vine-b-digital',
    'https://in.linkedin.com/company/vinebdigital',
    'https://www.instagram.com/vinebdigital/',
    'https://www.facebook.com/people/Vinebdigital',
    'https://www.pinterest.com/vinebdigital/',
  ],
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Ravidas+Nagar,+Patel+Nagar+2nd,+Ghaziabad,+Uttar+Pradesh+201001&output=embed',
  address: {
    street: 'G, Ravidas Nagar, Patel Nagar 2nd, Patel Nagar',
    city: 'Ghaziabad',
    state: 'Uttar Pradesh',
    postalCode: '201001',
    country: 'IN',
    full: 'G, Ravidas Nagar, Patel Nagar 2nd, Patel Nagar, Ghaziabad, UP 201001',
    coordinates: {
      lat: 28.6692,
      lng: 77.4538,
    },
  },
  serviceCities: [
    'Ghaziabad',
    'Noida',
    'New Delhi',
    'Gurugram',
    'Faridabad',
    'Greater Noida',
    'Chandigarh',
    'Mohali',
    'Panchkula',
    'Kharar',
    'Zirakpur',
    'Patiala',
    'Meerut',
    'Dehradun',
    'Ludhiana',
  ],
  measurementId: 'G-S0KSWJM8X1',
} as const;

export const REVIEW_PLATFORMS = [
  {
    id: 'google',
    label: 'Google Business Profile',
    shortLabel: 'Google',
    href: SITE_CONFIG.googleMapsUrl,
    hint: 'Helps local Delhi NCR businesses find us on Maps',
  },
  {
    id: 'clutch',
    label: 'Clutch',
    shortLabel: 'Clutch',
    href: SITE_CONFIG.clutchUrl,
    hint: 'Verified B2B engineering & agency review',
  },
  {
    id: 'goodfirms',
    label: 'GoodFirms',
    shortLabel: 'GoodFirms',
    href: SITE_CONFIG.goodfirmsUrl,
    hint: 'Global software & marketing directory review',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    shortLabel: 'Facebook',
    href: 'https://www.facebook.com/people/Vinebdigital',
    hint: 'Quick recommendation on our Facebook page',
  },
] as const;

export const SERVICE_OPTIONS = [
  'Website Development (Business & Custom Web)',
  'Custom CRM Development (WhatsApp & Lead Pipeline)',
  'Custom Web Apps & System Design',
  'Search Engine Optimization (SEO)',
  'Google Business Profile (GMB) & Local Pack',
  'Performance Marketing (Meta & Google Ads)',
  'Shopify & E-Commerce Store Development',
  'Amazon & Flipkart Seller Management',
  'Sales Funnels & Lead Automation',
  'Social Media & Brand Identity',
] as const;

/**
 * Generates a pre-filled WhatsApp click-to-chat deep link.
 */
export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hi Vine B Digital team, I visited vinebdigital.com and want to discuss a project / strategy call.';
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

/**
 * Generates a tel: URL for one-tap mobile calling (Primary Desk).
 */
export function getTelUrl(): string {
  return `tel:${SITE_CONFIG.phoneE164}`;
}

/**
 * Generates a tel: URL for founder / verification desk (Call Only).
 */
export function getFounderTelUrl(): string {
  return `tel:${SITE_CONFIG.callOnlyPhoneE164}`;
}

/**
 * Generates a mailto: URL targeting the agency inbox with a pre-filled subject.
 */
export function getMailtoUrl(subject = 'Project Inquiry - Vine B Digital'): string {
  return `mailto:${SITE_CONFIG.email}?cc=${SITE_CONFIG.backupEmail}&subject=${encodeURIComponent(subject)}`;
}
