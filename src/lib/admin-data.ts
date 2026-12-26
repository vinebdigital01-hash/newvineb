import type { UserRole } from './auth';
import { getAdminDb, hasFirebaseAdminConfig } from './firebase-admin';

export const LEAD_STAGES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'] as const;
export type LeadStage = (typeof LEAD_STAGES)[number];

export interface AdminLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  service?: string;
  budgetBand?: string;
  source?: string;
  stage: LeadStage;
  notes?: string;
  followUpCount?: number;
  lastFollowUpAt?: string;
  lastFollowUpChannel?: string;
  followUpApproved?: boolean;
  createdAt?: string;
}

export interface AdminCompany {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  whatsapp?: string;
  city?: string;
  gstin?: string;
  source: string;
  status: string;
  healthScore?: number;
  automationsPaused?: boolean;
  createdAt?: string;
}

export interface AdminProject {
  id: string;
  companyId: string;
  companyName?: string;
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
  stagingUrl?: string;
  previewImageUrl?: string;
  walkthroughVideoUrl?: string;
  lastWeeklyPulseAt?: string;
  updatedAt?: string;
}

export interface AdminProjectRevision {
  id: string;
  projectId: string;
  companyId: string;
  projectName?: string;
  revisionNumber: number;
  whereProblem: string;
  expectedOutcome: string;
  howItShouldWork: string;
  justification: string;
  status: 'pending' | 'in-progress' | 'completed' | 'declined';
  adminNote?: string;
  submittedByName?: string;
  scopeCheck?: {
    verdict: 'in_scope' | 'needs_review' | 'out_of_scope' | 'unchecked';
    reason: string;
    suggestedAddonInr?: number;
  };
  createdAt?: string;
}

export interface AdminServiceAddon {
  id: string;
  companyId: string;
  companyName?: string;
  projectId: string;
  projectName?: string;
  serviceRef: string;
  serviceName: string;
  billingModel: string;
  quotedPriceInr: number;
  notes?: string;
  adminNote?: string;
  status: 'requested' | 'approved' | 'in-progress' | 'completed' | 'declined';
  requestedByName?: string;
  linkedServiceId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminInvoice {
  id: string;
  companyId: string;
  number: string;
  title?: string;
  subtotal: number;
  gstRate: number;
  total: number;
  paidAmount: number;
  status: string;
  dueDate?: string;
}

export interface AdminProposal {
  id: string;
  companyId: string;
  title: string;
  totalInr: number;
  status: string;
  sections?: { heading: string; body: string }[];
  signature?: { name: string; signedAt: string };
  createdAt?: string;
}

export interface AdminTicket {
  id: string;
  companyId: string;
  subject: string;
  priority: string;
  status: string;
  updatedAt?: string;
}

export interface AdminMeeting {
  id: string;
  companyId?: string;
  title: string;
  attendeeEmail?: string;
  scheduledAt?: string;
  status?: string;
}

export interface AdminTeamMember {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  assignedCompanyIds?: string[];
}

export interface AdminActivity {
  id: string;
  companyId?: string;
  actorId: string;
  action: string;
  entity: string;
  createdAt?: string;
}

export {
  canViewFinancialAmounts,
  canAccessAdminSection,
  type AdminSection,
} from '@/lib/admin-rbac';

function toIso(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (
    typeof val === 'object' &&
    val !== null &&
    'toDate' in val &&
    typeof (val as { toDate: () => Date }).toDate === 'function'
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

async function fetchCollection<T>(
  name: string,
  mapper: (id: string, d: Record<string, unknown>) => T,
  max = 100
): Promise<T[]> {
  if (!hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb().collection(name).limit(max).get();
    return snap.docs.map((doc) => mapper(doc.id, doc.data() as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function getAdminLeads(): Promise<AdminLead[]> {
  return fetchCollection('leads', (id, d) => {
    const rawStage = String(d.stage || 'new').toLowerCase();
    const stage = (LEAD_STAGES.includes(rawStage as LeadStage) ? rawStage : 'new') as LeadStage;
    return {
      id,
      name: String(d.name || d.fullName || 'Unnamed Lead'),
      email: String(d.email || ''),
      phone: String(d.phone || d.whatsapp || ''),
      company: typeof d.company === 'string' ? d.company : undefined,
      service: typeof d.service === 'string' ? d.service : undefined,
      budgetBand: typeof d.budgetBand === 'string' ? d.budgetBand : typeof d.budget === 'string' ? d.budget : undefined,
      source: typeof d.source === 'string' ? d.source : 'website',
      stage,
      notes:
        typeof d.notes === 'string' && d.notes.trim()
          ? d.notes
          : typeof d.message === 'string' && d.message.trim()
            ? d.message
            : undefined,
      followUpCount: typeof d.followUpCount === 'number' ? d.followUpCount : 0,
      lastFollowUpAt: toIso(d.lastFollowUpAt),
      lastFollowUpChannel:
        typeof d.lastFollowUpChannel === 'string' ? d.lastFollowUpChannel : undefined,
      followUpApproved: Boolean(d.followUpApproved),
      createdAt: toIso(d.createdAt) || toIso(d.clientTimestamp),
    };
  });
}

export async function getAdminCompanies(): Promise<AdminCompany[]> {
  return fetchCollection('companies', (id, d) => ({
    id,
    name: String(d.name || 'Client Company'),
    contactPerson: String(d.contactPerson || ''),
    email: String(d.email || ''),
    phone: String(d.phone || ''),
    whatsapp: typeof d.whatsapp === 'string' ? d.whatsapp : undefined,
    city: typeof d.city === 'string' ? d.city : undefined,
    gstin: typeof d.gstin === 'string' ? d.gstin : undefined,
    source: String(d.source || 'offline'),
    status: String(d.status || 'active'),
    healthScore: typeof d.healthScore === 'number' ? d.healthScore : undefined,
    automationsPaused: Boolean(d.automationsPaused),
    createdAt: toIso(d.createdAt),
  }));
}

export async function getAdminProjects(): Promise<AdminProject[]> {
  return fetchCollection('projects', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    companyName: typeof d.companyName === 'string' ? d.companyName : undefined,
    name: String(d.name || 'Project'),
    serviceRef: String(d.serviceRef || 'website-development'),
    stage: (['Discovery', 'Design', 'Development', 'Review', 'Live'].includes(String(d.stage))
      ? String(d.stage)
      : 'Discovery') as AdminProject['stage'],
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
    stagingUrl: typeof d.stagingUrl === 'string' ? d.stagingUrl : undefined,
    previewImageUrl: typeof d.previewImageUrl === 'string' ? d.previewImageUrl : undefined,
    walkthroughVideoUrl:
      typeof d.walkthroughVideoUrl === 'string' ? d.walkthroughVideoUrl : undefined,
    lastWeeklyPulseAt: toIso(d.lastWeeklyPulseAt),
    updatedAt: toIso(d.updatedAt),
  }));
}

const VALID_ADDON_STATUSES = new Set<AdminServiceAddon['status']>([
  'requested',
  'approved',
  'in-progress',
  'completed',
  'declined',
]);

export async function getAdminProjectRevisions(): Promise<AdminProjectRevision[]> {
  const items = await fetchCollection('project_revisions', (id, d) => ({
    id,
    projectId: String(d.projectId || ''),
    companyId: String(d.companyId || ''),
    projectName: typeof d.projectName === 'string' ? d.projectName : undefined,
    revisionNumber: Number(d.revisionNumber || 1),
    whereProblem: String(d.whereProblem || ''),
    expectedOutcome: String(d.expectedOutcome || ''),
    howItShouldWork: String(d.howItShouldWork || ''),
    justification: String(d.justification || ''),
    status: (['pending', 'in-progress', 'completed', 'declined'].includes(String(d.status))
      ? String(d.status)
      : 'pending') as AdminProjectRevision['status'],
    adminNote: typeof d.adminNote === 'string' ? d.adminNote : undefined,
    submittedByName: typeof d.submittedByName === 'string' ? d.submittedByName : undefined,
    scopeCheck:
      d.scopeCheck && typeof d.scopeCheck === 'object'
        ? {
            verdict: (['in_scope', 'needs_review', 'out_of_scope', 'unchecked'].includes(
              String((d.scopeCheck as Record<string, unknown>).verdict)
            )
              ? String((d.scopeCheck as Record<string, unknown>).verdict)
              : 'needs_review') as 'in_scope' | 'needs_review' | 'out_of_scope' | 'unchecked',
            reason: String((d.scopeCheck as Record<string, unknown>).reason || ''),
            suggestedAddonInr:
              typeof (d.scopeCheck as Record<string, unknown>).suggestedAddonInr === 'number'
                ? Number((d.scopeCheck as Record<string, unknown>).suggestedAddonInr)
                : undefined,
          }
        : undefined,
    createdAt: toIso(d.createdAt),
  }));
  return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function getAdminServiceAddons(): Promise<AdminServiceAddon[]> {
  const items = await fetchCollection('service_addons', (id, d) => {
    const raw = String(d.status || 'requested').toLowerCase() as AdminServiceAddon['status'];
    return {
      id,
      companyId: String(d.companyId || ''),
      companyName: typeof d.companyName === 'string' ? d.companyName : undefined,
      projectId: String(d.projectId || ''),
      projectName: typeof d.projectName === 'string' ? d.projectName : undefined,
      serviceRef: String(d.serviceRef || ''),
      serviceName: String(d.serviceName || 'Add-On Service'),
      billingModel: String(d.billingModel || 'One-Time'),
      quotedPriceInr: Number(d.quotedPriceInr || 0),
      notes: typeof d.notes === 'string' ? d.notes : undefined,
      adminNote: typeof d.adminNote === 'string' ? d.adminNote : undefined,
      status: VALID_ADDON_STATUSES.has(raw) ? raw : 'requested',
      requestedByName: typeof d.requestedByName === 'string' ? d.requestedByName : undefined,
      linkedServiceId: typeof d.linkedServiceId === 'string' ? d.linkedServiceId : undefined,
      createdAt: toIso(d.createdAt),
      updatedAt: toIso(d.updatedAt),
    };
  });
  return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function getAdminInvoices(): Promise<AdminInvoice[]> {
  return fetchCollection('invoices', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    number: String(d.number || id),
    title: typeof d.title === 'string' ? d.title : undefined,
    subtotal: Number(d.subtotal || d.total || 0),
    gstRate: Number(d.gstRate || 0),
    total: Number(d.total || 0),
    paidAmount: Number(d.paidAmount || 0),
    status: String(d.status || 'draft'),
    dueDate: toIso(d.dueDate),
  }));
}

export async function getAdminProposals(): Promise<AdminProposal[]> {
  return fetchCollection('proposals', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    title: String(d.title || 'Proposal'),
    totalInr: Number(d.totalInr || 0),
    status: String(d.status || 'draft'),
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

export async function getAdminTickets(): Promise<AdminTicket[]> {
  return fetchCollection('support_tickets', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    subject: String(d.subject || 'Ticket'),
    priority: String(d.priority || 'normal'),
    status: String(d.status || 'open'),
    updatedAt: toIso(d.updatedAt || d.createdAt),
  }));
}

export async function getAdminMeetings(): Promise<AdminMeeting[]> {
  return fetchCollection('meetings', (id, d) => ({
    id,
    companyId: typeof d.companyId === 'string' ? d.companyId : undefined,
    title: String(d.title || 'Strategy Call'),
    attendeeEmail: typeof d.attendeeEmail === 'string' ? d.attendeeEmail : undefined,
    scheduledAt: toIso(d.scheduledAt),
    status: typeof d.status === 'string' ? d.status : 'scheduled',
  }));
}

export async function getAdminTeam(): Promise<AdminTeamMember[]> {
  if (!hasFirebaseAdminConfig()) return [];
  try {
    const snap = await getAdminDb()
      .collection('users')
      .where('role', 'in', ['owner', 'sales', 'developer', 'manager'])
      .limit(50)
      .get();
    return snap.docs.map((doc) => {
      const d = doc.data() as Record<string, unknown>;
      return {
        uid: doc.id,
        name: String(d.name || d.email || 'Team Member'),
        email: String(d.email || ''),
        role: (String(d.role || 'developer') as UserRole),
        assignedCompanyIds: Array.isArray(d.assignedCompanyIds)
          ? d.assignedCompanyIds.map(String)
          : undefined,
      };
    });
  } catch {
    return [];
  }
}

export interface AdminPayment {
  id: string;
  companyId: string;
  invoiceId: string;
  invoiceNumber: string;
  method: string;
  utrNumber: string;
  amount: number;
  status: string;
  notes?: string;
  submittedBy?: string;
  submittedAt?: string;
  verifiedBy?: string;
  verifiedAt?: string;
}

export async function getAdminPayments(): Promise<AdminPayment[]> {
  return fetchCollection('payments', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    invoiceId: String(d.invoiceId || ''),
    invoiceNumber: String(d.invoiceNumber || ''),
    method: String(d.method || 'upi'),
    utrNumber: String(d.utrNumber || ''),
    amount: Number(d.amount || 0),
    status: String(d.status || 'submitted'),
    notes: typeof d.notes === 'string' ? d.notes : undefined,
    submittedBy: typeof d.submittedBy === 'string' ? d.submittedBy : undefined,
    submittedAt: toIso(d.submittedAt || d.createdAt),
    verifiedBy: typeof d.verifiedBy === 'string' ? d.verifiedBy : undefined,
    verifiedAt: toIso(d.verifiedAt),
  }));
}

export interface AdminAutomationLog {
  id: string;
  triggeredBy: string;
  overdueMarked: number;
  remindersSent: number;
  dripsSent: number;
  pendingUtrsNotified: number;
  errors: string[];
  runAt?: string;
}

export async function getAdminAutomationLogs(): Promise<AdminAutomationLog[]> {
  return fetchCollection(
    'automationLogs',
    (id, d) => ({
      id,
      triggeredBy: String(d.triggeredBy || 'system'),
      overdueMarked: Number(d.overdueMarked || 0),
      remindersSent: Number(d.remindersSent || 0),
      dripsSent: Number(d.dripsSent || 0),
      pendingUtrsNotified: Number(d.pendingUtrsNotified || 0),
      errors: Array.isArray(d.errors) ? d.errors.map(String) : [],
      runAt: toIso(d.runAt),
    }),
    25
  );
}

export interface AdminEmailLog {
  id: string;
  to: string;
  subject: string;
  template: string;
  status: string;
  error?: string;
  createdAt?: string;
}

export async function getAdminEmailLogs(): Promise<AdminEmailLog[]> {
  return fetchCollection(
    'email_log',
    (id, d) => ({
      id,
      to: String(d.to || ''),
      subject: String(d.subject || ''),
      template: String(d.template || 'general'),
      status: String(d.status || 'sent'),
      error: typeof d.error === 'string' ? d.error : undefined,
      createdAt: toIso(d.createdAt),
    }),
    30
  );
}

export interface AdminCredential {
  id: string;
  companyId: string;
  label: string;
  url?: string;
  username: string;
  maskedSecret: string;
  addedBy?: string;
  createdAt?: string;
}

export async function getAdminCredentials(): Promise<AdminCredential[]> {
  return fetchCollection('credentials', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    label: String(d.label || 'Credential'),
    url: typeof d.url === 'string' ? d.url : undefined,
    username: String(d.username || ''),
    maskedSecret: String(d.maskedSecret || '••••••'),
    addedBy: typeof d.addedBy === 'string' ? d.addedBy : undefined,
    createdAt: toIso(d.createdAt),
  }));
}

export interface AdminVaultAccessLog {
  id: string;
  label: string;
  companyId: string;
  actorEmail: string;
  accessedAt?: string;
}

export interface AdminDocument {
  id: string;
  companyId: string;
  type: string;
  title: string;
  storageUrl?: string;
  sentAt?: string;
}

export async function getAdminDocuments(): Promise<AdminDocument[]> {
  return fetchCollection('documents', (id, d) => ({
    id,
    companyId: String(d.companyId || ''),
    type: String(d.type || 'agreement'),
    title: String(d.title || 'Document'),
    storageUrl: typeof d.storageUrl === 'string' ? d.storageUrl : undefined,
    sentAt: toIso(d.sentAt || d.createdAt),
  }));
}

export async function getAdminVaultAccessLogs(): Promise<AdminVaultAccessLog[]> {
  return fetchCollection(
    'vault_access_log',
    (id, d) => ({
      id,
      label: String(d.label || ''),
      companyId: String(d.companyId || ''),
      actorEmail: String(d.actorEmail || ''),
      accessedAt: toIso(d.accessedAt),
    }),
    20
  );
}

export async function getAdminActivities(): Promise<AdminActivity[]> {
  return fetchCollection(
    'activities',
    (id, d) => ({
      id,
      companyId: typeof d.companyId === 'string' ? d.companyId : undefined,
      actorId: String(d.actorId || 'system'),
      action: String(d.action || ''),
      entity: String(d.entity || ''),
      createdAt: toIso(d.createdAt),
    }),
    30
  );
}
