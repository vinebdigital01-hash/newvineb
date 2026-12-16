import { NextRequest, NextResponse } from 'next/server';

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  return req.headers.get('authorization') === `Bearer ${secret}`;
}

async function dispatchWorkflow() {
  const pat = process.env.GH_PAT_WORKFLOW;
  if (!pat) {
    return {
      ok: false,
      status: 400,
      error: 'GH_PAT_WORKFLOW env var is not configured in Vercel.',
    };
  }

  const res = await fetch(
    'https://api.github.com/repos/vinebdigital01-hash/newvineb/actions/workflows/seo-autopilot.yml/dispatches',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${pat}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({ ref: 'main' }),
    }
  );

  if (!res.ok) {
    const txt = await res.text();
    return {
      ok: false,
      status: res.status,
      error: `GitHub API ${res.status}: ${txt.slice(0, 140)}`,
    };
  }

  return { ok: true, status: 200 };
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const result = await dispatchWorkflow();
  return NextResponse.json(result, { status: result.status });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const result = await dispatchWorkflow();
  return NextResponse.json(result, { status: result.status });
}
