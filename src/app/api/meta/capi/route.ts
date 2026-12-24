import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_EVENTS = new Set(['PageView', 'Lead', 'Contact', 'ViewContent']);

interface MetaCapiBody {
  event_name?: string;
  event_id?: string;
  event_source_url?: string;
  consent_granted?: boolean;
  user_data?: {
    em?: string[];
    ph?: string[];
    fbp?: string;
    fbc?: string;
  };
  custom_data?: Record<string, string | number>;
}

/**
 * Meta Conversions API (CAPI) server endpoint for browser + server event_id deduplication.
 * Safely disabled when META_PIXEL_ID or META_CAPI_ACCESS_TOKEN are not configured.
 * Accepts ONLY pre-hashed SHA-256 user_data (em/ph) after explicit user consent.
 */
export async function POST(req: NextRequest) {
  const pixelId = process.env.META_PIXEL_ID?.trim() || process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  const testEventCode = process.env.META_TEST_EVENT_CODE?.trim();

  if (!pixelId || !accessToken) {
    return NextResponse.json(
      { ok: true, skipped: true, reason: 'META_CAPI env vars not configured' },
      { status: 200 }
    );
  }

  let body: MetaCapiBody;
  try {
    body = (await req.json()) as MetaCapiBody;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  if (body.consent_granted !== true) {
    return NextResponse.json(
      { ok: true, skipped: true, reason: 'Consent not granted' },
      { status: 200 }
    );
  }

  if (!body.event_name || !ALLOWED_EVENTS.has(body.event_name) || !body.event_id) {
    return NextResponse.json(
      { ok: false, error: 'Invalid event_name or missing event_id' },
      { status: 400 }
    );
  }

  const isSha256Hex = (val: string) => /^[a-f0-9]{64}$/i.test(val);
  const safeEm = (body.user_data?.em || []).filter((v) => typeof v === 'string' && isSha256Hex(v));
  const safePh = (body.user_data?.ph || []).filter((v) => typeof v === 'string' && isSha256Hex(v));

  const userAgent = req.headers.get('user-agent') || undefined;
  const forwardedFor = req.headers.get('x-forwarded-for');
  const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : undefined;

  const eventPayload = {
    data: [
      {
        event_name: body.event_name,
        event_time: Math.floor(Date.now() / 1000),
        event_id: body.event_id,
        action_source: 'website',
        event_source_url: body.event_source_url || 'https://vinebdigital.com/',
        user_data: {
          ...(safeEm.length > 0 ? { em: safeEm } : {}),
          ...(safePh.length > 0 ? { ph: safePh } : {}),
          ...(body.user_data?.fbp ? { fbp: body.user_data.fbp } : {}),
          ...(body.user_data?.fbc ? { fbc: body.user_data.fbc } : {}),
          ...(userAgent ? { client_user_agent: userAgent } : {}),
          ...(clientIp ? { client_ip_address: clientIp } : {}),
        },
        custom_data: body.custom_data || {},
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };

  try {
    const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventPayload),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { ok: false, status: res.status, error: errText.slice(0, 300) },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, event_id: body.event_id });
  } catch {
    return NextResponse.json({ ok: false, error: 'Meta CAPI network failure' }, { status: 502 });
  }
}
