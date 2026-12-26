import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import {
  PORTAL_FILE_CATEGORIES,
  PORTAL_FILE_MAX_BYTES,
  sanitizeDisplayFileName,
} from '@/lib/portal-files';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const completeSchema = z
  .object({
    storageKey: z.string().trim().min(10).max(260),
    title: z.string().trim().min(1).max(160),
    mimeType: z.string().trim().min(3).max(120),
    sizeBytes: z.number().int().positive().max(PORTAL_FILE_MAX_BYTES),
    category: z.enum(PORTAL_FILE_CATEGORIES).default('brand-assets'),
    projectId: z.string().trim().max(120).optional(),
  })
  .strict();

export async function POST(request: NextRequest) {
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

  const rl = await checkRateLimit(`portal:upload-complete:${user.uid}`, 20, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = completeSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const safeCompany = user.companyId.replace(/[^a-zA-Z0-9_-]/g, '');
  const expectedPrefix = `portal-files/${safeCompany}/`;
  if (!parsed.data.storageKey.startsWith(expectedPrefix) || parsed.data.storageKey.includes('..')) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const cleanTitle = sanitizeDisplayFileName(parsed.data.title);
  const db = getAdminDb();

  const docRef = await db.collection('documents').add({
    companyId: user.companyId,
    projectId: parsed.data.projectId || null,
    type: parsed.data.category === 'attachment' ? 'attachment' : 'client-asset',
    category: parsed.data.category,
    title: cleanTitle,
    storageKey: parsed.data.storageKey,
    storageUrl: null,
    mimeType: parsed.data.mimeType,
    sizeBytes: parsed.data.sizeBytes,
    uploadedByUid: user.uid,
    uploadedByName: user.name || user.email,
    uploadedByRole: user.role,
    sentAt: FieldValue.serverTimestamp(),
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'file_uploaded',
    entity: 'document',
    meta: { documentId: docRef.id, title: cleanTitle, category: parsed.data.category },
    createdAt: FieldValue.serverTimestamp(),
  });

  void sendTelegramAlert(
    `Client Uploaded File\nFile: ${cleanTitle}\nCategory: ${parsed.data.category}\nBy: ${user.name || user.email}`
  ).catch(() => {});

  return NextResponse.json({
    ok: true,
    document: {
      id: docRef.id,
      title: cleanTitle,
      mimeType: parsed.data.mimeType,
      category: parsed.data.category,
      sizeBytes: parsed.data.sizeBytes,
      uploadedByRole: user.role,
      sentAt: new Date().toISOString(),
    },
  });
}
