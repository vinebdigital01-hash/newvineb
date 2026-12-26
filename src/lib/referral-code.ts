/**
 * Deterministic referral code generator per onboarded company.
 * Safe for both Server Components and Client Components.
 */
export function getReferralCodeForCompany(companyId: string, companyName?: string): string {
  const cleanName = (companyName || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4);
  const cleanId = companyId
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(-4);
  const prefix = cleanName || 'CLNT';
  const suffix = cleanId || '0001';
  return `VBD-${prefix}-${suffix}`;
}

export function getReferralUrl(code: string): string {
  return `https://vinebdigital.com/?ref=${encodeURIComponent(code)}`;
}

export const DEFAULT_REFERRAL_CREDIT_INR = 2500;
