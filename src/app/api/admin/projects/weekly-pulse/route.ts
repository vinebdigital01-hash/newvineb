import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { verifySameOrigin } from '@/lib/validate';
import { runWeeklyPulseDigest } from '@/lib/weekly-pulse';

const pulseRequestSchema = z
  .object({
    projectId: z.string().trim().min(1).max(120).optional(),
    sendAll: z.boolean().optional(),
    dryRun: z.boolean().optional(),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  try {
    await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = pulseRequestSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const { projectId, sendAll, dryRun } = parsed.data;
  if (!projectId && !sendAll && !dryRun) {
    return NextResponse.json(
      { error: 'Specify projectId, sendAll, or dryRun.' },
      { status: 400 }
    );
  }

  try {
    const res = await runWeeklyPulseDigest({
      projectId,
      onlyScheduledEligible: Boolean(sendAll && !projectId),
      dryRun: Boolean(dryRun),
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 500 });
  } catch (err) {
    console.error('[api/admin/projects/weekly-pulse]', err);
    return NextResponse.json({ error: 'WEEKLY_PULSE_FAILED' }, { status: 500 });
  }
}
