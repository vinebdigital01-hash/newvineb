import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { parseHinglishRevisionVoice } from '@/lib/ai/gemini';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const voiceParseSchema = z
  .object({
    transcript: z.string().trim().min(6, 'Speak or type a slightly longer note first.').max(2000),
  })
  .strict();

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const rl = await checkRateLimit(`portal:voice-rev:${user.uid}`, 20, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  const { id } = await context.params;
  const projSnap = await getAdminDb().collection('projects').doc(id).get();
  if (!projSnap.exists || String(projSnap.data()?.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = voiceParseSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Invalid note.' },
      { status: 400 }
    );
  }

  const fields = await parseHinglishRevisionVoice(parsed.data.transcript);
  return NextResponse.json({ ok: true, fields });
}
