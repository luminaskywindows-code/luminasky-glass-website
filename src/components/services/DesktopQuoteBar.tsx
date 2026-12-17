"use client";

import { useState } from "react";
import { Phone, CheckCircle2 } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { submitLead } from "@/lib/submit-lead";

/** Desktop-only quote form strip, right under a service page hero. Same submit as the site's other forms. */
export function DesktopQuoteBar({ service, title, inline = false }: { service: string; title: string; inline?: boolean }) {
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
      await submitLead({ name: name.trim(), phone: phone.trim(), service, message: note.trim(), form: "service_desktop_form" });
      setDone(true);
    } catch {
      setErr("Something went wrong. Please call us instead.");
    } finally {
      setSending(false);
    }
  }

  const input = "px-4 py-3 border border-gray-300 rounded-md text-gray-900 focus:ring-2 focus:ring-accent focus:border-transparent";
  const Wrap = inline ? "div" : "section";
  return (
    <Wrap className={inline ? "hidden md:block mb-6" : "hidden md:block bg-gray-50 border-b border-gray-200 px-8 py-10"} aria-label="Get your quote">
      <div id="desk-form" className={inline ? "bg-white rounded-xl shadow-lg p-5 scroll-mt-28" : "max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6 scroll-mt-28"}>
        {done ? (
          <div className="flex items-center justify-center gap-3 py-4">
            <CheckCircle2 className="w-7 h-7 text-green-600" aria-hidden="true" />
            <p className="text-gray-800 text-lg">Thanks, {name.split(" ")[0]}. We got your request and will call you back shortly.</p>
          </div>
        ) : (
          <>
            <p className={inline ? "text-primary font-bold text-xl mb-3" : "text-primary font-bold text-2xl text-center mb-5"}>{title}</p>
            <form onSubmit={send} noValidate className={inline ? "grid grid-cols-2 gap-2.5 [&>input:nth-of-type(3)]:col-span-2 [&>button]:col-span-2" : "grid grid-cols-[1fr_1fr_1.4fr_auto] gap-3"}>
              <label className="sr-only" htmlFor="dq-name">Name</label>
              <input id="dq-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className={input} />
              <label className="sr-only" htmlFor="dq-phone">Phone</label>
              <input id="dq-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className={input} />
              <label className="sr-only" htmlFor="dq-note">What needs fixing? (optional)</label>
              <input id="dq-note" name="message" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What needs fixing? (optional)" className={input} />
              <button type="submit" disabled={sending} className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3 rounded-md disabled:opacity-60 whitespace-nowrap">
                {sending ? "Sending..." : "Get Your Quote"}
              </button>
            </form>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-red-600">{err}</span>
              <a href={PHONE_HREF} className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline">
                <Phone className="w-4 h-4" aria-hidden="true" /> Or call {PHONE}
              </a>
            </div>
          </>
        )}
      </div>
    </Wrap>
  );
}
