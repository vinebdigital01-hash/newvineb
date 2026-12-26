import { format, formatDistanceToNow } from 'date-fns';
import { getAdminDb, hasFirebaseAdminConfig } from './firebase-admin';

export interface PortalCompany {
  id: string;
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  city?: string;
  gstin?: string;
  status?: string;
}

export interface PortalService {
  id: string;
  companyId: string;
  serviceRef: string;
  name: string;
  billingModel: string;
  valueInr: number;
  renewalDate?: string;
  status: string;
}

export type AddonStatus =
  | 'requested'
  | 'approved'
  | 'in-progress'
  | 'completed'
  | 'declined';

export interface PortalServiceAddon {
  id: string;
  companyId: string;
  projectId: string;
  projectName?: string;
  serviceRef: string;
  serviceName: string;
  billingModel: string;
  quotedPriceInr: number;
  notes?: string;
  adminNote?: string;
  status: AddonStatus;
  linkedServiceId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PortalProject {
  id: string;
  companyId: string;
  name: string;
  serviceRef: string;
  stage: 'Discovery' | 'Design' | 'Development' | 'Review' | 'Live';
  progressPct?: number;
  progressNote?: string;
  completedDeliverables?: string[];
  remainingDeliverables?: string[];
  totalScopeInr?: number;
  paidAmountInr?: number;
  remainingAmountInr?: number;
  paymentDripEnabled?: boolean;
  maxRevisions?: number;
  revisionsUsed?: number;
  deliverables?: string[];
  stagingUrl?: string;
  previewImageUrl?: string;
  walkthroughVideoUrl?: string;
  updatedAt?: string;
}

export interface PortalProjectRevision {
  id: string;
  projectId: string;
  revisionNumber: number;
  whereProblem: string;
  expectedOutcome: string;
  howItShouldWork: string;
  justification: string;
  status: 'pending' | 'in-progress' | 'completed' | 'declined';
  adminNote?: string;
  submittedByName?: string;
  createdAt?: string;
}

export interface PortalProposal {
  id: string;
  companyId: string;
  title: string;
  totalInr?: number;
  status: string;
  sections?: { heading: string; body: string }[];
  signature?: { name: string; signedAt: string };
  createdAt?: string;
}

export interface PortalTask {
  id: string;
  companyId: string;
  projectId: string;
  title: string;
  description?: string;
  status: string;
  dueDate?: string;
  approvedBy?: string;
  approvedAt?: string;
  revisionNote?: string;
}

export interface PortalInvoice {
  id: string;
  companyId: string;
  number: string;
  title?: string;
  subtotal: number;
  gstRate: number;
  total: number;
  paidAmount: number;
  status: string;
  paymentVerificationStatus?: 'none' | 'pending_verification' | 'rejected';
  lastPaymentUtr?: string;
  lastPaymentRejectReason?: string;
  dueDate?: string;
  paidAt?: string;
  createdAt?: string;
  lineItems?: { label: string; amount: number }[];
  paymentTermNote?: string;
  projectScopeTotal?: number;
}

export interface PortalDocument {
  id: string;
  companyId: string;
  type: string;
  category?: string;
  title: string;
  storageUrl?: string;
  storageKey?: string;
  bodyText?: string;
  mimeType?: string;
  sizeBytes?: number;
  uploadedByRole?: string;
  sentAt?: string;
}

export interface PortalMeeting {
  id: string;
  companyId: string;
  title: string;
  scheduledAt?: string;
  joinUrl?: string;
  recordingUrl?: string;
  notes?: string;
  status?: string;
}

export interface PortalMessageAttachment {
  documentId: string;
  title: string;
  mimeType?: string;
}

export interface PortalMessage {
  id: string;
  authorUid: string;
  authorRole: string;
  authorName: string;
  body: string;
  attachments?: PortalMessageAttachment[];
  createdAt?: string;
}

export interface PortalTicket {
  id: string;
  companyId: string;
  subject: string;
  priority: string;
  category?: string;
  status: string;
  updatedAt?: string;
}

export interface PortalCredential {
  id: string;
  companyId: string;
  label: string;
  username: string;
  maskedSecret: string;
}

export interface PortalReport {
  id: string;
  companyId: string;
  month: string;
  source: string;
  clicks?: number;
  impressions?: number;
  sessions?: number;
  summary?: string;
  topQueries?: { query: string; clicks: number; position: number }[];
  reportUrl?: string;
  createdAt?: string;
}

export interface PortalNotification {
  id: string;
  userId?: string;
  companyId?: string;
  title: string;
  body: string;
  href?: string;
  read: boolean;
  createdAt?: string;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function formatIstDate(isoOrMs?: string | number | null): string {
  if (!isoOrMs) return 'TBD';
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return 'TBD';
  return format(d, 'dd MMM yyyy');
}

export function formatRelativeTime(isoOrMs?: string | number | null): string {
  if (!isoOrMs) return '';
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return '';
  return formatDistanceToNow(d, { addSuffix: true });
}

function toIso(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

async function queryCompanyCollection<T>(
  collectionName: string,
  companyId: string | undefined,
  mapper: (id: string, data: Record<string, unknown>) => T
): Promise<T[]> {
  if (!companyId || !hasFirebaseAdminConfig()) return [];
  try {
    const db = getAdminDb();
    const snap = await db.collection(collectionName).where('companyId', '==', companyId).limit(50).get();
    return snap.docs.map((doc) => mapper(doc.id, doc.data() as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function getPortalCompany(companyId?: string): Promise<PortalCompany | null> {
  if (!companyId || !hasFirebaseAdminConfig()) return null;
  try {
    const doc = await getAdminDb().collection('companies').doc(companyId).get();
    if (!doc.exists) return null;
    const d = doc.data() as Record<string, unknown>;
    return {
      id: doc.id,
      name: String(d.name || 'Client Account'),
      contactPerson: typeof d.contactPerson === 'string' ? d.contactPerson : undefined,
      email: typeof d.email === 'string' ? d.email : undefined,
      phone: typeof d.phone === 'string' ? d.phone : undefined,
      whatsapp: typeof d.whatsapp === 'string' ? d.whatsapp : undefined,
      city: typeof d.city === 'string' ? d.city : undefined,
      gstin: typeof d.gstin === 'string' ? d.gstin : undefined,
      status: typeof d.status === 'string' ? d.status : 'active',
    };
  } catch {
    return null;
  }
}

export async function getPortalServices(companyId?: string): Promise<PortalService[]> {
  return queryCompanyCollection('services', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    serviceRef: String(d.serviceRef || 'website-development'),
    name: String(d.name || 'Digital Service'),
    billingModel: String(d.billingModel || 'one-time'),
    valueInr: Number(d.valueInr || 0),
    renewalDate: toIso(d.renewalDate),
    status: String(d.status || 'active'),
  }));
}

export async function getPortalProjects(companyId?: string): Promise<PortalProject[]> {
  return queryCompanyCollection('projects', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    name: String(d.name || 'Project Build'),
    serviceRef: String(d.serviceRef || 'website-development'),
    stage: (['Discovery', 'Design', 'Development', 'Review', 'Live'].includes(String(d.stage))
      ? String(d.stage)
      : 'Discovery') as PortalProject['stage'],
    progressPct: typeof d.progressPct === 'number' ? d.progressPct : undefined,
    progressNote: typeof d.progressNote === 'string' ? d.progressNote : undefined,
    completedDeliverables: Array.isArray(d.completedDeliverables)
      ? d.completedDeliverables.map(String)
      : undefined,
    remainingDeliverables: Array.isArray(d.remainingDeliverables)
      ? d.remainingDeliverables.map(String)
      : undefined,
    totalScopeInr: typeof d.totalScopeInr === 'number' ? d.totalScopeInr : undefined,
    paidAmountInr: typeof d.paidAmountInr === 'number' ? d.paidAmountInr : undefined,
    remainingAmountInr:
      typeof d.remainingAmountInr === 'number' ? d.remainingAmountInr : undefined,
    paymentDripEnabled:
      typeof d.paymentDripEnabled === 'boolean' ? d.paymentDripEnabled : true,
    maxRevisions: typeof d.maxRevisions === 'number' ? d.maxRevisions : 3,
    revisionsUsed: typeof d.revisionsUsed === 'number' ? d.revisionsUsed : 0,
    deliverables: Array.isArray(d.deliverables) ? d.deliverables.map(String) : undefined,
    stagingUrl: typeof d.stagingUrl === 'string' ? d.stagingUrl : undefined,
    previewImageUrl: typeof d.previewImageUrl === 'string' ? d.previewImageUrl : undefined,
    walkthroughVideoUrl:
      typeof d.walkthroughVideoUrl === 'string' ? d.walkthroughVideoUrl : undefined,
    updatedAt: toIso(d.updatedAt),
  }));
}

const VALID_ADDON_STATUSES = new Set<AddonStatus>([
  'requested',
  'approved',
  'in-progress',
  'completed',
  'declined',
]);

export async function getPortalServiceAddons(companyId?: string): Promise<PortalServiceAddon[]> {
  const items = await queryCompanyCollection('service_addons', companyId, (id, d) => {
    const rawStatus = String(d.status || 'requested').toLowerCase() as AddonStatus;
    return {
      id,
      companyId: String(d.companyId || ''),
      projectId: String(d.projectId || ''),
      projectName: typeof d.projectName === 'string' ? d.projectName : undefined,
      serviceRef: String(d.serviceRef || ''),
      serviceName: String(d.serviceName || 'Add-On Service'),
      billingModel: String(d.billingModel || 'One-Time'),
      quotedPriceInr: Number(d.quotedPriceInr || 0),
      notes: typeof d.notes === 'string' ? d.notes : undefined,
      adminNote: typeof d.adminNote === 'string' ? d.adminNote : undefined,
      status: VALID_ADDON_STATUSES.has(rawStatus) ? rawStatus : 'requested',
      linkedServiceId: typeof d.linkedServiceId === 'string' ? d.linkedServiceId : undefined,
      createdAt: toIso(d.createdAt),
      updatedAt: toIso(d.updatedAt),
    };
  });
  return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function getPortalProposals(companyId?: string): Promise<PortalProposal[]> {
  return queryCompanyCollection('proposals', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    title: String(d.title || 'Project Proposal'),
    totalInr: typeof d.totalInr === 'number' ? d.totalInr : undefined,
    status: String(d.status || 'sent'),
    sections: Array.isArray(d.sections)
      ? (d.sections as { heading: string; body: string }[])
      : undefined,
    signature:
      d.signature && typeof d.signature === 'object'
        ? {
            name: String((d.signature as Record<string, unknown>).name || ''),
            signedAt: toIso((d.signature as Record<string, unknown>).signedAt) || '',
          }
        : undefined,
    createdAt: toIso(d.createdAt),
  }));
}

export async function getPortalTasks(companyId?: string): Promise<PortalTask[]> {
  return queryCompanyCollection('tasks', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    projectId: String(d.projectId || ''),
    title: String(d.title || 'Action Item'),
    description: typeof d.description === 'string' ? d.description : undefined,
    status: String(d.status || 'pending'),
    dueDate: toIso(d.dueDate),
    approvedBy: typeof d.approvedBy === 'string' ? d.approvedBy : undefined,
    approvedAt: toIso(d.approvedAt),
    revisionNote: typeof d.revisionNote === 'string' ? d.revisionNote : undefined,
  }));
}

export async function getPortalInvoices(companyId?: string): Promise<PortalInvoice[]> {
  return queryCompanyCollection('invoices', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    number: String(d.number || id),
    title: typeof d.title === 'string' ? d.title : undefined,
    subtotal: Number(d.subtotal || d.total || 0),
    gstRate: Number(d.gstRate || 0),
    total: Number(d.total || 0),
    paidAmount: Number(d.paidAmount || 0),
    status: String(d.status || 'sent'),
    paymentVerificationStatus:
      d.paymentVerificationStatus === 'pending_verification' ||
      d.paymentVerificationStatus === 'rejected'
        ? d.paymentVerificationStatus
        : 'none',
    lastPaymentUtr: typeof d.lastPaymentUtr === 'string' ? d.lastPaymentUtr : undefined,
    lastPaymentRejectReason:
      typeof d.lastPaymentRejectReason === 'string' ? d.lastPaymentRejectReason : undefined,
    dueDate: toIso(d.dueDate),
    paidAt: toIso(d.paidAt),
    createdAt: toIso(d.createdAt),
    lineItems: Array.isArray(d.lineItems)
      ? (d.lineItems as { label: string; amount: number }[])
      : undefined,
  }));
}

export async function getPortalInvoiceById(
  companyId: string | undefined,
  invoiceId: string,
  allowAll = false
): Promise<PortalInvoice | null> {
  if (!invoiceId) return null;
  try {
    const snap = await getAdminDb().collection('invoices').doc(invoiceId).get();
    if (!snap.exists) return null;
    const d = snap.data() as Record<string, unknown>;
    if (!allowAll && companyId && String(d.companyId || '') !== companyId) {
      return null;
    }
    return {
      id: snap.id,
      companyId: String(d.companyId || ''),
      number: String(d.number || snap.id),
      title: typeof d.title === 'string' ? d.title : undefined,
      subtotal: Number(d.subtotal || d.total || 0),
      gstRate: Number(d.gstRate || 0),
      total: Number(d.total || 0),
      paidAmount: Number(d.paidAmount || 0),
      status: String(d.status || 'sent'),
      paymentVerificationStatus:
        d.paymentVerificationStatus === 'pending_verification' ||
        d.paymentVerificationStatus === 'rejected'
          ? d.paymentVerificationStatus
          : 'none',
      lastPaymentUtr: typeof d.lastPaymentUtr === 'string' ? d.lastPaymentUtr : undefined,
      lastPaymentRejectReason:
        typeof d.lastPaymentRejectReason === 'string' ? d.lastPaymentRejectReason : undefined,
      dueDate: toIso(d.dueDate),
      paidAt: toIso(d.paidAt),
      createdAt: toIso(d.createdAt),
      lineItems: Array.isArray(d.lineItems)
        ? (d.lineItems as { label: string; amount: number }[])
        : undefined,
      paymentTermNote: typeof d.paymentTermNote === 'string' ? d.paymentTermNote : undefined,
      projectScopeTotal:
        typeof d.projectScopeTotal === 'number' ? d.projectScopeTotal : undefined,
    };
  } catch (err) {
    console.error('[portal-data] Failed to read invoice:', err);
    return null;
  }
}

export async function getPortalDocuments(companyId?: string): Promise<PortalDocument[]> {
  const docs = await queryCompanyCollection('documents', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    type: String(d.type || 'document'),
    category: typeof d.category === 'string' ? d.category : undefined,
    title: String(d.title || 'Document'),
    storageUrl: typeof d.storageUrl === 'string' ? d.storageUrl : undefined,
    storageKey: typeof d.storageKey === 'string' ? d.storageKey : undefined,
    bodyText: typeof d.bodyText === 'string' ? d.bodyText : undefined,
    mimeType: typeof d.mimeType === 'string' ? d.mimeType : undefined,
    sizeBytes: typeof d.sizeBytes === 'number' ? d.sizeBytes : undefined,
    uploadedByRole: typeof d.uploadedByRole === 'string' ? d.uploadedByRole : undefined,
    sentAt: toIso(d.sentAt || d.createdAt),
  }));
  return docs.sort((a, b) => (b.sentAt || '').localeCompare(a.sentAt || ''));
}

export async function getPortalMeetings(companyId?: string): Promise<PortalMeeting[]> {
  const items = await queryCompanyCollection('meetings', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    title: String(d.title || 'Strategy Sync'),
    scheduledAt: toIso(d.scheduledAt),
    joinUrl: typeof d.joinUrl === 'string' ? d.joinUrl : undefined,
    recordingUrl: typeof d.recordingUrl === 'string' ? d.recordingUrl : undefined,
    notes: typeof d.notes === 'string' ? d.notes : undefined,
    status: typeof d.status === 'string' ? d.status : 'scheduled',
  }));
  return items.sort((a, b) => (b.scheduledAt || '').localeCompare(a.scheduledAt || ''));
}

export async function getPortalTickets(companyId?: string): Promise<PortalTicket[]> {
  const items = await queryCompanyCollection('support_tickets', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    subject: String(d.subject || 'Support Request'),
    priority: String(d.priority || 'normal'),
    category: typeof d.category === 'string' ? d.category : undefined,
    status: String(d.status || 'open'),
    updatedAt: toIso(d.updatedAt || d.createdAt),
  }));
  return items.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}

export async function getPortalTicketById(
  companyId: string | undefined,
  ticketId: string,
  allowAll = false
): Promise<PortalTicket | null> {
  if (!ticketId || !hasFirebaseAdminConfig()) return null;
  try {
    const snap = await getAdminDb().collection('support_tickets').doc(ticketId).get();
    if (!snap.exists) return null;
    const d = snap.data() as Record<string, unknown>;
    if (!allowAll && String(d.companyId || '') !== companyId) return null;
    return {
      id: snap.id,
      companyId: String(d.companyId || ''),
      subject: String(d.subject || 'Support Request'),
      priority: String(d.priority || 'normal'),
      category: typeof d.category === 'string' ? d.category : undefined,
      status: String(d.status || 'open'),
      updatedAt: toIso(d.updatedAt || d.createdAt),
    };
  } catch {
    return null;
  }
}

export async function getPortalTicketMessages(
  ticketId: string,
  companyId?: string,
  allowAll = false
): Promise<PortalMessage[]> {
  if (!ticketId || !hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb()
      .collection('ticket_messages')
      .where('ticketId', '==', ticketId)
      .limit(100)
      .get();
    const items = snap.docs
      .map((doc) => ({ id: doc.id, d: doc.data() as Record<string, unknown> }))
      .filter(({ d }) => allowAll || !companyId || String(d.companyId || '') === companyId)
      .map(({ id, d }) => ({
        id,
        authorUid: String(d.authorUid || ''),
        authorRole: String(d.authorRole || 'client'),
        authorName: String(d.authorName || 'User'),
        body: String(d.body || ''),
        attachments: Array.isArray(d.attachments)
          ? (d.attachments as PortalMessageAttachment[])
          : undefined,
        createdAt: toIso(d.createdAt),
      }));
    return items.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
  } catch {
    return [];
  }
}

export async function getPortalProjectRevisions(
  companyId?: string
): Promise<PortalProjectRevision[]> {
  const items = await queryCompanyCollection('project_revisions', companyId, (id, d) => ({
    id,
    projectId: String(d.projectId || ''),
    revisionNumber: Number(d.revisionNumber || 1),
    whereProblem: String(d.whereProblem || ''),
    expectedOutcome: String(d.expectedOutcome || ''),
    howItShouldWork: String(d.howItShouldWork || ''),
    justification: String(d.justification || ''),
    status: (['pending', 'in-progress', 'completed', 'declined'].includes(String(d.status))
      ? String(d.status)
      : 'pending') as PortalProjectRevision['status'],
    adminNote: typeof d.adminNote === 'string' ? d.adminNote : undefined,
    submittedByName: typeof d.submittedByName === 'string' ? d.submittedByName : undefined,
    createdAt: toIso(d.createdAt),
  }));
  return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function getPortalUnreadCount(
  userId: string,
  companyId?: string
): Promise<number> {
  const notifications = await getPortalNotifications(userId, companyId);
  return notifications.filter((n) => !n.read).length;
}

export async function getPortalCredentials(companyId?: string): Promise<PortalCredential[]> {
  return queryCompanyCollection('credentials', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    label: String(d.label || 'Account'),
    username: String(d.username || ''),
    maskedSecret: '••••••••••••',
  }));
}

export async function getPortalReports(companyId?: string): Promise<PortalReport[]> {
  return queryCompanyCollection('reports', companyId, (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    month: String(d.month || ''),
    source: String(d.source || 'GSC + GA4'),
    clicks: typeof d.clicks === 'number' ? d.clicks : undefined,
    impressions: typeof d.impressions === 'number' ? d.impressions : undefined,
    sessions: typeof d.sessions === 'number' ? d.sessions : undefined,
    summary: typeof d.summary === 'string' ? d.summary : undefined,
    topQueries: Array.isArray(d.topQueries)
      ? (d.topQueries as { query: string; clicks: number; position: number }[])
      : undefined,
    reportUrl: typeof d.reportUrl === 'string' ? d.reportUrl : undefined,
    createdAt: toIso(d.createdAt),
  }));
}

export async function getPortalNotifications(
  userId: string,
  companyId?: string
): Promise<PortalNotification[]> {
  if ((!userId && !companyId) || !hasFirebaseAdminConfig()) return [];
  try {
    const db = getAdminDb();
    const queries = [];
    if (userId) {
      queries.push(db.collection('notifications').where('userId', '==', userId).limit(25).get());
    }
    if (companyId) {
      queries.push(
        db.collection('notifications').where('companyId', '==', companyId).limit(25).get()
      );
    }
    const snaps = await Promise.all(queries);
    const seen = new Set<string>();
    const items: PortalNotification[] = [];

    for (const snap of snaps) {
      for (const doc of snap.docs) {
        if (seen.has(doc.id)) continue;
        seen.add(doc.id);
        const d = doc.data() as Record<string, unknown>;
        items.push({
          id: doc.id,
          userId: typeof d.userId === 'string' ? d.userId : undefined,
          companyId: typeof d.companyId === 'string' ? d.companyId : undefined,
          title: String(d.title || 'Update'),
          body: String(d.body || ''),
          href: typeof d.href === 'string' ? d.href : undefined,
          read: Boolean(d.read),
          createdAt: toIso(d.createdAt),
        });
      }
    }

    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch {
    return [];
  }
}
