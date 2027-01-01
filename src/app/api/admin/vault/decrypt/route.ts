import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { decryptSecret } from '@/lib/crypto';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const DecryptSchema = z.object({
  credentialId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  let owner;
  try {
    owner = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'Only agency owner can decrypt credentials.' }, { status: 403 });
  }

  const rl = await checkRateLimit(`admin:vault-decrypt:${owner.uid}`, 20, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = DecryptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid credentialId.' }, { status: 400 });
    }

    const db = getAdminDb();
    const credSnap = await db.collection('credentials').doc(parsed.data.credentialId).get();
    if (!credSnap.exists) {
      return NextResponse.json({ error: 'Credential not found.' }, { status: 404 });
    }

    const cred = credSnap.data() as Record<string, unknown>;
    const encrypted = String(cred.encryptedSecret || '');
    if (!encrypted) {
      return NextResponse.json({ error: 'No encrypted payload on record.' }, { status: 400 });
    }

    const secret = decryptSecret(encrypted);

    await db.collection('vault_access_log').add({
      credentialId: credSnap.id,
      companyId: String(cred.companyId || ''),
      label: String(cred.label || ''),
      actorUid: owner.uid,
      actorEmail: owner.email,
      accessedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, secret });
  } catch (err) {
    console.error('[api/admin/vault/decrypt] Error:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'DECRYPTION_FAILED' }, { status: 500 });
  }
}
