import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { decryptSecret } from '@/lib/crypto';
import { getAdminDb } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const DecryptSchema = z.object({
  credentialId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  const owner = await requireRole(['owner']);
  if (!owner) {
    return NextResponse.json({ error: 'Only agency owner can decrypt credentials.' }, { status: 403 });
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
    const msg = err instanceof Error ? err.message : 'Decryption failed.';
    console.error('[api/admin/vault/decrypt] Error:', msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
