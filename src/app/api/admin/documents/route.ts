import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';
import { createPortalNotification } from '@/lib/notifications';

const CreateDocumentSchema = z
  .object({
    companyId: z.string().min(1),
    type: z.enum(['onboarding', 'agreement', 'welcome_kit', 'other']),
    title: z.string().trim().min(3).max(160),
    storageUrl: z
      .string()
      .trim()
      .max(500)
      .refine((v) => v === '' || /^https?:\/\//i.test(v), 'Enter a valid http(s) URL')
      .optional(),
    storageKey: z.string().trim().max(260).optional(),
    mimeType: z.string().trim().max(120).optional(),
    sizeBytes: z.number().int().nonnegative().max(25 * 1024 * 1024).optional(),
  })
  .refine((d) => Boolean(d.storageKey || (d.storageUrl && d.storageUrl.length > 0)), {
    message: 'Upload a file or provide a valid document URL.',
  });

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  let user;
  try {
    user = await requireRole(['owner', 'manager']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  try {
    const body = await req.json();
    const parsed = CreateDocumentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid document details.' },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const ref = await db.collection('documents').add({
      companyId: parsed.data.companyId,
      type: parsed.data.type,
      category:
        parsed.data.type === 'welcome_kit' || parsed.data.type === 'onboarding'
          ? 'deliverable'
          : 'compliance-gst',
      title: parsed.data.title,
      storageUrl: parsed.data.storageUrl || null,
      storageKey: parsed.data.storageKey || null,
      mimeType: parsed.data.mimeType || null,
      sizeBytes: parsed.data.sizeBytes || null,
      uploadedByUid: user.uid,
      uploadedByName: user.name || user.email,
      uploadedByRole: user.role,
      sentBy: user.email,
      sentAt: FieldValue.serverTimestamp(),
      createdAt: FieldValue.serverTimestamp(),
    });

    await createPortalNotification({
      companyId: parsed.data.companyId,
      type: 'document_shared',
      title: `New Document: ${parsed.data.title}`,
      body: 'A new onboarding/legal document has been shared in your Client Portal.',
      href: '/portal/documents',
    });

    return NextResponse.json({ ok: true, id: ref.id });
  } catch (err) {
    console.error('[api/admin/documents] Error:', err);
    return NextResponse.json({ error: 'Failed to share document.' }, { status: 500 });
  }
}
