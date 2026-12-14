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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatOutcome(val, skipReason) {
  if (!val || val === 'skipped') return `SKIPPED (${skipReason})`;
  return val.toUpperCase();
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
  const runUrl =
    process.env.GITHUB_RUN_URL || 'https://github.com/vinebdigital01-hash/newvineb/actions';
  const trigger = process.env.GITHUB_EVENT_NAME || 'manual';
  const dateIst = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const blogOutcome = formatOutcome(
    process.env.BLOG_OUTCOME,
    trigger === 'push' ? 'Push event only verifies live site & Bing' : 'Not run'
  );
  const blogPath = process.env.BLOG_PATH || 'None generated in this run';
  const pushOutcome = formatOutcome(
    process.env.PUSH_OUTCOME,
    trigger === 'push' ? 'Already triggered by push' : 'No new blog changes'
  );
  const routesOutcome = formatOutcome(process.env.ROUTES_OUTCOME, 'Skipped due to earlier failure');
  const bingOutcome = formatOutcome(process.env.BING_OUTCOME, 'Skipped due to earlier failure');

  let notes = 'No step notes recorded.';
  const notesFile = process.env.NOTES_FILE;
  if (notesFile && fs.existsSync(notesFile)) {
    const raw = fs.readFileSync(notesFile, 'utf8').trim();
    if (raw) notes = raw;
  }

  const triggerLabel =
    trigger === 'push'
      ? 'Code Push to main (Post-Deploy Verification)'
      : trigger === 'schedule'
      ? 'Daily 9:00 AM IST Schedule (Blog + Verify + Bing)'
      : 'Manual Workflow Run';

  const statusColor = jobStatus === 'success' ? '#059669' : '#dc2626';
  const subject = `[Vine B Digital] ${
    trigger === 'push' ? 'Deploy Check' : 'Daily SEO Autopilot'
  }: ${jobStatus.toUpperCase()} (${dateIst})`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; color: #111827;">
      <h2 style="margin-bottom: 6px;">Vine B Digital - Automation Status &amp; Reasons</h2>
      <p style="color: #4b5563; margin-top: 0;">Time (IST): <strong>${dateIst}</strong></p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 13px;">
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb; width: 38%;">Overall Result</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb; color: ${statusColor};"><strong>${jobStatus.toUpperCase()}</strong></td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">Why It Ran</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(triggerLabel)}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">1. Daily Blog Step</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(blogOutcome)} (${escapeHtml(blogPath)})</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">2. Git Push to Main</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(pushOutcome)} (pushed=${escapeHtml(process.env.PUSHED_FLAG || 'false')})</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">3. Live Routes (200 OK)</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(routesOutcome)}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">4. Bing Webmaster Submit</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(bingOutcome)}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">Workflow Log</td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><a href="${runUrl}">Open Full GitHub Action Log</a></td>
        </tr>
      </table>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; font-size: 12px;">
        <strong style="display: block; margin-bottom: 6px;">Exact Execution Details &amp; Reasons:</strong>
        <pre style="margin: 0; white-space: pre-wrap; font-family: monospace; color: #334155;">${escapeHtml(notes)}</pre>
      </div>

      <p style="font-size: 12px; color: #6b7280; margin-top: 16px;">
        Automated report from Vine B Digital Cloud SEO Autopilot.
      </p>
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
