import type { Request, Response } from 'express';

/** Fields each form may send, with the longest text we accept. */
const FORMS: Record<string, { required: string[]; fields: Record<string, number> }> = {
  newsletter: { required: ['email'], fields: { email: 200, language: 2 } },
  event: {
    required: ['name', 'startDate', 'endDate', 'venue', 'email'],
    fields: { name: 200, startDate: 10, endDate: 10, venue: 300, activity: 40, link: 500, details: 2000, email: 200, language: 2 },
  },
};

// Light spam protection: at most 10 messages per address every 10 minutes
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
let windowStart = Date.now();
let hits = new Map<string, number>();
function isRateLimited(ip: string): boolean {
  if (Date.now() - windowStart > WINDOW_MS) {
    windowStart = Date.now();
    hits = new Map();
  }
  const count = (hits.get(ip) || 0) + 1;
  hits.set(ip, count);
  return count > MAX_PER_WINDOW;
}

export async function handleForm(req: Request, res: Response) {
  const kind = String(req.params.kind);
  const form = Object.hasOwn(FORMS, kind) ? FORMS[kind] : undefined;
  if (!form) return res.status(404).json({ error: 'Not found' });
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Hidden field that only bots fill in: pretend it worked, save nothing
  if (body.website) return res.json({ success: true });
  if (isRateLimited(req.ip || 'unknown')) return res.status(429).json({ error: 'Too many requests' });

  const record: Record<string, string> = {};
  for (const [field, limit] of Object.entries(form.fields)) {
    record[field] = typeof body[field] === 'string' ? body[field].trim().slice(0, limit) : '';
  }
  const datesOk = kind !== 'event' || (/^\d{4}-\d\d-\d\d$/.test(record.startDate) && /^\d{4}-\d\d-\d\d$/.test(record.endDate) && record.endDate >= record.startDate);
  const linkOk = !record.link || /^https?:\/\//i.test(record.link);
  if (form.required.some((f) => !record[f]) || !/^\S+@\S+\.\S+$/.test(record.email) || !datesOk || !linkOk) {
    return res.status(400).json({ error: 'Please check the form' });
  }

  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_WEBHOOK_SECRET;
  if (!url || !secret) return res.status(503).json({ error: 'Forms are not connected yet' });

  record.sentAt = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  try {
    const reply = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, form: kind, record }),
      signal: AbortSignal.timeout(20_000),
    });
    // Apps Script answers 200 even for failures, so only an explicit ok counts
    const result: any = await reply.json().catch(() => null);
    if (!reply.ok || result?.ok !== true) throw new Error(`Sheet did not confirm (HTTP ${reply.status}, ${result?.error || 'unexpected reply'})`);
    return res.json({ success: true });
  } catch (err: any) {
    console.error(`${kind} form not saved:`, err?.message || err);
    return res.status(502).json({ error: 'Could not save' });
  }
}
