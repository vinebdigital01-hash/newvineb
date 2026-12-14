import fs from 'node:fs';
import path from 'node:path';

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
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvLocal();
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log('RESEND_API_KEY not set; skipping daily status email.');
    return;
  }

  const toEmail = process.env.RESEND_ALERT_TO || 'vinebdigital01@gmail.com';
  const fromEmail =
    process.env.RESEND_DOMAIN_VERIFIED !== 'false'
      ? process.env.RESEND_FROM_EMAIL || 'Vine B Digital <hello@vinebdigital.com>'
      : 'Vine B Digital <onboarding@resend.dev>';

  const jobStatus = process.env.JOB_STATUS || 'success';
  const runUrl = process.env.GITHUB_RUN_URL || 'https://github.com/vinebdigital01-hash/newvineb/actions';
  const trigger = process.env.GITHUB_EVENT_NAME || 'manual';
  const dateIst = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const subject = `[Vine B Digital] Daily SEO Autopilot: ${jobStatus.toUpperCase()} (${dateIst})`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; color: #111827;">
      <h2 style="margin-bottom: 8px;">Vine B Digital - Daily Automation Report</h2>
      <p style="color: #4b5563; margin-top: 0;">Time (IST): <strong>${dateIst}</strong></p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;">Status</td><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>${jobStatus.toUpperCase()}</strong></td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;">Trigger</td><td style="padding: 8px; border: 1px solid #e5e7eb;">${trigger}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;">Live Site</td><td style="padding: 8px; border: 1px solid #e5e7eb;"><a href="https://vinebdigital.com">https://vinebdigital.com</a></td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;">Workflow Log</td><td style="padding: 8px; border: 1px solid #e5e7eb;"><a href="${runUrl}">View GitHub Action Run</a></td></tr>
      </table>
      <p style="font-size: 12px; color: #6b7280;">Automated notification from Vine B Digital Cloud SEO Autopilot.</p>
    </div>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject,
      html,
    }),
  });

  const body = await res.text();
  console.log(`Resend daily status email: ${res.status} ${body}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
});
