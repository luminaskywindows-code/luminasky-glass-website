"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * "Fix your crank" toy for the cranks page: a drawn casement window with its crank.
 * Broken: the handle spins but the window stays shut (a stripped crank).
 * After "Fix your crank" (shake + sparkles) turning the handle opens and closes the window.
 * Plain SVG, no libraries. On mobile it sits right under the H1 (.ba-strip), on desktop in the hero's right column.
 */

const CX = 160; // crank hub
const CY = 318;
const TURNS_TO_OPEN = 2.5;

const SPARKS = Array.from({ length: 26 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { x: 6 + r(1) * 88, y: 6 + r(2) * 80, size: 8 + r(3) * 14, delay: Math.round(r(4) * 600), dur: 600 + Math.round(r(5) * 400) };
});

export function CrankPlay({ desktop = false }: { desktop?: boolean }) {
  const [stage, setStage] = useState<"broken" | "shake" | "sparkle" | "fixed">("broken");
  const [angle, setAngle] = useState(0); // handle angle, degrees
  const [open, setOpen] = useState(0); // 0 closed .. 1 fully open
  const [spun, setSpun] = useState(0); // how much they turned it while broken
  const drag = useRef<{ last: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const scrolled = useRef(false);
  const fixed = stage === "fixed";

  function pointerAngle(e: React.PointerEvent) {
    const svg = svgRef.current!;
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 320 - CX;
    const y = ((e.clientY - r.top) / r.height) * 400 - CY;
    return (Math.atan2(y, x) * 180) / Math.PI;
  }

  function onDown(e: React.PointerEvent) {
    if (stage === "shake" || stage === "sparkle") return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { last: pointerAngle(e) };
  }
  function onMove(e: React.PointerEvent) {
    if (!drag.current) return;
    const a = pointerAngle(e);
    let d = a - drag.current.last;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    drag.current.last = a;
    setAngle((v) => v + d);
    if (fixed) setOpen((o) => Math.min(1, Math.max(0, o + d / (360 * TURNS_TO_OPEN))));
    else setSpun((s) => s + Math.abs(d));
  }
  function onUp() { drag.current = null; }

  function fix() {
    if (stage !== "broken") return;
    setStage("shake");
    setTimeout(() => setStage("sparkle"), 450);
    setTimeout(() => setStage("fixed"), 1600);
    try { window.gtag?.("event", "crank_fix", { event_label: "cranks" }); } catch { /* no analytics */ }
  }

  // After the fix: show it working (open the window a bit), then the first time take them to the form
  useEffect(() => {
    if (!fixed) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1200);
      const ease = 1 - Math.pow(1 - k, 3);
      setOpen(0.65 * ease);
      setAngle(0.65 * ease * 360 * TURNS_TO_OPEN);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    let seen = scrolled.current;
    try { seen = seen || sessionStorage.getItem("ls_crank_scrolled") === "1"; } catch { /* storage blocked */ }
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!seen) {
      scrolled.current = true;
      try { sessionStorage.setItem("ls_crank_scrolled", "1"); } catch { /* storage blocked */ }
      t = setTimeout(() => {
        const el = ["mhq-form", "desk-form"].map((id) => document.getElementById(id)).find((x) => x && x.offsetParent !== null);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 3200);
    }
    return () => { cancelAnimationFrame(raf); if (t) clearTimeout(t); };
  }, [fixed]);

  // Sash: hinged on the left, swings out. Right edge comes in and gets shorter as it opens (perspective).
  const L = 44, R = 276, T = 40, B = 262;
  const rx = R - open * 120;
  const ry = open * 22;
  const sash = `${L},${T} ${rx},${T + ry} ${rx},${B - ry} ${L},${B}`;
  const arm = { x: L + (rx - L) * 0.62, y: B - ry * 0.62 };
  const handle = { x: CX + 46 * Math.cos((angle * Math.PI) / 180), y: CY + 46 * Math.sin((angle * Math.PI) / 180) };

  const hint = stage === "broken"
    ? spun > 200 ? "See? The handle spins, the window stays shut." : "Turn the handle"
    : fixed ? (open > 0.95 ? "Fully open. Turn it back to close." : "Now it works. Turn the handle.") : "";

  return (
    <div className={desktop ? "max-w-md mx-auto" : "ba-strip md:hidden mb-4"}>
      <div className={`relative rounded-xl overflow-hidden border border-white/20 shadow-lg bg-[#eef2f6] ${stage === "shake" ? "fw-shake" : ""}`}>
        <svg ref={svgRef} viewBox="0 0 320 400" className="w-full h-auto block select-none" role="img"
          aria-label="Drawing of a casement window with a crank handle">
          <defs>
            <linearGradient id="cp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bfe3ff" />
              <stop offset="0.7" stopColor="#e6f4ff" />
              <stop offset="1" stopColor="#cde8c4" />
            </linearGradient>
            <linearGradient id="cp-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d9ecf7" stopOpacity="0.95" />
              <stop offset="0.45" stopColor="#f5fbff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#c7dfee" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* wall and outside */}
          <rect x="0" y="0" width="320" height="400" fill="#efe9e1" />
          <rect x="30" y="26" width="260" height="250" rx="4" fill="#ffffff" stroke="#d5dbe2" strokeWidth="2" />
          <rect x={L} y={T} width={R - L} height={B - T} fill="url(#cp-sky)" />
          <path d={`M${L} ${B - 40} Q 120 ${B - 70} 200 ${B - 45} T ${R} ${B - 55} L ${R} ${B} L ${L} ${B} Z`} fill="#a8d59a" opacity="0.8" />

          {/* operator arm (under the sash) */}
          <line x1={CX + 12} y1={B + 2} x2={arm.x} y2={arm.y} stroke="#8b96a3" strokeWidth="6" strokeLinecap="round" />

          {/* sash */}
          <polygon points={sash} fill="url(#cp-glass)" stroke="#ffffff" strokeWidth="12" strokeLinejoin="round" />
          <polygon points={sash} fill="none" stroke="#c9d2db" strokeWidth="1.5" />
          <line x1={L + 30} y1={T + 30} x2={L + 30 + (rx - L) * 0.35} y2={T + 12 + ry} stroke="#ffffff" strokeWidth="5" opacity="0.7" strokeLinecap="round" />

          {/* sill and crank cover */}
          <rect x="18" y="270" width="284" height="22" rx="4" fill="#ffffff" stroke="#d5dbe2" strokeWidth="2" />
          <rect x={CX - 34} y="282" width="68" height="40" rx="12" fill="#ffffff" stroke="#cfd6de" strokeWidth="2" />

          {/* crank handle */}
          <g style={{ touchAction: "none", cursor: "grab" }} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            <circle cx={CX} cy={CY} r="74" fill="transparent" />
            <line x1={CX} y1={CY} x2={handle.x} y2={handle.y} stroke="#ffffff" strokeWidth="13" strokeLinecap="round" />
            <line x1={CX} y1={CY} x2={handle.x} y2={handle.y} stroke="#dfe5eb" strokeWidth="13" strokeLinecap="round" opacity="0.35" />
            <circle cx={handle.x} cy={handle.y} r="11" fill="#ffffff" stroke="#cfd6de" strokeWidth="2" />
            <circle cx={CX} cy={CY} r="10" fill="#f3f5f7" stroke="#cfd6de" strokeWidth="2" />
            {stage === "broken" && spun < 30 && (
              <path d={`M ${CX + 58} ${CY - 26} A 64 64 0 0 1 ${CX + 40} ${CY + 50}`} fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="5 5" markerEnd="" opacity="0.9">
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.8s" repeatCount="indefinite" />
              </path>
            )}
          </g>
        </svg>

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

        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded text-white ${fixed ? "bg-green-500" : "bg-black/60"}`}>
          {fixed ? "Fixed" : "Stripped crank"}
        </span>
        {hint && <p className="absolute bottom-2 inset-x-2 text-center text-sm font-semibold text-slate-700 pointer-events-none">{hint}</p>}

        {(stage === "broken" || stage === "shake") && (
          <button onClick={fix} className="absolute left-1/2 -translate-x-1/2 top-[30%] h-11 px-5 inline-flex items-center gap-2 bg-primary text-white font-bold rounded-full shadow-xl active:scale-95 transition-transform whitespace-nowrap">
            <Sparkles className="w-4 h-4 text-accent-light" aria-hidden="true" />
            Fix your crank
          </button>
        )}
      </div>
    </div>
  );
}
