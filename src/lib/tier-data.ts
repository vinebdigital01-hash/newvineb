import { getAdminDb, hasFirebaseAdminConfig } from './firebase-admin';

export interface ClientLeadRecord {
  id: string;
  companyId: string;
  name: string;
  phone: string;
  email?: string;
  source: string;
  costInr?: number;
  status: 'new' | 'called' | 'qualified' | 'converted' | 'lost';
  notes?: string;
  createdAt?: string;
}

export interface GeoReportRecord {
  id: string;
  companyId: string;
  month: string;
  promptQuery: string;
  chatgptCited: boolean;
  perplexityCited: boolean;
  googleAiCited: boolean;
  geminiCited: boolean;
  competitorsCited?: string;
  notes?: string;
  checkedAt?: string;
}

export interface ReferralRecord {
  id: string;
  referrerCompanyId: string;
  referrerCompanyName?: string;
  referralCode: string;
  referredName: string;
  referredCompany?: string;
  referredPhone: string;
  serviceInterest?: string;
  status: 'pending' | 'onboarded' | 'credited' | 'declined';
  creditAmountInr: number;
  createdAt?: string;
}

export interface WhatsAppLogRecord {
  id: string;
  toPhone: string;
  templateName: string;
  status: string;
  error?: string;
  createdAt?: string;
}

function toIso(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

const VALID_LEAD_STATUSES = new Set<ClientLeadRecord['status']>([
  'new',
  'called',
  'qualified',
  'converted',
  'lost',
]);

const VALID_REF_STATUSES = new Set<ReferralRecord['status']>([
  'pending',
  'onboarded',
  'credited',
  'declined',
]);

function mapClientLead(id: string, d: Record<string, unknown>): ClientLeadRecord {
  const raw = String(d.status || 'new').toLowerCase() as ClientLeadRecord['status'];
  return {
    id,
    companyId: String(d.companyId || ''),
    name: String(d.name || 'Unnamed Lead'),
    phone: String(d.phone || ''),
    email: typeof d.email === 'string' && d.email.trim() ? d.email : undefined,
    source: String(d.source || 'Website'),
    costInr: typeof d.costInr === 'number' ? d.costInr : undefined,
    status: VALID_LEAD_STATUSES.has(raw) ? raw : 'new',
    notes: typeof d.notes === 'string' ? d.notes : undefined,
    createdAt: toIso(d.createdAt),
  };
}

function mapGeoReport(id: string, d: Record<string, unknown>): GeoReportRecord {
  return {
    id,
    companyId: String(d.companyId || ''),
    month: String(d.month || ''),
    promptQuery: String(d.promptQuery || ''),
    chatgptCited: Boolean(d.chatgptCited),
    perplexityCited: Boolean(d.perplexityCited),
    googleAiCited: Boolean(d.googleAiCited),
    geminiCited: Boolean(d.geminiCited),
    competitorsCited:
      typeof d.competitorsCited === 'string' && d.competitorsCited.trim()
        ? d.competitorsCited
        : undefined,
    notes: typeof d.notes === 'string' && d.notes.trim() ? d.notes : undefined,
    checkedAt: toIso(d.checkedAt) || toIso(d.createdAt),
  };
}

function mapReferral(id: string, d: Record<string, unknown>): ReferralRecord {
  const raw = String(d.status || 'pending').toLowerCase() as ReferralRecord['status'];
  return {
    id,
    referrerCompanyId: String(d.referrerCompanyId || ''),
    referrerCompanyName:
      typeof d.referrerCompanyName === 'string' ? d.referrerCompanyName : undefined,
    referralCode: String(d.referralCode || ''),
    referredName: String(d.referredName || ''),
    referredCompany:
      typeof d.referredCompany === 'string' && d.referredCompany.trim()
        ? d.referredCompany
        : undefined,
    referredPhone: String(d.referredPhone || ''),
    serviceInterest:
      typeof d.serviceInterest === 'string' && d.serviceInterest.trim()
        ? d.serviceInterest
        : undefined,
    status: VALID_REF_STATUSES.has(raw) ? raw : 'pending',
    creditAmountInr: Number(d.creditAmountInr || 0),
    createdAt: toIso(d.createdAt),
  };
}

export async function getPortalClientLeads(companyId?: string): Promise<ClientLeadRecord[]> {
  if (!hasFirebaseAdminConfig() || !companyId) return [];
  try {
    const snap = await getAdminDb()
      .collection('client_leads')
      .where('companyId', '==', companyId)
      .limit(200)
      .get();
    return snap.docs
      .map((doc) => mapClientLead(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch {
    return [];
  }
}

export async function getAdminClientLeads(): Promise<ClientLeadRecord[]> {
  if (!hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb().collection('client_leads').limit(200).get();
    return snap.docs
      .map((doc) => mapClientLead(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch {
    return [];
  }
}

export async function getPortalGeoReports(companyId?: string): Promise<GeoReportRecord[]> {
  if (!hasFirebaseAdminConfig() || !companyId) return [];
  try {
    const snap = await getAdminDb()
      .collection('geo_reports')
      .where('companyId', '==', companyId)
      .limit(100)
      .get();
    return snap.docs
      .map((doc) => mapGeoReport(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => (b.checkedAt || '').localeCompare(a.checkedAt || ''));
  } catch {
    return [];
  }
}

export async function getAdminGeoReports(): Promise<GeoReportRecord[]> {
  if (!hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb().collection('geo_reports').limit(200).get();
    return snap.docs
      .map((doc) => mapGeoReport(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => (b.checkedAt || '').localeCompare(a.checkedAt || ''));
  } catch {
    return [];
  }
}

export async function getPortalReferrals(companyId?: string): Promise<ReferralRecord[]> {
  if (!hasFirebaseAdminConfig() || !companyId) return [];
  try {
    const snap = await getAdminDb()
      .collection('referrals')
      .where('referrerCompanyId', '==', companyId)
      .limit(100)
      .get();
    return snap.docs
      .map((doc) => mapReferral(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch {
    return [];
  }
}

export async function getAdminReferrals(): Promise<ReferralRecord[]> {
  if (!hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb().collection('referrals').limit(200).get();
    return snap.docs
      .map((doc) => mapReferral(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch {
    return [];
  }
}

export async function getAdminWhatsAppLogs(): Promise<WhatsAppLogRecord[]> {
  if (!hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb().collection('whatsapp_log').limit(50).get();
    return snap.docs
      .map((doc) => {
        const d = doc.data() as Record<string, unknown>;
        return {
          id: doc.id,
          toPhone: String(d.toPhone || ''),
          templateName: String(d.templateName || ''),
          status: String(d.status || 'unknown'),
          error: typeof d.error === 'string' && d.error.trim() ? d.error : undefined,
          createdAt: toIso(d.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch {
    return [];
  }
}
