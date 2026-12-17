"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_HREF } from "@/lib/constants";
import { sessionMark } from "@/lib/site-session";

const KEY = "ls_crank_nudge_seen";
const DELAY_MS = 40000;

/** A small bar after 40 seconds on the cranks page: send a photo on WhatsApp for a price range. Once per visitor, easy to close. */
export function CrankNudge() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) || /[?&]internal=1/.test(location.search)) return;
    } catch {
      /* storage blocked: still fine to show once */
    }
    let shownAt: number | null = null;
    let visibleMs = 0;
    let since = document.visibilityState === "visible" ? Date.now() : null;
    const tick = setInterval(() => {
      if (since != null) { visibleMs += Date.now() - since; since = Date.now(); }
      if (visibleMs >= DELAY_MS && shownAt == null) {
        shownAt = Date.now();
        setShow(true);
        sessionMark("nudge_shown");
        try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
        clearInterval(tick);
      }
    }, 1000);
    const onVis = () => { since = document.visibilityState === "visible" ? Date.now() : null; };
    document.addEventListener("visibilitychange", onVis);
    return () => { clearInterval(tick); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  if (!show) return null;
  const href = WHATSAPP_HREF.replace(/text=[^&]*/, "text=" + encodeURIComponent("Hi, here's a photo of my window crank. Can you send me a price range?"));

  return (
    <div role="dialog" aria-label="Price range from a photo"
      className="fixed z-40 left-3 right-3 bottom-20 md:bottom-28 md:left-auto md:right-6 md:max-w-sm bg-white border border-gray-200 shadow-xl rounded-2xl p-4">
      <button type="button" onClick={() => setShow(false)} aria-label="Close"
        className="absolute top-2 right-3 text-gray-400 hover:text-gray-700 text-xl leading-none">×</button>
      <p className="font-semibold text-gray-900 pr-6">Not sure what it will cost?</p>
      <p className="text-sm text-gray-600 mt-1 leading-relaxed">
        Send us a photo of the crank with the window open, and we&apos;ll text you a price range.
      </p>
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => sessionMark("nudge_clicked", true)}
        className="mt-3 inline-flex items-center justify-center w-full rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold text-sm px-4 py-2.5">
        Send a photo on WhatsApp
      </a>
    </div>
  );
}
