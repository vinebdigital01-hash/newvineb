import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySessionUser } from '@/lib/auth';
import { encryptSecret } from '@/lib/crypto';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const CreateCredentialSchema = z.object({
  companyId: z.string().min(1).optional(),
  label: z.string().trim().min(2).max(100),
  url: z.string().trim().max(300).optional(),
  username: z.string().trim().min(1).max(160),
  secret: z.string().min(1).max(500),
});

function maskSecret(secret: string): string {
  if (secret.length <= 4) return '••••';
  return `${'•'.repeat(Math.min(8, secret.length - 4))}${secret.slice(-4)}`;
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  const user = await verifySessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const rl = await checkRateLimit(`portal:vault:${user.uid}`, 15, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = CreateCredentialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please fill label, username, and password/secret.' },
        { status: 400 }
      );
    }

    const targetCompanyId =
      user.role === 'owner' && parsed.data.companyId
        ? parsed.data.companyId
        : user.companyId;

    if (!targetCompanyId) {
      return NextResponse.json({ error: 'No company associated with account.' }, { status: 400 });
    }

    const encryptedSecret = encryptSecret(parsed.data.secret);
    const maskedSecret = maskSecret(parsed.data.secret);

    const db = getAdminDb();
    const ref = await db.collection('credentials').add({
      companyId: targetCompanyId,
      label: parsed.data.label,
      url: parsed.data.url || null,
      username: parsed.data.username,
      encryptedSecret,
      maskedSecret,
      addedBy: user.email || user.uid,
      createdAt: FieldValue.serverTimestamp(),
    });

    await db.collection('activities').add({
      companyId: targetCompanyId,
      type: 'credential_added',
      message: `Added encrypted credential "${parsed.data.label}"`,
      actorUid: user.uid,
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, id: ref.id, maskedSecret });
  } catch (err) {
    console.error('[api/portal/vault] Error:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'VAULT_SAVE_FAILED' }, { status: 500 });
  }
}
