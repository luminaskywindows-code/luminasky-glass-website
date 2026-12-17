"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Sparkles, RotateCcw } from "lucide-react";

/**
 * Mobile-only "Fix your glass" card for the foggy windows hero.
 * Two real photos of the same window (foggy, then after we replaced the glass), cropped to the same glass area.
 * Tapping the button shakes the glass, a burst of sparkles runs over it, and the clear photo comes up under them.
 * Sits inside .svc-hero, right after the H1.
 */

// Fixed sparkle positions (so the server and the browser draw the same thing)
const SPARKS = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { x: 4 + r(1) * 92, y: 6 + r(2) * 88, size: 8 + r(3) * 16, delay: Math.round(r(4) * 650), dur: 600 + Math.round(r(5) * 400) };
});

export function FogWipe({ before, after, alt, desktop = false }: { before: string; after: string; alt: string; desktop?: boolean }) {
  const [stage, setStage] = useState<"fog" | "shake" | "sparkle" | "clear">("fog");
  const scrolled = useRef(false);

  function fix() {
    if (stage !== "fog") return;
    setStage("shake");
    setTimeout(() => setStage("sparkle"), 450);
    setTimeout(() => setStage("clear"), 1700);
    // First time only: after they see the clear glass for a few seconds, take them down to the quote form
    let seen = scrolled.current;
    try { seen = seen || sessionStorage.getItem("ls_fog_scrolled") === "1"; } catch { /* storage blocked */ }
    if (!seen) {
      scrolled.current = true;
      try { sessionStorage.setItem("ls_fog_scrolled", "1"); } catch { /* storage blocked */ }
      setTimeout(() => {
        // the form the visitor can see: the mobile hero form, or the desktop form under the hero
        const el = ["mhq-form", "desk-form"].map((id) => document.getElementById(id)).find((x) => x && x.offsetParent !== null);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 3700);
    }
    try { window.gtag?.("event", "fog_wipe", { event_label: "foggy-windows" }); } catch { /* no analytics */ }
  }

  const showAfter = stage === "sparkle" || stage === "clear";
  return (
    <div className={desktop ? "max-w-md mx-auto" : "ba-strip md:hidden mb-4"}>
      <div className={`relative aspect-[760/1007] rounded-xl overflow-hidden border border-white/20 shadow-lg ${stage === "shake" ? "fw-shake" : ""}`}>
        <Image src={before} alt={`${alt}, before`} fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0" style={{ opacity: showAfter ? 1 : 0, transition: "opacity 1000ms ease-in-out 150ms" }}>
          <Image src={after} alt={`${alt}, after`} fill sizes="100vw" className="object-cover" priority />
        </div>

        {stage === "sparkle" && (
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 fw-shine" />
            {SPARKS.map((s, i) => (
              <svg key={i} viewBox="0 0 24 24" className="absolute fw-spark"
                style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, animationDelay: `${s.delay}ms`, animationDuration: `${s.dur}ms` }}>
                <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="white" />
              </svg>
            ))}
          </div>
        )}

        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded text-white transition-colors duration-300 ${stage === "clear" ? "bg-green-500" : "bg-black/60"}`}>
          {stage === "clear" ? "After" : "Before"}
        </span>

        {(stage === "fog" || stage === "shake") && (
          <button onClick={fix} className="absolute inset-0 m-auto h-11 w-fit px-5 inline-flex items-center gap-2 bg-white text-primary font-bold rounded-full shadow-xl active:scale-95 transition-transform">
            <Sparkles className="w-4 h-4 text-accent" aria-hidden="true" />
            Fix your glass
          </button>
        )}
        {stage === "clear" && (
          <button onClick={() => setStage("fog")} aria-label="Show the foggy glass again"
            className="absolute bottom-2 right-2 inline-flex items-center gap-1 text-xs text-white bg-black/50 px-2 py-1 rounded-full" style={{ animation: "fadeIn 300ms both" }}>
            <RotateCcw className="w-3 h-3" aria-hidden="true" /> Again
          </button>
        )}
      </div>
    </div>
  );
}
