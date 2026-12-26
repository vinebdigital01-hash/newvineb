interface GeminiResult {
  ok: boolean;
  text?: string;
  error?: string;
}

async function discoverFlashModel(apiKey: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const match = (data.models || []).find(
      (m) =>
        m.name &&
        m.name.includes('flash') &&
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent')
    );
    return match?.name ? match.name.replace(/^models\//, '') : null;
  } catch {
    return null;
  }
}

async function callGemini(prompt: string): Promise<GeminiResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.',
    };
  }

  const runWithModel = async (model: string) =>
    fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`,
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

  try {
    const primaryModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    let res = await runWithModel(primaryModel);

    if (res.status === 404) {
      const discovered = await discoverFlashModel(apiKey);
      if (discovered && discovered !== primaryModel) {
        res = await runWithModel(discovered);
      }
    }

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

export interface ParsedRevisionFields {
  whereProblem: string;
  expectedOutcome: string;
  howItShouldWork: string;
  justification: string;
  source: 'gemini' | 'fallback';
}

function safeExtractJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = raw.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * Converts a natural Hinglish or English voice transcript into the 4 structured
 * justified revision fields required by Vine B Digital's revision workflow.
 * Falls back cleanly to a deterministic split if GEMINI_API_KEY is unset.
 */
export async function parseHinglishRevisionVoice(
  transcript: string
): Promise<ParsedRevisionFields> {
  const clean = transcript.replace(/\s+/g, ' ').trim();
  const fallback: ParsedRevisionFields = {
    whereProblem: clean.slice(0, 120) || 'Ongoing project page / section',
    expectedOutcome: clean.slice(0, 260),
    howItShouldWork: 'Please implement the change clearly as described in this voice note.',
    justification:
      clean.length >= 16
        ? `Client voice note context: ${clean.slice(0, 320)}`
        : 'Client requested this adjustment for improved clarity and conversions.',
    source: 'fallback',
  };

  if (!process.env.GEMINI_API_KEY || clean.length < 6) {
    return fallback;
  }

  const prompt = [
    'Convert this Indian client voice note (Hinglish or English) into a strict JSON object with exactly 4 keys:',
    '{"whereProblem":"...","expectedOutcome":"...","howItShouldWork":"...","justification":"..."}',
    'Rules:',
    '- Output ONLY valid JSON, no markdown, no em-dashes.',
    '- Write clear, concise English or light Hinglish matching what the client actually said.',
    '- Do not invent bugs or features not mentioned; infer minimal practical formatting only if implied.',
    '- whereProblem: exact page/section/device (max 240 chars, min 4 chars).',
    '- expectedOutcome: what should change (max 600 chars, min 5 chars).',
    '- howItShouldWork: layout/behavior detail (max 800 chars, min 5 chars).',
    '- justification: business/user reason why needed (max 800 chars, min 12 chars).',
    `Voice note transcript: "${clean.slice(0, 1800)}"`,
  ].join('\n');

  const res = await callGemini(prompt);
  if (!res.ok || !res.text) return fallback;
  const parsed = safeExtractJsonObject(res.text);
  if (!parsed) return fallback;

  const str = (k: string, fb: string, max: number) => {
    const v = typeof parsed[k] === 'string' ? (parsed[k] as string).trim() : '';
    return v.length >= 4 ? v.slice(0, max) : fb;
  };

  return {
    whereProblem: str('whereProblem', fallback.whereProblem, 300),
    expectedOutcome: str('expectedOutcome', fallback.expectedOutcome, 800),
    howItShouldWork: str('howItShouldWork', fallback.howItShouldWork, 1200),
    justification: str('justification', fallback.justification, 1500),
    source: 'gemini',
  };
}

export interface RevisionScopeCheck {
  verdict: 'in_scope' | 'needs_review' | 'out_of_scope' | 'unchecked';
  reason: string;
  suggestedAddonInr?: number;
}

/**
 * Neutral internal scope-creep check comparing a submitted revision against the client's
 * active/signed proposal scope. Never blocks the client; surfaces a heads-up in Admin CRM.
 */
export async function checkRevisionScopeWithAi(params: {
  projectName: string;
  proposalText: string;
  whereProblem: string;
  expectedOutcome: string;
  howItShouldWork: string;
  justification: string;
}): Promise<RevisionScopeCheck> {
  if (!params.proposalText.trim()) {
    return {
      verdict: 'unchecked',
      reason: 'No signed proposal scope text attached to compare against.',
    };
  }
  if (!process.env.GEMINI_API_KEY) {
    return {
      verdict: 'needs_review',
      reason: 'Compare manually with signed proposal (AI key not configured).',
    };
  }

  const prompt = [
    'You are an internal delivery lead at Vine B Digital (India digital agency).',
    'Compare a client revision request against the signed Proposal Scope.',
    'Return ONLY valid JSON: {"verdict":"in_scope"|"needs_review"|"out_of_scope","reason":"1 short factual sentence, no em-dashes","suggestedAddonInr":number_or_0}',
    'Guidelines:',
    '- Styling tweaks, text fixes, mobile spacing, bug fixes inside listed pages = "in_scope".',
    '- Ambiguous changes or expanded sections = "needs_review".',
    '- Brand new pages, login systems, payment integrations, CRM/ERP modules, or SEO retainers not in scope = "out_of_scope" with realistic INR add-on estimate (e.g. 2500 to 15000).',
    `Project: ${params.projectName}`,
    `Signed Proposal Scope:\n${params.proposalText.slice(0, 2200)}`,
    `Client Revision:\nWhere: ${params.whereProblem}\nExpected: ${params.expectedOutcome}\nHow: ${params.howItShouldWork}\nJustification: ${params.justification}`,
  ].join('\n');

  const res = await callGemini(prompt);
  if (!res.ok || !res.text) {
    return { verdict: 'needs_review', reason: 'AI check unavailable; review manually.' };
  }
  const parsed = safeExtractJsonObject(res.text);
  if (!parsed) {
    return { verdict: 'needs_review', reason: 'AI output unclear; review manually.' };
  }

  const rawVerdict = String(parsed.verdict || '');
  const verdict: RevisionScopeCheck['verdict'] =
    rawVerdict === 'in_scope' || rawVerdict === 'out_of_scope' || rawVerdict === 'needs_review'
      ? rawVerdict
      : 'needs_review';
  const reason =
    typeof parsed.reason === 'string' && parsed.reason.trim()
      ? parsed.reason.trim().slice(0, 260)
      : 'Review against signed proposal milestones.';
  const rawPrice = Number(parsed.suggestedAddonInr);
  const suggestedAddonInr =
    verdict === 'out_of_scope' && Number.isFinite(rawPrice) && rawPrice >= 500
      ? Math.round(rawPrice)
      : undefined;

  return { verdict, reason, ...(suggestedAddonInr ? { suggestedAddonInr } : {}) };
}
