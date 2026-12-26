import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import {
  PORTAL_FILE_MAX_BYTES,
  buildStorageKey,
  createSignedUploadUrl,
  extractSafeExtension,
  hasStorageBucketConfig,
  isValidMimeForExtension,
  sanitizeDisplayFileName,
} from '@/lib/portal-files';
import { verifySameOrigin } from '@/lib/validate';

const adminUploadUrlSchema = z
  .object({
    fileName: z.string().trim().min(1).max(160),
    contentType: z.string().trim().min(3).max(120),
    sizeBytes: z.number().int().positive().max(PORTAL_FILE_MAX_BYTES),
    companyKey: z.string().trim().min(1).max(80).default('onboarding-staging'),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  try {
    await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  if (!hasFirebaseAdminConfig() || !hasStorageBucketConfig()) {
    return NextResponse.json(
      {
        error: 'STORAGE_NOT_CONFIGURED',
        message: 'Private storage bucket is not configured yet (NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET). You can still attach external links or use auto-generated Welcome Letter & Proposal.',
      },
      { status: 503 }
    );
  }

  let parsed;
  try {
    parsed = adminUploadUrlSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const ext = extractSafeExtension(parsed.data.fileName);
  if (!ext || !isValidMimeForExtension(ext, parsed.data.contentType)) {
    return NextResponse.json(
      {
        error: 'UNSUPPORTED_FILE_TYPE',
        message: 'Allowed formats: PDF, PNG, JPG, WEBP, DOCX, XLSX, CSV, TXT, ZIP (max 25 MB).',
      },
      { status: 400 }
    );
  }

  const storageKey = buildStorageKey(parsed.data.companyKey, ext);
  const safeName = sanitizeDisplayFileName(parsed.data.fileName);

  try {
    const uploadUrl = await createSignedUploadUrl(storageKey, parsed.data.contentType);
    return NextResponse.json({ ok: true, uploadUrl, storageKey, safeName });
  } catch (err) {
    console.error('[admin/files/upload-url] Error:', err);
    return NextResponse.json({ error: 'UPLOAD_INIT_FAILED' }, { status: 500 });
  }
}
