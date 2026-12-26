import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany } from '@/lib/portal-data';
import {
  DEFAULT_REFERRAL_CREDIT_INR,
  getReferralCodeForCompany,
  getReferralUrl,
} from '@/lib/referral-code';
import { getPortalReferrals } from '@/lib/tier-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalReferralsClient } from '@/components/portal/PortalReferralsClient';

export default async function PortalReferralsPage() {
  const user = await requirePortalSession();
  const [company, referrals] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalReferrals(user.companyId),
  ]);

  const referralCode = getReferralCodeForCompany(user.companyId || user.uid, company?.name);
  const referralUrl = getReferralUrl(referralCode);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Partner Rewards
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            Referral Credit Wallet
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Share your referral link with business owners. Earn wallet credits applied directly to your next invoice once they onboard.
          </p>
        </div>

        <PortalReferralsClient
          referralCode={referralCode}
          referralUrl={referralUrl}
          defaultCreditInr={DEFAULT_REFERRAL_CREDIT_INR}
          initialReferrals={referrals}
        />
      </div>
    </PortalShell>
  );
}
