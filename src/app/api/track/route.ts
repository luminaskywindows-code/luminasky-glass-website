import { NextRequest, NextResponse } from "next/server";

/** Forwards one anonymous website visit to the Hub (Website Funnel page). The secret stays on the server. */
export async function POST(req: NextRequest) {
  const lead = process.env.HUB_LEAD_WEBHOOK_URL;
  if (!lead) return NextResponse.json({ ok: true, skipped: true });
  const url = lead.replace("/website-lead", "/site-session");
  try {
    const text = await req.text();
    if (text.length > 20000) return NextResponse.json({ ok: false }, { status: 413 });
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-webhook-secret": process.env.HUB_WEBHOOK_SECRET || "" },
      body: text,
      signal: ctrl.signal,
    }).finally(() => clearTimeout(t));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
