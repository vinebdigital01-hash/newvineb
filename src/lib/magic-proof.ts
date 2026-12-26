import crypto from 'node:crypto';

export const MAGIC_PROOF_COOKIE_NAME = '__vb_magic_proof';
export const MAGIC_PROOF_TTL_SECONDS = 120;

interface MagicProofPayload {
  uid: string;
  exp: number;
}

function getSigningKey(): Buffer | null {
  const secret =
    process.env.MAGIC_PROOF_SECRET ||
    process.env.FIREBASE_ADMIN_PRIVATE_KEY ||
    process.env.CAL_WEBHOOK_SECRET;
  if (!secret || secret.trim().length < 16) return null;
  return crypto.createHash('sha256').update(`vineb-magic-proof:${secret}`).digest();
}

export function signMagicProof(uid: string): string | null {
  const key = getSigningKey();
  if (!key || !uid) return null;

  const payload: MagicProofPayload = {
    uid,
    exp: Date.now() + MAGIC_PROOF_TTL_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', key).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyMagicProof(token: string | undefined, expectedUid: string): boolean {
  if (!token || !expectedUid) return false;
  const key = getSigningKey();
  if (!key) return false;

  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx !== token.lastIndexOf('.')) return false;

  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return false;

  const expectedSig = crypto.createHmac('sha256', key).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Partial<MagicProofPayload>;
    if (typeof parsed.uid !== 'string' || typeof parsed.exp !== 'number') return false;
    if (parsed.exp < Date.now()) return false;
    return parsed.uid === expectedUid;
  } catch {
    return false;
  }
}
