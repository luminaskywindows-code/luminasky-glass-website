"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { flushTime, onVisibilityChange, recordPage } from "@/lib/visit-journey";

/** Remembers which pages the visitor read (in their own browser), so a lead arrives in the Hub with that context. */
export function JourneyTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) recordPage(pathname);
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", flushTime);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", flushTime);
    };
  }, []);

  return null;
}
