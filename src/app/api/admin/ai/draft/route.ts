import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { verifySameOrigin } from '@/lib/validate';
import {
  generateClientReportSummary,
  generateProposalDraft,
  generateWeeklyOwnerDigest,
} from '@/lib/ai/gemini';

const AiRequestSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('proposal_draft'),
    clientName: z.string().trim().min(1).max(120),
    service: z.string().trim().min(1).max(120),
    budgetInr: z.number().nonnegative(),
    notes: z.string().trim().max(500).optional(),
  }),
  z.object({
    kind: z.literal('weekly_digest'),
    totalLeads: z.number().nonnegative(),
    newLeads: z.number().nonnegative(),
    activeCompanies: z.number().nonnegative(),
    paidInr: z.number().nonnegative(),
    dueInr: z.number().nonnegative(),
    overdueCount: z.number().nonnegative(),
  }),
  z.object({
    kind: z.literal('report_summary'),
    companyName: z.string().trim().min(1).max(120),
    month: z.string().trim().min(2).max(40),
    clicks: z.number().nonnegative(),
    impressions: z.number().nonnegative(),
    sessions: z.number().nonnegative().optional(),
  }),
]);

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  let user;
  try {
    user = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = AiRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid AI request payload.' }, { status: 400 });
    }

    const d = parsed.data;
    const result =
      d.kind === 'proposal_draft'
        ? await generateProposalDraft(d)
        : d.kind === 'weekly_digest'
        ? await generateWeeklyOwnerDigest(d)
        : await generateClientReportSummary(d);

    if (!result.ok) {
      return NextResponse.json({ error: result.error || 'AI generation failed.' }, { status: 400 });
    }

    return NextResponse.json({ ok: true, text: result.text });
  } catch (err) {
    console.error('[api/admin/ai/draft] Error:', err);
    return NextResponse.json({ error: 'AI generation failed.' }, { status: 500 });
  }
}
