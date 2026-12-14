interface GeminiResult {
  ok: boolean;
  text?: string;
  error?: string;
}

async function callGemini(prompt: string): Promise<GeminiResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.',
    };
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 900,
          },
        }),
      }
    );

    if (!res.ok) {
      const txt = await res.text();
      return { ok: false, error: `Gemini HTTP ${res.status}: ${txt.slice(0, 140)}` };
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) {
      return { ok: false, error: 'Gemini returned an empty response.' };
    }
    return { ok: true, text };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Gemini request failed.',
    };
  }
}

export async function generateProposalDraft(params: {
  clientName: string;
  service: string;
  budgetInr: number;
  notes?: string;
}): Promise<GeminiResult> {
  const prompt = [
    'You are the senior agency strategist at Vine B Digital (Ghaziabad, Delhi NCR).',
    'Write a crisp, client-ready scope & deliverables summary in plain English (no em-dashes, no fluff).',
    `Client: ${params.clientName}`,
    `Service: ${params.service}`,
    `Budget: INR ${params.budgetInr.toLocaleString('en-IN')}`,
    params.notes ? `Context: ${params.notes}` : '',
    'Include: 1) Objective (2 sentences), 2) 4-5 bullet deliverables, 3) Timeline & 100% client ownership note.',
  ]
    .filter(Boolean)
    .join('\n');

  return callGemini(prompt);
}

export async function generateWeeklyOwnerDigest(params: {
  totalLeads: number;
  newLeads: number;
  activeCompanies: number;
  paidInr: number;
  dueInr: number;
  overdueCount: number;
}): Promise<GeminiResult> {
  const prompt = [
    'You are the COO assistant for Vine B Digital.',
    'Summarize this agency snapshot in 4 short, actionable bullet points (no em-dashes, no invented metrics):',
    `- Total tracked leads: ${params.totalLeads} (${params.newLeads} in new stage)`,
    `- Active client companies: ${params.activeCompanies}`,
    `- Collected revenue: INR ${params.paidInr.toLocaleString('en-IN')}`,
    `- Pending receivables: INR ${params.dueInr.toLocaleString('en-IN')} (${params.overdueCount} overdue invoices)`,
    'Focus on immediate priorities: follow-ups, collections, and delivery.',
  ].join('\n');

  return callGemini(prompt);
}

export async function generateClientReportSummary(params: {
  companyName: string;
  month: string;
  clicks: number;
  impressions: number;
  sessions?: number;
}): Promise<GeminiResult> {
  const prompt = [
    `Write a 3-sentence executive summary for ${params.companyName}'s ${params.month} digital performance report (no em-dashes).`,
    `Observed metrics: ${params.clicks} organic clicks, ${params.impressions} impressions${
      typeof params.sessions === 'number' ? `, ${params.sessions} GA4 sessions` : ''
    }.`,
    'Keep it factual, encouraging, and focused on next month action items.',
  ].join('\n');

  return callGemini(prompt);
}
