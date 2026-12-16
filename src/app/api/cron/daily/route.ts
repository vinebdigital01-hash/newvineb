import { NextRequest, NextResponse } from 'next/server';

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  return req.headers.get('authorization') === `Bearer ${secret}`;
}

async function runDaily(origin: string) {
  const secret = process.env.CRON_SECRET || '';
  const headers = {
    Authorization: `Bearer ${secret}`,
    'Content-Type': 'application/json',
  };

  const [crmRes, seoRes] = await Promise.allSettled([
    fetch(`${origin}/api/cron/run-automations`, { method: 'POST', headers }),
    fetch(`${origin}/api/cron/trigger-seo`, { method: 'POST', headers }),
  ]);

  const crm =
    crmRes.status === 'fulfilled'
      ? { status: crmRes.value.status, body: await crmRes.value.json().catch(() => null) }
      : { status: 500, error: String(crmRes.reason) };

  const seo =
    seoRes.status === 'fulfilled'
      ? { status: seoRes.value.status, body: await seoRes.value.json().catch(() => null) }
      : { status: 500, error: String(seoRes.reason) };

  return { ok: true, crm, seo };
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const result = await runDaily(req.nextUrl.origin);
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const result = await runDaily(req.nextUrl.origin);
  return NextResponse.json(result);
}
