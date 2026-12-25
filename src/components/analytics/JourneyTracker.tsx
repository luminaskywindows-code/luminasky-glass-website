"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { flushTime, onVisibilityChange, recordPage } from "@/lib/visit-journey";
import { sendSession, sessionInteracted, sessionMark, sessionPage, sessionVisibility, startPulse } from "@/lib/site-session";

/**
 * Remembers which pages the visitor read (in their own browser), so a lead arrives in the Hub with that context,
 * and reports each visit anonymously for the Hub's Website Funnel page.
 */
export function JourneyTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    recordPage(pathname);
    sessionPage(pathname);
    // a contact form on screen counts as reaching the form
    let io: IntersectionObserver | null = null;
    const t = setTimeout(() => {
      const forms = document.querySelectorAll("form");
      if (!forms.length || !("IntersectionObserver" in window)) return;
      io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { sessionMark("saw_contact"); io?.disconnect(); }
      }, { threshold: 0.4 });
      forms.forEach((f) => io!.observe(f));
    }, 1200);
    return () => { clearTimeout(t); io?.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    const onVis = () => { onVisibilityChange(); sessionVisibility(); };
    const onHide = () => { flushTime(); sendSession(); };
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest?.("form") && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) sessionMark("form_started");
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.href.startsWith("tel:")) sessionMark("phone_click", true);
      else if (/wa\.me|whatsapp\.com/.test(a.href)) sessionMark("whatsapp_click", true);
    };
    // first real interaction (scroll, click, touch, key): bots that only load the page never do this
    const INTERACT = ["scroll", "pointerdown", "touchstart", "keydown"] as const;
    const onInteract = () => {
      sessionInteracted();
      INTERACT.forEach((ev) => window.removeEventListener(ev, onInteract, true));
    };
    INTERACT.forEach((ev) => window.addEventListener(ev, onInteract, { capture: true, passive: true }));
    const stopPulse = startPulse();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onHide);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("click", onClick, true);
    return () => {
      stopPulse();
      INTERACT.forEach((ev) => window.removeEventListener(ev, onInteract, true));
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
