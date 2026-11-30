/**
 * Centralized verified configuration for Vine B Digital (vinebdigital.com).
 * Keeps NAP (Name, Address, Phone), booking URLs, and NCR targeting consistent.
 */

export const SITE_CONFIG = {
  brandName: 'Vine B Digital',
  legalName: 'Vine B Digital',
  udyamNumber: 'UDYAM-UP-29-0208780',
  domain: 'https://vinebdigital.com',
  email: 'hello@vinebdigital.com',
  backupEmail: 'vinebdigital01@gmail.com',
  phoneDisplay: '+91 97174 66626',
  phoneE164: '+919717466626',
  whatsappDigits: '919717466626',
  calBookingUrl: 'https://cal.id/vinebdigital/strategy-call?duration=45',
  googleMapsUrl: 'https://share.google/BS5FOCbvrkhPYmqea',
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
  ],
  measurementId: 'G-2ZG7B483T2',
} as const;

export const SERVICE_OPTIONS = [
  'Next.js & Custom Web Development',
  'Search Engine Optimization (SEO & GEO)',
  'Google Business Profile (GMB) & Local Pack',
  'Performance Marketing (Meta & Google Ads)',
  'Headless Shopify & E-Commerce',
  'Sales Funnels & Lead Automation',
  'Amazon & Flipkart Seller Management',
  'UI/UX & Brand Identity Design',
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
 * Generates a tel: URL for one-tap mobile calling.
 */
export function getTelUrl(): string {
  return `tel:${SITE_CONFIG.phoneE164}`;
}

/**
 * Generates a mailto: URL targeting the agency inbox with a pre-filled subject.
 */
export function getMailtoUrl(subject = 'Project Inquiry — Vine B Digital'): string {
  return `mailto:${SITE_CONFIG.email}?cc=${SITE_CONFIG.backupEmail}&subject=${encodeURIComponent(subject)}`;
}
