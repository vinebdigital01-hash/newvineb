import type { UserRole } from '@/lib/auth';

export type AdminSection =
  | 'dashboard'
  | 'leads'
  | 'clients'
  | 'projects'
  | 'proposals'
  | 'invoices'
  | 'payments'
  | 'documents'
  | 'support'
  | 'meetings'
  | 'automations'
  | 'team'
  | 'insights'
  | 'vault';

export function canViewFinancialAmounts(role: UserRole): boolean {
  return role === 'owner';
}

const ROLE_SECTIONS: Record<UserRole, Set<AdminSection>> = {
  owner: new Set([
    'dashboard',
    'leads',
    'clients',
    'projects',
    'proposals',
    'invoices',
    'payments',
    'documents',
    'support',
    'meetings',
    'automations',
    'team',
    'insights',
    'vault',
  ]),
  sales: new Set(['dashboard', 'leads', 'clients', 'proposals', 'invoices', 'meetings']),
  developer: new Set(['dashboard', 'projects', 'support']),
  manager: new Set(['dashboard', 'clients', 'projects', 'proposals', 'documents', 'support', 'meetings']),
  client: new Set([]),
};

export function canAccessAdminSection(role: UserRole, section: AdminSection): boolean {
  return ROLE_SECTIONS[role]?.has(section) ?? false;
}
