import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const ROUTE_LABELS: Record<string, string> = {
  '/our-services': 'Our Services & Pricing',
  '/projects': '15 Live Builds & Demos',
  '/contact-us': 'Contact Us',
  '/contact-us/call': 'Book 45-Min Strategy Call',
  '/tools': 'All Free Tools & Calculators',
  '/tools/roi-calculator': 'ROI & Lead-Leakage Calculator',
  '/tools/flipkart-settlement-calculator': 'Flipkart Net Settlement Calculator',
  '/tools/meesho-profit-calculator': 'Meesho Profit Calculator',
  '/tools/meesho-label-cropper': 'Shipping Label Cropper',
  '/tools/amazon-india-fee-calculator': 'Amazon India Fee Calculator',
  '/tools/pharmacy-counter-qr-standee': 'Free Pharmacy Counter QR Standee Tool',
  '/tools/pharmacy-stock-csv-validator': 'Free Pharmacy Stock CSV Validator',
  '/tools/ai-website-cost-calculator': 'AI Website 3-Year Cost Calculator',
  '/tools/fix-vs-rebuild-calculator': 'Fix vs Rebuild Calculator',
  '/tools/website-renewal-checker': 'Website Renewal Bill Checker',
  '/start/pharmacy-website/lucknow': 'Lucknow Pharmacy Websites',
  '/start/pharmacy-website/amroha': 'Amroha Pharmacy Websites',
  '/start/pharmacy-website/sonbhadra': 'Sonbhadra Pharmacy Websites',
  '/start/pharmacy-website/kanpur': 'Kanpur Pharmacy Websites',
  '/locations/ghaziabad': 'Ghaziabad Office & Services',
  '/locations/noida': 'Noida Digital & Web Hub',
  '/locations/gurugram': 'Gurugram Web & CRM Hub',
  '/locations/delhi': 'New Delhi Agency Hub',
  '/locations/faridabad': 'Faridabad B2B & Web Hub',
  '/locations/chandigarh': 'Chandigarh Tricity Hub',
  '/locations/panchkula': 'Panchkula Websites',
  '/locations/kharar': 'Kharar & Sunny Enclave Websites',
  '/locations/zirakpur': 'Zirakpur Websites & CRM',
  '/locations/patiala': 'Patiala Websites & Shopify',
  '/locations/meerut': 'Meerut B2B & Export Websites',
  '/locations/dehradun': 'Dehradun Websites',
  '/locations/ludhiana': 'Ludhiana Shopify & B2B Portals',
  '/solutions/real-estate-crm-tricity': 'Tricity Real Estate CRM',
  '/solutions/sports-goods-export-website-india': 'Sports Goods Export Websites',
  '/solutions/clinic-dental-website-tricity': 'Tricity Clinic & Dental Websites',
  '/partners/pharmacy-website-referral': 'Pharmacy Referral Partner (15%)',
  '/templates/up-fsda-pharmacy-website': 'UP Pharmacy Website Template',
  '/start': 'Start Your Project',
  '/start/ai-website-rescue': 'AI Website Rescue Hub (₹6,999)',
  '/start/website-development': 'Website Development',
  '/start/shopify-ecommerce': 'Shopify & E-Commerce',
  '/start/crm-development': 'Custom CRM Development',
  '/start/custom-web-apps': 'Custom Web Apps & System Design',
  '/start/seo': 'SEO & GEO Growth',
  '/start/google-business-profile': 'Google Business Profile',
  '/start/performance-marketing': 'Performance Marketing & CAPI',
  '/start/marketplace-management': 'Amazon, Flipkart & Meesho Growth',
  '/start/sales-funnels': 'Sales Funnels & Automation',
  '/start/makhana-website': 'Makhana Brand Launch Kit',
  '/start/medical-store-website': 'UP Medical Store Website',
  '/start/hospital-pharmacy-website': 'Hospital Pharmacy PTR/PTC Website',
  '/start/clinic-website': 'Clinic & Dentist Websites',
  '/start/coaching-institute-website': 'Coaching Institute Websites',
  '/start/immigration-consultant-website': 'Immigration & IELTS Websites',
  '/projects/makhana': 'Makhana Store Demo',
  '/projects/fashion4rock': 'Fashion4Rock Store Demo',
  '/projects/ethnicstore': 'EthnicStore Demo',
  '/projects/neoxagency': 'NeoxAgency Demo',
  '/projects/leadfind': 'LeadFind Tool Demo',
  '/projects/leadgenius': 'LeadGenius Demo',
  '/projects/school': 'Evergreen Academy Demo',
  '/projects/tourtravel': 'Safarnama Journeys Demo',
  '/projects/greenhomes': 'GreenHomes Demo',
  '/projects/skchevron': 'SK Chevron Case Study',
  '/projects/cuberro': 'Cuberro Live Build',
  '/projects/dutiheritage': 'Duti Heritage Live Build',
  '/projects/maakaliproperties': 'Maa Kali Properties Build',
  '/case-studies/google-maps-optimization': 'Google Maps Case Studies',
  '/case-studies/real-estate-website-ghaziabad': 'Ghaziabad Real Estate Case Study',
};

function formatRouteLabel(route: string): string {
  if (ROUTE_LABELS[route]) return ROUTE_LABELS[route];
  const parts = route.split('/').filter(Boolean);
  const last = parts[parts.length - 1] || route;
  return last
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

const COMBINED_TOKEN_RE =
  /(\[[^\]]+\]\((?:https?:\/\/[^\s)]+|\/[a-z0-9\-/]*)\)|\/(?:projects|start|blog|tools|case-studies|locations|solutions|partners|templates|our-services|contact-us)(?:\/[a-z0-9-]+)*(?!\/\*))/g;
const MARKDOWN_LINK_RE = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[a-z0-9\-/]*)\)$/;
const INTERNAL_ROUTE_EXACT_RE =
  /^\/(?:projects|start|blog|tools|case-studies|locations|solutions|partners|templates|our-services|contact-us)(?:\/[a-z0-9-]+)*$/;
const NON_PAGE_PREFIXES = new Set([
  '/locations',
  '/case-studies',
  '/solutions',
  '/partners',
  '/templates',
]);

export function stripMarkdownLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\((?:https?:\/\/[^\s)]+|\/[a-z0-9\-/]*)\)/g, '$1');
}

export function RichBlogText({ text }: { text: string }) {
  const parts = text.split(COMBINED_TOKEN_RE);
  if (parts.length === 1) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, idx) => {
        const mdMatch = part.match(MARKDOWN_LINK_RE);
        if (mdMatch) {
          const [, label, href] = mdMatch;
          if (href.startsWith('/')) {
            return (
              <Link
                key={idx}
                href={href}
                className="text-[#38BDF8] underline underline-offset-4 hover:text-white transition-colors"
              >
                {label}
              </Link>
            );
          }
          return (
            <a
              key={idx}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline underline-offset-4 hover:text-white transition-colors"
            >
              {label}
            </a>
          );
        }

        if (INTERNAL_ROUTE_EXACT_RE.test(part) && !NON_PAGE_PREFIXES.has(part)) {
          return (
            <Link
              key={idx}
              href={part}
              className="inline-flex items-center gap-1 mx-0.5 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 text-[13px] font-medium text-[#38BDF8] hover:bg-[#38BDF8]/20 hover:text-white transition-colors align-baseline"
            >
              <span>{formatRouteLabel(part)}</span>
              <ArrowUpRight className="w-3 h-3 shrink-0" />
            </Link>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
