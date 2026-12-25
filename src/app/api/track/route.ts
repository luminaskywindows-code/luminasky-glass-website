import { NextRequest, NextResponse } from "next/server";

/**
 * Forwards one anonymous website visit to the Hub (Website Funnel page). The secret stays on the server.
 * Adds the browser's user agent and the country (Vercel's x-vercel-ip-country, two letters) so the Hub
 * can spot bots. The IP address is never read, sent or stored.
 * Any failure here only affects the stats: the page, the form, call and WhatsApp never wait on this route.
 */
export async function POST(req: NextRequest) {
  const lead = process.env.HUB_LEAD_WEBHOOK_URL;
  if (!lead) return NextResponse.json({ ok: true, skipped: true });
  const url = lead.replace("/website-lead", "/site-session");
  try {
    let text = await req.text();
    if (text.length > 20000) return NextResponse.json({ ok: false }, { status: 413 });
    try {
      const body = JSON.parse(text);
      if (body && typeof body === "object" && !Array.isArray(body)) {
        const ua = (req.headers.get("user-agent") || "").slice(0, 300);
        const country = (req.headers.get("x-vercel-ip-country") || "").trim().toUpperCase();
        body.user_agent = ua;
        if (/^[A-Z]{2}$/.test(country)) body.country = country;
        text = JSON.stringify(body);
      }
    } catch {
      /* not JSON: forward as it came */
    }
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
