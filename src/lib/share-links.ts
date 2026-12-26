import crypto from 'node:crypto';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';

export interface PublicProjectShareData {
  projectName: string;
  companyName: string;
  stage: string;
  progressPct: number;
  progressNote?: string;
  completedDeliverables: string[];
  remainingDeliverables: string[];
  stagingUrl?: string;
  previewImageUrl?: string;
  walkthroughVideoUrl?: string;
  updatedAt?: string;
  expiresAt: string;
}

const STAGE_DEFAULT_PCT: Record<string, number> = {
  Discovery: 15,
  Design: 35,
  Development: 65,
  Review: 85,
  Live: 100,
};

function hashToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

function toIso(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

function safeHttpsUrl(val: unknown): string | undefined {
  if (typeof val !== 'string' || !val.trim()) return undefined;
  try {
    const parsed = new URL(val.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export async function createProjectShareLink(params: {
  projectId: string;
  companyId: string;
  createdByUid: string;
  origin: string;
  ttlDays?: number;
}): Promise<{ shareUrl: string; expiresAt: string }> {
  const ttlDays = Math.max(1, Math.min(30, Math.round(params.ttlDays ?? 7)));
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  const expiresAtMs = Date.now() + ttlDays * 24 * 60 * 60 * 1000;

  await getAdminDb()
    .collection('project_share_links')
    .doc(tokenHash)
    .set({
      projectId: params.projectId,
      companyId: params.companyId,
      createdByUid: params.createdByUid,
      revoked: false,
      expiresAt: Timestamp.fromMillis(expiresAtMs),
      createdAt: FieldValue.serverTimestamp(),
    });

  return {
    shareUrl: `${params.origin}/share/${rawToken}`,
    expiresAt: new Date(expiresAtMs).toISOString(),
  };
}

export async function revokeProjectShareLinks(projectId: string): Promise<number> {
  const db = getAdminDb();
  const snap = await db
    .collection('project_share_links')
    .where('projectId', '==', projectId)
    .where('revoked', '==', false)
    .limit(50)
    .get();
  if (snap.empty) return 0;

  const batch = db.batch();
  for (const doc of snap.docs) {
    batch.update(doc.ref, {
      revoked: true,
      revokedAt: FieldValue.serverTimestamp(),
    });
  }
  await batch.commit();
  return snap.size;
}

export async function resolveProjectShareLink(
  rawToken: string
): Promise<PublicProjectShareData | null> {
  if (!hasFirebaseAdminConfig()) return null;
  if (!/^[a-f0-9]{64}$/.test(rawToken)) return null;

  try {
    const db = getAdminDb();
    const linkSnap = await db.collection('project_share_links').doc(hashToken(rawToken)).get();
    if (!linkSnap.exists) return null;

    const link = linkSnap.data() as Record<string, unknown>;
    if (link.revoked === true) return null;

    const expiresAtObj = link.expiresAt as { toMillis?: () => number } | undefined;
    if (!expiresAtObj?.toMillis || expiresAtObj.toMillis() < Date.now()) return null;

    const projectId = String(link.projectId || '');
    const companyId = String(link.companyId || '');
    if (!projectId) return null;

    const [projSnap, companySnap] = await Promise.all([
      db.collection('projects').doc(projectId).get(),
      companyId ? db.collection('companies').doc(companyId).get() : Promise.resolve(null),
    ]);
    if (!projSnap.exists) return null;

    const p = projSnap.data() as Record<string, unknown>;
    const stage = String(p.stage || 'Discovery');
    const progressPct =
      typeof p.progressPct === 'number' && Number.isFinite(p.progressPct)
        ? Math.max(0, Math.min(100, Math.round(p.progressPct)))
        : (STAGE_DEFAULT_PCT[stage] ?? 15);

    return {
      projectName: String(p.name || 'Project'),
      companyName: companySnap?.exists
        ? String(companySnap.data()?.name || p.companyName || 'Client')
        : String(p.companyName || 'Client'),
      stage,
      progressPct,
      progressNote: typeof p.progressNote === 'string' && p.progressNote.trim() ? p.progressNote : undefined,
      completedDeliverables: Array.isArray(p.completedDeliverables)
        ? p.completedDeliverables.map(String).filter(Boolean)
        : [],
      remainingDeliverables: Array.isArray(p.remainingDeliverables)
        ? p.remainingDeliverables.map(String).filter(Boolean)
        : [],
      stagingUrl: safeHttpsUrl(p.stagingUrl),
      previewImageUrl: safeHttpsUrl(p.previewImageUrl),
      walkthroughVideoUrl: safeHttpsUrl(p.walkthroughVideoUrl),
      updatedAt: toIso(p.updatedAt),
      expiresAt: new Date(expiresAtObj.toMillis()).toISOString(),
    };
  } catch (err) {
    console.error('[share-links] resolve failed', err);
    return null;
  }
}
