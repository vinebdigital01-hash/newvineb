import fs from 'node:fs';
import path from 'node:path';
import { cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

async function ensureUser(auth, db, { email, password, name, role, companyId }) {
  let user;
  try {
    user = await auth.getUserByEmail(email);
    await auth.updateUser(user.uid, { password, displayName: name, emailVerified: true });
  } catch {
    user = await auth.createUser({ email, password, displayName: name, emailVerified: true });
  }
  await auth.setCustomUserClaims(user.uid, { role, ...(companyId ? { companyId } : {}) });
  await db.collection('users').doc(user.uid).set(
    {
      uid: user.uid,
      email,
      name,
      role,
      ...(companyId ? { companyId } : {}),
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
  return user;
}

async function main() {
  loadEnvLocal();
  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');
  const seedClientPassword = process.env.SEED_CLIENT_PASSWORD;
  const seedOwnerPassword = process.env.SEED_OWNER_PASSWORD;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Missing FIREBASE_PROJECT_ID / FIREBASE_ADMIN_CLIENT_EMAIL / FIREBASE_ADMIN_PRIVATE_KEY');
  }
  if (!seedClientPassword || seedClientPassword.length < 10 || !seedOwnerPassword || seedOwnerPassword.length < 10) {
    throw new Error('Missing SEED_CLIENT_PASSWORD or SEED_OWNER_PASSWORD (min 10 chars each). Set via env vars; never hardcode passwords.');
  }

  const app =
    getApps().length > 0
      ? getApp()
      : initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });

  const auth = getAuth(app);
  const db = getFirestore(app);

  const companyId = 'demo-sharma-clinic';
  await db.collection('companies').doc(companyId).set(
    {
      name: 'Sharma Dental Studio (Demo)',
      contactPerson: 'Dr. Rohan Sharma',
      email: 'demo-client@vinebdigital.com',
      phone: '+91 98110 00001',
      city: 'Ghaziabad',
      status: 'active',
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  await ensureUser(auth, db, {
    email: 'demo-client@vinebdigital.com',
    password: seedClientPassword,
    name: 'Dr. Rohan Sharma',
    role: 'client',
    companyId,
  });

  await ensureUser(auth, db, {
    email: 'neeraj@vinebdigital.com',
    password: seedOwnerPassword,
    name: 'Neeraj Kumar',
    role: 'owner',
  });

  await db.collection('services').doc('demo-srv-1').set(
    {
      companyId,
      serviceRef: 'website-development',
      name: 'Custom Next.js Clinic Website',
      billingModel: 'one-time',
      valueInr: 24999,
      status: 'active',
    },
    { merge: true }
  );

  await db.collection('projects').doc('demo-proj-1').set(
    {
      companyId,
      name: 'Sharma Dental Website & Booking Funnel',
      serviceRef: 'website-development',
      stage: 'Development',
      deliverables: [
        'Mobile-first Next.js Clinic Landing Page',
        'NMC Credential & Doctor Profile Section',
        'WhatsApp Appointment Booking Flow',
      ],
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  await db.collection('invoices').doc('demo-inv-1').set(
    {
      companyId,
      number: 'VB-2026-001',
      title: 'Website Development - Milestone 1 (50% Advance)',
      subtotal: 12500,
      gstRate: 0,
      total: 12500,
      status: 'sent',
      dueDate: new Date(Date.now() + 5 * 86400000).toISOString(),
    },
    { merge: true }
  );

  await db.collection('proposals').doc('demo-prop-1').set(
    {
      companyId,
      title: 'Clinic Website & Google Maps 3-Pack Scope',
      totalInr: 24999,
      status: 'sent',
      sections: [
        {
          heading: 'Scope of Work',
          body: 'Custom Next.js clinic website with NMC compliance, DPDP consent, and WhatsApp booking flow.',
        },
        {
          heading: 'Timeline & Ownership',
          body: '10 business days delivery. 100% domain, source code, and analytics ownership.',
        },
      ],
      createdAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  console.log('Seeded demo portal + owner accounts successfully (passwords read from env vars).');
  console.log('Client Login (/portal/login): demo-client@vinebdigital.com');
  console.log('Owner Login  (/admin/login):  neeraj@vinebdigital.com');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
