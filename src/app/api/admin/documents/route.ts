import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';
import { createPortalNotification } from '@/lib/notifications';

const CreateDocumentSchema = z.object({
  companyId: z.string().min(1),
  type: z.enum(['onboarding', 'agreement', 'welcome_kit', 'other']),
  title: z.string().trim().min(3).max(160),
  storageUrl: z.string().trim().url('Enter a valid document URL').max(500),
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

  try {
    const body = await req.json();
    const parsed = CreateDocumentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid document URL or title.' }, { status: 400 });
    }

    const db = getAdminDb();
    const ref = await db.collection('documents').add({
      companyId: parsed.data.companyId,
      type: parsed.data.type,
      title: parsed.data.title,
      storageUrl: parsed.data.storageUrl,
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
