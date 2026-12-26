import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import {
  getAdminAuth,
  getAdminDb,
  getAdminStorage,
  hasFirebaseAdminConfig,
} from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const deleteClientSchema = z
  .object({
    confirmName: z.string().trim().min(1),
    deleteAuthUsers: z.boolean().default(true),
  })
  .strict();

const TENANT_COLLECTIONS = [
  'services',
  'projects',
  'project_messages',
  'project_revisions',
  'service_addons',
  'invoices',
  'payments',
  'proposals',
  'documents',
  'tasks',
  'support_tickets',
  'ticket_messages',
  'meetings',
  'credentials',
  'reports',
  'notifications',
  'invites',
  'proofing_pins',
  'project_share_links',
  'client_leads',
  'geo_reports',
] as const;

async function deleteRefsInBatches(
  db: FirebaseFirestore.Firestore,
  refs: FirebaseFirestore.DocumentReference[]
): Promise<number> {
  let deleted = 0;
  for (let i = 0; i < refs.length; i += 400) {
    const chunk = refs.slice(i, i + 400);
    const batch = db.batch();
    for (const ref of chunk) {
      batch.delete(ref);
    }
    await batch.commit();
    deleted += chunk.length;
  }
  return deleted;
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let owner;
  try {
    owner = await requireRole(['owner']);
  } catch {
    return NextResponse.json(
      { error: 'FORBIDDEN', message: 'Only the agency owner can remove a client.' },
      { status: 403 }
    );
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  if (!id || id.length > 140) {
    return NextResponse.json({ error: 'INVALID_ID' }, { status: 400 });
  }

  let parsed;
  try {
    parsed = deleteClientSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'VALIDATION_ERROR', message: 'Confirmation company name is required.' },
      { status: 400 }
    );
  }

  const db = getAdminDb();
  const companyRef = db.collection('companies').doc(id);
  const companySnap = await companyRef.get();
  if (!companySnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND', message: 'Client company not found.' }, { status: 404 });
  }

  const companyName = String(companySnap.data()?.name || '').trim();
  if (parsed.data.confirmName.trim().toLowerCase() !== companyName.toLowerCase()) {
    return NextResponse.json(
      {
        error: 'CONFIRM_MISMATCH',
        message: `Type "${companyName}" exactly to confirm permanent removal.`,
      },
      { status: 400 }
    );
  }

  const refsToDelete: FirebaseFirestore.DocumentReference[] = [];
  const storageKeys: string[] = [];

  for (const colName of TENANT_COLLECTIONS) {
    const snap = await db.collection(colName).where('companyId', '==', id).limit(500).get();
    for (const doc of snap.docs) {
      refsToDelete.push(doc.ref);
      if (colName === 'documents') {
        const key = doc.data()?.storageKey;
        if (typeof key === 'string' && key.trim()) {
          storageKeys.push(key.trim());
        }
      }
    }
  }

  const referralsSnap = await db
    .collection('referrals')
    .where('referrerCompanyId', '==', id)
    .limit(200)
    .get();
  for (const doc of referralsSnap.docs) {
    refsToDelete.push(doc.ref);
  }

  // Optionally revoke & delete portal client Auth logins (NEVER deletes staff/admin accounts)
  let authUsersRemoved = 0;
  if (parsed.data.deleteAuthUsers) {
    const auth = getAdminAuth();
    const usersSnap = await db.collection('users').where('companyId', '==', id).limit(50).get();
    for (const userDoc of usersSnap.docs) {
      const role = String(userDoc.data()?.role || 'client');
      if (role !== 'client') continue;
      try {
        await auth.revokeRefreshTokens(userDoc.id);
        await auth.deleteUser(userDoc.id);
        authUsersRemoved += 1;
      } catch {
        // User may already be removed in Firebase Auth
      }
      refsToDelete.push(userDoc.ref);
    }
  }

  // Best-effort cleanup of uploaded private storage objects
  if (storageKeys.length > 0 && process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) {
    try {
      const bucket = getAdminStorage().bucket();
      await Promise.allSettled(
        storageKeys.map((key) => bucket.file(key).delete({ ignoreNotFound: true }))
      );
    } catch {
      // Non-blocking storage cleanup
    }
  }

  // Clear convertedCompanyId pointer on any original lead so lead history remains clean
  const linkedLeads = await db.collection('leads').where('convertedCompanyId', '==', id).limit(20).get();
  for (const leadDoc of linkedLeads.docs) {
    await leadDoc.ref.set(
      {
        convertedCompanyId: FieldValue.delete(),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  }

  const recordsDeleted = await deleteRefsInBatches(db, refsToDelete);
  await companyRef.delete();

  await db.collection('activities').add({
    actorId: owner.uid,
    action: 'client_removed',
    entity: 'company',
    meta: {
      companyId: id,
      companyName,
      recordsDeleted,
      authUsersRemoved,
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({
    ok: true,
    companyName,
    recordsDeleted,
    authUsersRemoved,
  });
}
