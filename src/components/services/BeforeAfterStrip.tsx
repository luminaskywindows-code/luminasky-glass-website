import Image from "next/image";

/** Mobile-only before/after pair under the H1 of a service page (sits inside .svc-hero, right after the H1). */
export function BeforeAfterStrip({
  before,
  after,
  alt,
  caption,
  beforePos = "center",
  afterPos = "center",
}: {
  before: string;
  after: string;
  alt: string;
  caption: string;
  /** Which part of each photo to keep in the short crop, e.g. "center 85%". */
  beforePos?: string;
  afterPos?: string;
}) {
  return (
    <div className="ba-strip md:hidden mb-4">
      <div className="grid grid-cols-2 gap-2">
        {[
          { src: before, label: "Before", pos: beforePos },
          { src: after, label: "After", pos: afterPos },
        ].map((p) => (
          <div key={p.label} className="relative h-[110px] rounded-lg overflow-hidden border border-white/20">
            <Image src={p.src} alt={`${alt}, ${p.label.toLowerCase()}`} fill sizes="50vw" className="object-cover" style={{ objectPosition: p.pos }} priority />
            <span className={`absolute top-1.5 left-1.5 text-xs font-bold px-2 py-0.5 rounded ${p.label === "After" ? "bg-green-500 text-white" : "bg-black/60 text-white"}`}>
              {p.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-blue-100 text-sm text-center tracking-wide mt-1.5">{caption}</p>
    </div>
  );
}
