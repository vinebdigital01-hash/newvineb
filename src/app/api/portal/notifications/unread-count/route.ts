import { NextResponse } from 'next/server';
import { verifySessionUser } from '@/lib/auth';
import { getPortalUnreadCount } from '@/lib/portal-data';

export async function GET() {
  const user = await verifySessionUser();
  if (!user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  const unreadCount = await getPortalUnreadCount(user.uid, user.companyId);
  return NextResponse.json({ ok: true, unreadCount });
}
