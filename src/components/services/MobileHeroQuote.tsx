"use client";

import { useState } from "react";
import { Phone, CheckCircle2, ShieldCheck } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { submitLead } from "@/lib/submit-lead";

/**
 * Mobile-only hero (under 768px) for service pages: warranty line, a short quote form and one call button.
 * Sits right under the H1; the page's own intro, price line, checklist and photo/WhatsApp buttons move below it
 * (see .svc-hero in globals.css). Desktop never shows this.
 * The phone number is the site's main number; SourceTracker swaps it for the ads / organic tracking number as on every page.
 */
export function MobileHeroQuote({
  warranty = "2 years parts and labour, up to 5 years on glass",
  service,
  emergency = false,
  formTitle,
}: {
  warranty?: string;
  service: string;
  /** Emergency page: red "Call Now" button. */
  emergency?: boolean;
  /** Optional heading inside the form card, above the fields. */
  formTitle?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setErr("Please enter your name");
    if (!/^[\d\s\-\+\(\)]{10,15}$/.test(phone.trim())) return setErr("Please enter a valid phone number");
    setErr(null);
    setSending(true);
    try {
      await submitLead({ name: name.trim(), phone: phone.trim(), service, message: note.trim(), form: "service_mobile_hero" });
      setDone(true);
    } catch {
      setErr("Something went wrong. Please call us instead.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mhq md:hidden">
      <div className="flex items-center gap-2.5 bg-green-500/15 border border-green-400/50 rounded-lg px-3.5 py-2.5 mb-4">
        <ShieldCheck className="w-6 h-6 text-green-400 shrink-0" aria-hidden="true" />
        <p className="text-white font-semibold text-[1.05rem] leading-snug">{warranty}</p>
      </div>

      <div id="mhq-form" className="bg-white rounded-xl shadow-lg p-4 mb-3 scroll-mt-24">
        {formTitle && !done && <p className="text-primary font-bold text-lg text-center mb-3">{formTitle}</p>}
        {done ? (
          <div className="flex items-start gap-3 py-2">
            <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" aria-hidden="true" />
            <p className="text-gray-800 text-sm leading-relaxed">
              Thanks, {name.split(" ")[0]}. We got your request and will call you back shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={send} noValidate className="space-y-2.5">
            <label className="sr-only" htmlFor="mhq-name">Name</label>
            <input id="mhq-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Name" className="w-full px-3.5 py-3 border border-gray-300 rounded-md text-gray-900 text-base focus:ring-2 focus:ring-accent focus:border-transparent" />
            <label className="sr-only" htmlFor="mhq-phone">Phone</label>
            <input id="mhq-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone" className="w-full px-3.5 py-3 border border-gray-300 rounded-md text-gray-900 text-base focus:ring-2 focus:ring-accent focus:border-transparent" />
            <label className="sr-only" htmlFor="mhq-note">What needs fixing? (optional)</label>
            <input id="mhq-note" name="message" value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="What needs fixing? (optional)" className="w-full px-3.5 py-3 border border-gray-300 rounded-md text-gray-900 text-base focus:ring-2 focus:ring-accent focus:border-transparent" />
            {err && <p className="text-red-600 text-sm">{err}</p>}
            <button type="submit" disabled={sending}
              className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-md disabled:opacity-60">
              {sending ? "Sending..." : "Get Your Quote"}
            </button>
          </form>
        )}
      </div>

      <a href={PHONE_HREF}
        className={emergency
          ? "flex w-full items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-md shadow-lg mb-6"
          : "flex w-full items-center justify-center gap-2 bg-white/10 border-2 border-white/70 text-white font-bold py-3 rounded-md mb-6"}>
        <Phone className="w-5 h-5" aria-hidden="true" />
        {emergency ? `Call Now ${PHONE}` : `Call ${PHONE}`}
      </a>
    </div>
  );
}
