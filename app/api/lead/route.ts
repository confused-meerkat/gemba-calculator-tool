import { NextResponse } from 'next/server';

/**
 * Lead capture endpoint.
 *
 * This is intentionally minimal. Wire it up to your CRM, email provider,
 * or a webhook by replacing the log/forward step below.
 *
 * Environment variables you may want to add:
 *   LEAD_WEBHOOK_URL   - a POST endpoint (Zapier, Make, custom API, etc.)
 *   LEAD_WEBHOOK_TOKEN - optional bearer token for the webhook
 *
 * The endpoint validates the payload minimally, never logs PII to the
 * console in production, and returns a 200 on success so the client
 * shows the confirmation state.
 */

interface LeadPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  result?: {
    score?: number;
    classification?: string;
    peopleDays?: number;
    totalHours?: number;
    coordinationHours?: number;
    duplicateEntryHours?: number;
    followUpHours?: number;
  };
}

const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function POST(request: Request) {
  let body: LeadPayload;

  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const company = (body.company ?? '').trim();

  if (!name || !email || !phone || !company) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  if (!isEmail(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  const payload = {
    lead: { name, email, phone, company },
    result: body.result ?? null,
    receivedAt: new Date().toISOString(),
  };

  // Optional webhook forward. This block is a no-op unless configured.
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (process.env.LEAD_WEBHOOK_TOKEN) {
        headers.Authorization = `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}`;
      }
      await fetch(webhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
    } catch {
      // Do not fail the user — log server-side only.
      if (process.env.NODE_ENV !== 'production') {
        console.warn('Lead webhook forward failed');
      }
    }
  } else if (process.env.NODE_ENV !== 'production') {
    // Local development visibility only.
    // eslint-disable-next-line no-console
    console.log('[lead received]', payload);
  }

  return NextResponse.json({ ok: true });
}
