"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * "Fix your crank" toy for the cranks page: a drawn casement window with its crank.
 * Broken: the handle spins but the window stays shut (a stripped crank).
 * After "Fix your crank" (shake + sparkles) turning the handle opens and closes the window.
 * Plain SVG, no libraries. On mobile it sits right under the H1 (.ba-strip), on desktop in the hero's right column.
 */

const CX = 160; // crank hub
const CY = 302;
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
  // Unique ids: the page has two of these (mobile + desktop); shared ids would point the visible one at the hidden one's gradients
  const uid = "cp" + useId().replace(/[^a-zA-Z0-9]/g, "");

  function pointerAngle(e: React.PointerEvent) {
    const svg = svgRef.current!;
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 320 - CX;
    const y = ((e.clientY - r.top) / r.height) * 372 - CY;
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

  // Phones: a touch that starts on the handle turns it and does not scroll the page. Touches anywhere else scroll as usual.
  // (touch-action on SVG parts is ignored by some phone browsers, so this blocks the scroll directly.)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let onHandle = false;
    const near = (t: Touch) => {
      const r = svg.getBoundingClientRect();
      const x = ((t.clientX - r.left) / r.width) * 320 - CX;
      const y = ((t.clientY - r.top) / r.height) * 372 - CY;
      return Math.hypot(x, y) < 78;
    };
    const start = (e: TouchEvent) => { onHandle = e.touches.length === 1 && near(e.touches[0]); if (onHandle) e.preventDefault(); };
    const move = (e: TouchEvent) => { if (onHandle) e.preventDefault(); };
    const end = () => { onHandle = false; };
    svg.addEventListener("touchstart", start, { passive: false });
    svg.addEventListener("touchmove", move, { passive: false });
    svg.addEventListener("touchend", end);
    svg.addEventListener("touchcancel", end);
    return () => {
      svg.removeEventListener("touchstart", start);
      svg.removeEventListener("touchmove", move);
      svg.removeEventListener("touchend", end);
      svg.removeEventListener("touchcancel", end);
    };
  }, []);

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
  const L = 44, R = 276, T = 36, B = 258;
  const rx = R - open * 120;
  const ry = open * 22;
  const sash = `${L},${T} ${rx},${T + ry} ${rx},${B - ry} ${L},${B}`;
  const arm = { x: L + (rx - L) * 0.62, y: B - ry * 0.62 };

  const hint = stage === "broken"
    ? spun > 200 ? "See? The handle spins, the window stays shut." : "Turn the handle"
    : fixed ? (open > 0.95 ? "Fully open. Turn it back to close." : "Now it works. Turn the handle.") : "";

  return (
    <div className={desktop ? "max-w-sm mx-auto" : "ba-strip md:hidden mb-4 w-full max-w-[260px] mx-auto"}>
      <div className={`relative rounded-xl overflow-hidden border border-white/20 shadow-lg bg-[#f4f1ec] ${stage === "shake" ? "fw-shake" : ""}`}>
        <svg ref={svgRef} viewBox="0 0 320 372" className="w-full h-auto block select-none" role="img"
          aria-label="Drawing of a casement window with a crank handle">
          <defs>
            <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f1ec" /><stop offset="1" stopColor="#e7e2da" />
            </linearGradient>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9fc4e8" /><stop offset="0.6" stopColor="#dbe9f6" /><stop offset="1" stopColor="#eef4f9" />
            </linearGradient>
            <linearGradient id={`${uid}-vinyl`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3e8ee" />
            </linearGradient>
            <linearGradient id={`${uid}-vinyl-v`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fbfcfd" /><stop offset="1" stopColor="#dfe5eb" />
            </linearGradient>
            <linearGradient id={`${uid}-stool-top`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e9eef3" /><stop offset="1" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id={`${uid}-stool-front`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3f5f8" /><stop offset="1" stopColor="#d6dde4" />
            </linearGradient>
            <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.32" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0.06" /><stop offset="1" stopColor="#cfe0ee" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c3c9cf" /><stop offset="0.5" stopColor="#8d959e" /><stop offset="1" stopColor="#6b737c" />
            </linearGradient>
            <linearGradient id={`${uid}-cover`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dce2e8" />
            </linearGradient>
            <linearGradient id={`${uid}-handle`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#eef1f4" /><stop offset="1" stopColor="#c9d0d7" />
            </linearGradient>
            <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#1e293b" floodOpacity="0.22" />
            </filter>
            <clipPath id={`${uid}-opening`}><rect x={L} y={T} width={R - L} height={B - T} /></clipPath>
          </defs>

          {/* wall */}
          <rect x="0" y="0" width="320" height="372" fill={`url(#${uid}-wall)`} />

          {/* casing trim around the window */}
          <rect x="16" y="10" width="288" height="262" rx="3" fill={`url(#${uid}-vinyl)`} filter={`url(#${uid}-shadow)`} />
          <rect x="24" y="18" width="272" height="250" rx="2" fill="none" stroke="#d3dae1" strokeWidth="1.5" />
          {/* frame */}
          <rect x={L - 10} y={T - 10} width={R - L + 20} height={B - T + 14} fill={`url(#${uid}-vinyl-v)`} stroke="#cfd7df" strokeWidth="1" />

          {/* outside */}
          <g clipPath={`url(#${uid}-opening)`}>
            <rect x={L} y={T} width={R - L} height={B - T} fill={`url(#${uid}-sky)`} />
            <rect x="58" y="150" width="46" height="112" fill="#b9c8d6" />
            <rect x="110" y="128" width="38" height="134" fill="#a9bacb" />
            <rect x="204" y="160" width="60" height="102" fill="#b4c3d2" />
            {[66, 76, 86, 118, 130, 214, 228, 242].map((x, i) => (
              <rect key={i} x={x} y={i % 2 ? 140 : 166} width="6" height="8" fill="#dbe6f0" opacity="0.8" />
            ))}
          </g>

          {/* operator arm: from the crank gear under the frame to the sash */}
          <g filter={`url(#${uid}-shadow)`}>
            <line x1="196" y1={B + 2} x2={arm.x} y2={arm.y} stroke={`url(#${uid}-metal)`} strokeWidth="7" strokeLinecap="round" />
            <circle cx={arm.x} cy={arm.y} r="3.5" fill="#7b838c" />
          </g>

          {/* sash edge (its thickness shows as it swings out) */}
          {open > 0.02 && (
            <polygon points={`${rx},${T + ry} ${rx + 4 + open * 9},${T + ry + 3} ${rx + 4 + open * 9},${B - ry - 3} ${rx},${B - ry}`} fill="#cfd6dd" />
          )}

          {/* sash */}
          <g filter={open > 0.02 ? `url(#${uid}-shadow)` : undefined}>
            {(() => {
              const inset = (f: number) => {
                const lx = L + 13, rxi = rx - 13 * (1 - open * 0.4);
                const t = (x: number) => ry * ((x - L) / Math.max(1, rx - L));
                return `${lx},${T + 13 + t(lx)} ${rxi},${T + 13 + t(rxi) * f} ${rxi},${B - 13 - t(rxi) * f} ${lx},${B - 13 - t(lx)}`;
              };
              const g = inset(1);
              const toPath = (pts: string) => "M " + pts.split(" ").join(" L ") + " Z";
              return (
                <>
                  <path d={`${toPath(sash)} ${toPath(g)}`} fillRule="evenodd" fill={`url(#${uid}-vinyl)`} stroke="#c9d1d9" strokeWidth="1" />
                  <polygon points={g} fill={`url(#${uid}-glass)`} stroke="#5b6670" strokeWidth="2.2" />
                  <polygon points={g} fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.7" transform="translate(0.8 0.8)" />
                </>
              );
            })()}
            {/* reflections */}
            <polygon points={`${L + 30},${T + 20 + ry * 0.1} ${L + 30 + (rx - L) * 0.28},${T + 20 + ry * 0.3} ${L + 30 + (rx - L) * 0.08},${B - 40} ${L + 22},${B - 60}`} fill="#ffffff" opacity="0.18" />
            <polygon points={`${L + 30 + (rx - L) * 0.36},${T + 22 + ry * 0.4} ${L + 30 + (rx - L) * 0.42},${T + 22 + ry * 0.45} ${L + 30 + (rx - L) * 0.2},${B - 30} ${L + 30 + (rx - L) * 0.15},${B - 32}`} fill="#ffffff" opacity="0.22" />
            {/* hinge side lock keepers */}
            <rect x={L + 2} y={T + 40} width="5" height="16" rx="1.5" fill="#e6ebf0" stroke="#c4ccd4" strokeWidth="0.8" />
            <rect x={L + 2} y={B - 60} width="5" height="16" rx="1.5" fill="#e6ebf0" stroke="#c4ccd4" strokeWidth="0.8" />
          </g>

          {/* interior stool (sill) */}
          <polygon points={`${L - 18},${B + 4} ${R + 18},${B + 4} ${R + 34},${B + 22} ${L - 34},${B + 22}`} fill={`url(#${uid}-stool-top)`} stroke="#d1d8df" strokeWidth="1" />
          <rect x={L - 34} y={B + 22} width={R - L + 68} height="14" fill={`url(#${uid}-stool-front)`} stroke="#cdd5dc" strokeWidth="1" />
          <rect x={L - 34} y={B + 36} width={R - L + 68} height="4" fill="#1e293b" opacity="0.07" />

          {/* crank cover */}
          <g filter={`url(#${uid}-shadow)`}>
            <path d={`M ${CX - 30} ${B + 8} h 60 q 8 0 8 8 v 28 q 0 12 -12 12 h -52 q -12 0 -12 -12 v -28 q 0 -8 8 -8 z`} fill={`url(#${uid}-cover)`} stroke="#c9d1d9" strokeWidth="1" />
          </g>

          {/* folding crank handle */}
          <g style={{ touchAction: "none", cursor: "grab" }} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            <circle cx={CX} cy={CY} r="76" fill="transparent" />
            <g transform={`rotate(${angle} ${CX} ${CY})`} filter={`url(#${uid}-shadow)`}>
              <path d={`M ${CX - 7} ${CY - 6} L ${CX + 44} ${CY - 4.5} Q ${CX + 50} ${CY} ${CX + 44} ${CY + 4.5} L ${CX - 7} ${CY + 6} Z`} fill={`url(#${uid}-handle)`} stroke="#c3cbd3" strokeWidth="1" />
              <rect x={CX + 38} y={CY - 4} width="18" height="10" rx="4" fill="#f7f9fb" stroke="#c3cbd3" strokeWidth="1" transform={`rotate(90 ${CX + 47} ${CY + 1})`} />
            </g>
            <circle cx={CX} cy={CY} r="9" fill={`url(#${uid}-cover)`} stroke="#bfc8d1" strokeWidth="1.2" />
            <circle cx={CX} cy={CY} r="2.5" fill="#9aa3ad" />
            {stage === "broken" && spun < 30 && (
              <path d={`M ${CX + 60} ${CY - 26} A 66 66 0 0 1 ${CX + 40} ${CY + 52}`} fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="5 5" opacity="0.9">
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

        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded text-white ${fixed ? "bg-accent" : "bg-primary"}`}>
          {fixed ? "Fixed" : "Stripped crank"}
        </span>

        {(stage === "broken" || stage === "shake") && (
          <button onClick={fix} className="absolute left-1/2 -translate-x-1/2 top-[30%] h-10 px-4 text-sm inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold rounded-full shadow-xl active:scale-95 transition-transform whitespace-nowrap">
            <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
            Fix your crank
          </button>
        )}
      </div>
      <p className="mt-1.5 min-h-[1.25rem] text-center text-sm font-semibold text-blue-100" aria-live="polite">{hint}</p>
    </div>
  );
}
