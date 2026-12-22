import type { Metadata } from "next";
import { MobileHeroQuote } from "@/components/services/MobileHeroQuote";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Phone, ChevronRight, Wrench, MessageCircle, Camera } from "lucide-react";
import { CTABanner } from "@/components/shared/CTABanner";
import { ServiceTestimonials } from "@/components/shared/ServiceTestimonials";
import { PHONE_HREF } from "@/lib/constants";
import InlineVideoPlayer from "@/components/video/InlineVideoPlayer";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
  generateHowToSchema,
} from "@/lib/schema";

const BREADCRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Glass Replacement", url: "/glass-replacement" },
];

const GLASS_TYPES = [
  {
    title: "Double- and triple-pane sealed units (IGUs)",
    desc: "Cracked, broken, or failed and fogged. You can upgrade to Low-E or argon-filled glass at the same time.",
    link: { href: "/blog/double-vs-triple-pane-low-e-argon", text: "Double vs triple-pane: what to know" },
  },
  {
    title: "Single-pane glass",
    desc: "In older windows, storm windows, basement windows and cabinets.",
  },
  {
    title: "Tempered safety glass",
    desc: "Where code requires it: doors, sidelites, and glass near floors and bathrooms.",
  },
  {
    title: "Patio door glass",
    desc: "In sliding and swing patio door panels.",
    link: { href: "/patio-door-repair", text: "Patio door repair" },
  },
  {
    title: "Front door and sidelite glass",
    desc: "Decorative, frosted or clear.",
    link: { href: "/front-door-glass", text: "Front door glass" },
  },
  {
    title: "Skylight glass",
    desc: "Replacement glass for all skylight types.",
    link: { href: "/skylights", text: "Skylight repair" },
  },
  {
    title: "Storefront and commercial glass",
    desc: "Tempered safety glass for storefronts, offices and lobbies.",
    link: { href: "/commercial-glass-repair", text: "Commercial glass repair" },
  },
];

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Send a photo",
    desc: "Text or WhatsApp a photo of the damage and the whole window. For most glass we can give you a price range from the photo. The exact price comes after a $30 visit, which is credited to the job if you go ahead.",
  },
  {
    step: "2",
    title: "Get a written price",
    desc: "You approve the price before anything is ordered.",
  },
  {
    step: "3",
    title: "We measure and order",
    desc: "Every pane and sealed unit is made to the exact size of your opening, which takes 5-15 business days depending on glass type and size.",
  },
  {
    step: "4",
    title: "We install",
    desc: "On the second visit we remove the broken glass, install the new pane or unit, seal it and clean up. Most windows take under an hour each.",
  },
  {
    step: "5",
    title: "You get a warranty on the invoice",
    desc: "Sealed glass units come with 2 years parts and labour against seal failure, then up to 5 years on the glass unit itself. Hardware repairs come with 1 year on parts and labour.",
  },
];

const TRUST_POINTS = [
  "Licensed & insured in Ontario",
  "Written price before work",
  "1-year warranty on hardware repairs",
  "2-Year Parts & Labour Warranty on Glass",
];

const FAQS = [
  {
    q: "How much does it cost to replace broken window glass?",
    a: "Single-pane glass starts at $250 and a double-pane sealed unit starts at $300, supply and installation included, before tax. Size is the biggest factor. Low-E and argon, tempered glass, frosted glass, triple pane and grilles between the glass each add to the price. You get the exact number in writing at the visit, before anything is ordered.",
  },
  {
    q: "Can you replace just one pane of a double-pane window?",
    a: "No, and nobody should. The two panes are sealed together as one unit. If one pane cracks, the seal is broken, so we replace the whole sealed unit. It still goes into your existing frame.",
  },
  {
    q: "Do I need tempered glass?",
    a: "The Ontario Building Code requires safety glass in doors, sidelites, glass near the floor and glass next to a tub or shower. If the broken glass was in one of those spots, the new glass will be tempered. We check this at the visit.",
  },
  {
    q: "Do you replace glass in condos and high-rises?",
    a: "Yes, for windows we can reach and work on from inside the unit, at any floor. Glass that has to be reached from the outside of a tower needs a swing stage, and we will tell you that at the visit.",
  },
  {
    q: "Can you replace just the glass in a window?",
    a: "Yes. In most windows we replace only the glass, either a single pane or the sealed double/triple-pane unit, and keep the existing frame, sash and hardware. It’s faster and costs far less than a new window. We recommend full replacement only when the frame itself is damaged.",
  },
  {
    q: "How long does it take to replace a broken window pane?",
    a: "Glass is made to measure, so it takes two visits. We measure on the first one. The new glass takes 5-15 business days depending on type and size, and installation takes under an hour per window. If the opening isn’t safe in the meantime, we secure it the same day.",
  },
  {
    q: "Is a cracked window an emergency?",
    a: "A small crack in one pane of a double-pane unit usually isn’t urgent, but it will spread and the unit will lose its insulating seal. Glass that’s broken through, loose or in a door is a safety and security risk, so call us and we’ll secure it right away.",
  },
  {
    q: "Can I upgrade to energy-efficient glass when you replace it?",
    a: "Yes. When we replace a sealed unit, you can choose a Low-E coating, argon gas fill or, where the frame allows, triple-pane glass. It’s an affordable way to make an existing window more efficient.",
  },
  {
    q: "Do you replace glass in windows you didn’t install?",
    a: "Yes. We work on all brands and ages of windows. We measure your opening and have the glass made to fit.",
  },
  {
    q: "Is the new glass under warranty?",
    a: "Yes. Sealed glass units come with 2 years parts and labour against seal failure, then up to 5 years on the glass unit itself. Hardware repairs like cranks, hinges and locks come with 1 year on parts and labour. Glass breakage is not covered.",
  },
];

const GLASS_PROBLEMS = [
  {
    title: "Cracked or chipped glass",
    desc: "A crack spreads over time, especially with temperature changes. We replace the glass before it breaks completely.",
  },
  {
    title: "Foggy double-pane window",
    desc: "Condensation between panes means the seal has failed and the insulating gas is gone. We replace the sealed unit.",
  },
  {
    title: "Broken tempered glass",
    desc: "Tempered glass shatters into small pieces when it breaks. We clean up, measure, and install a new tempered panel.",
  },
  {
    title: "Outdated single-pane glass",
    desc: "Single-pane windows offer little insulation. We upgrade to a double-pane unit that fits the existing frame.",
  },
  {
    title: "Impact damage",
    desc: "A ball, a fallen branch, or an accident. We replace the broken glass and check the frame for any hidden damage.",
  },
  {
    title: "Failed window seal",
    desc: "The window looks fine from outside but has lost its thermal performance. We replace the sealed glass unit to restore it.",
  },
];

export const metadata: Metadata = {
  title: "Window Glass Replacement Toronto: Broken & Cracked Glass",
  description:
    "Cracked or broken window glass? We replace only the glass and keep your frame. Double-pane from $300, single-pane from $250. Up to 5-year warranty.",
  alternates: { canonical: "/glass-replacement" },
  openGraph: {
    title: "Window Glass Replacement Toronto: Broken & Cracked Glass | LuminaSky",
    description:
      "Cracked or broken window glass? We replace only the glass and keep your frame. Double-pane from $300, single-pane from $250. Up to 5-year warranty.",
    url: "/glass-replacement",
    images: [
      {
        url: "/api/og?title=Window%20Glass%20Replacement&subtitle=Cracked%2C%20Broken%20or%20Foggy%20Glass",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Window Glass Replacement",
      },
    ],
  },
};

export default function GlassReplacementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(BREADCRUMBS),
            generateServiceSchema(
              "Window Glass Replacement",
              "/glass-replacement",
              "LuminaSky Glass Services replaces broken and cracked window glass across Toronto and the GTA, keeping your existing frame.",
              { minPrice: 250, priceDescription: "Starting price: single-pane from $250, double-pane sealed unit from $300, before tax." }
            ),
            generateFAQSchema(FAQS),
            {
              "@type": "VideoObject",
              "name": "Window Glass Replacement in Woodbridge",
              "description": "LuminaSky replaces a broken window pane in a Woodbridge home, keeping the original frame.",
              "thumbnailUrl": "https://img.youtube.com/vi/eEkE5wwXZnQ/maxresdefault.jpg",
              "uploadDate": "2026-12-22T12:00:00-05:00",
              "contentUrl": "https://youtube.com/shorts/eEkE5wwXZnQ",
              "embedUrl": "https://www.youtube.com/embed/eEkE5wwXZnQ",
              "publisher": {
                "@type": "Organization",
                "name": "LuminaSky Glass Services",
                "url": "https://www.luminasky.com"
              }
            },
            generateHowToSchema({
              name: "How to Get Your Window Glass Replaced",
              description:
                "Step-by-step process for replacing broken or cracked window glass in Toronto and the GTA.",
              steps: PROCESS_STEPS.map((s) => ({
                name: s.title,
                text: s.desc,
              })),
            }),
          ]),
        }}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary via-blue-800 to-primary-700 py-20 px-4 md:px-8 overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-blue-200 flex-wrap">
              {BREADCRUMBS.map((crumb, index) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {index < BREADCRUMBS.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-white transition-colors">{crumb.name}</Link>
                      <span aria-hidden="true">/</span>
                    </>
                  ) : (
                    <span className="text-white font-medium" aria-current="page">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="svc-hero">
              <h1 className="text-[1.75rem] md:text-5xl font-bold text-white mb-3 md:mb-6 leading-[1.2] md:leading-tight">
                Broken or Cracked Window Glass Replacement in Toronto
              </h1>
              <MobileHeroQuote service="Glass Replacement" />
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                <strong>We replace only the broken glass and keep your frame,</strong> so you pay for glass, not a new window. Double-pane sealed units start at $300, single-pane glass at $250. New glass is made to size in 5 to 15 business days, and sealed units carry up to a 5-year warranty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
                >
                  Send a Photo for a Quote
                </Link>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call 437-344-8490
                </a>
              </div>
              <a
                href="https://wa.me/14373448490?text=Hi%2C%20I%20need%20a%20quote%20for%20window%20glass%20replacement"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp: Send a Photo for a Quote
              </a>
              <Link href="/warranty" className="inline-flex items-center gap-2 text-accent-light text-sm mt-4 hover:text-white transition-colors">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" /></svg>
                2-Year Parts & Labour Warranty on Glass
              </Link>
            </div>

            <div className="relative aspect-[4/3] max-h-[420px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/services/window-cleaning-before.webp"
                alt="Cracked window pane with fracture lines running across the glass, photographed from inside an apartment"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {TRUST_POINTS.map((point) => (
              <div key={point} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                {point}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Replace the Glass, Keep the Window */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="keep-window-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="keep-window-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Replace the Glass, Keep the Window
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            When a window cracks, many companies quote the whole window. That&apos;s rarely necessary. The frame is the expensive part, and a frame that opens, closes and seals properly still has years left in it. We measure the opening, have the replacement glass made to size, and install it in your existing frame. The same approach applies to{" "}
            <Link href="/foggy-windows" className="text-primary font-semibold hover:underline">foggy windows with failed seals</Link>:
            we replace only the sealed unit, not the frame. The result looks and performs like the original, at a fraction of the cost of a full window replacement.
          </p>
          <p className="text-gray-600 leading-relaxed">
            <Link href="/blog/window-repair-vs-replacement-toronto" className="text-primary font-semibold hover:underline">
              Not sure which you need? Read Window Repair vs Replacement: Which One Do You Actually Need?
            </Link>
          </p>
        </div>
      </section>

      {/* What Glass We Replace */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="glass-types-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="glass-types-heading" className="text-3xl font-bold text-gray-900 mb-8">
            What Glass We Replace
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GLASS_TYPES.map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                  {item.link && (
                    <>
                      {" "}
                      <Link href={item.link.href} className="text-primary font-semibold hover:underline">
                        {item.link.text} &rarr;
                      </Link>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Common Glass Replacement Problems ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="problems-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              We Fix These
            </span>
            <h2 id="problems-heading" className="text-3xl font-bold text-gray-900">
              Common Glass Problems We Replace
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              Whether it is a single crack or a full sealed unit failure, we handle the replacement from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GLASS_PROBLEMS.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:border-accent/30 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Window Glass Replacement Works */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="process-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="process-heading" className="text-3xl font-bold text-gray-900 mb-8">
            How Window Glass Replacement Works
          </h2>
          <div className="space-y-6">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6">
            <h3 className="font-bold text-gray-900 mb-2">Cracked and can&apos;t wait?</h3>
            <p className="text-gray-600 leading-relaxed">
              If the glass is broken through, leaves an opening or is a security risk, we&apos;ll secure it the same day while the new glass is made.{" "}
              <Link href="/emergency-glass-repair" className="text-primary font-semibold hover:underline">
                Emergency glass repair &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* What Does Glass Replacement Cost? */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="cost-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="cost-heading" className="text-3xl font-bold text-gray-900 mb-6">
            What Does Glass Replacement Cost?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              ["Double-pane sealed unit", "From $300 per unit"],
              ["Single-pane glass", "From $250"],
            ].map(([t, v]) => (
              <div key={t} className="bg-primary/5 border border-primary/15 rounded-xl p-5">
                <p className="text-gray-600 text-sm">{t}</p>
                <p className="text-2xl font-bold text-primary mt-1">{v}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Starting prices include the glass and the installation, before tax. The final price depends mostly on the size of the glass. These options add to it:
          </p>
          <ul className="space-y-2 text-gray-600 mb-4">
            {[
              "Low-E coating and argon gas, for better insulation",
              "Tempered safety glass, required in doors and some low windows",
              "Frosted or patterned glass, for bathrooms and entrances",
              "Grilles between the glass, matched to your other windows",
              "Triple pane, where the frame is deep enough",
            ].map((x) => (
              <li key={x} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
          <p className="text-gray-600 leading-relaxed mb-4">
            When several windows are done in one order, the price per unit comes down. Either way, replacing the glass costs a fraction of a new window, because the frame, trim and drywall stay as they are.
          </p>
          <a href="https://wa.me/14373448490?text=Hi%2C%20I%27d%20like%20a%20price%20for%20glass%20replacement.%20Here%27s%20a%20photo%3A" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#dcfce7] text-[#166534] font-semibold px-4 py-2.5 rounded-lg mb-4 hover:bg-[#bbf7d0] transition-colors">
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>Send a photo for a price</span>
          </a>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-md shadow transition-all"
            >
              Send a photo for a quote
            </Link>
            <Link
              href="/window-repair-cost"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-6 py-3 rounded-md transition-all"
            >
              What affects window repair cost? &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* When Glass Replacement Isn't the Right Fix */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="honesty-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="honesty-heading" className="text-3xl font-bold text-gray-900 mb-6">
            When Glass Replacement Isn&apos;t the Right Fix
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We&apos;ll tell you honestly. If the frame is rotted, warped or no longer seals, new glass in a failing frame is money wasted, and we&apos;ll say so. In that case we offer full window replacement with a written quote and no pressure.
          </p>
        </div>
      </section>

      {/* Real jobs */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="jobs-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Real Jobs
            </span>
            <h2 id="jobs-heading" className="text-3xl font-bold text-gray-900">
              Broken Glass We Replaced
            </h2>
            <p className="text-gray-500 mt-3 leading-relaxed max-w-2xl mx-auto">
              Photos from our own jobs. Same frame before and after, new glass only.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Cracked window with grilles, Brampton",
                text: "A crack ran across the top of a double-pane unit with grilles inside the glass. The new unit has the same grille pattern as the rest of the house.",
                before: "/images/services/cracked-glass-brampton-before.webp",
                after: "/images/services/cracked-glass-brampton-after.webp",
              },
              {
                title: "Office window, Thornhill",
                text: "A large pane in an office was cracked corner to corner. We made the area safe, measured, and installed new glass in the same frame.",
                before: "/images/services/office-window-glass-thornhill-before.webp",
                after: "/images/services/office-window-glass-thornhill-after.webp",
              },
              {
                title: "Condo window, Toronto",
                text: "A cracked unit on a high floor, replaced from inside the suite. No swing stage, no exterior work.",
                before: "/images/services/window-cleaning-before.webp",
                after: "/images/services/window-cleaning-after.webp",
              },
            ].map((j) => (
              <div key={j.title} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                <div className="grid grid-cols-2">
                  {[
                    { src: j.before, label: "Before", color: "bg-red-600", alt: `${j.title}, cracked glass before replacement` },
                    { src: j.after, label: "After", color: "bg-green-600", alt: `${j.title}, new glass after replacement` },
                  ].map((img) => (
                    <div key={img.label} className="relative aspect-[3/4] overflow-hidden">
                      <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 17vw" />
                      <span className={`absolute top-2 left-2 ${img.color} text-white text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-full shadow`}>
                        {img.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{j.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{j.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            <InlineVideoPlayer
              videoId="eEkE5wwXZnQ"
              title="Watch a window glass replacement in Woodbridge"
              isShort={true}
              className="w-full max-w-sm mx-auto"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Broken window glass, Woodbridge</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                The pane was broken, the frame was fine. We took out the damaged glass, set a new sealed unit in the same frame and cleaned up before we left. Watch the job from start to finish.
              </p>
              <a
                href="https://youtube.com/shorts/eEkE5wwXZnQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary font-semibold hover:underline"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mt-10 max-w-3xl mx-auto text-center">
            We replace window glass across the Greater Toronto Area. For other window problems, see{" "}
            <Link href="/window-repair-toronto" className="text-primary font-semibold hover:underline">window repair in Toronto</Link>.
          </p>
        </div>
      </section>

      <ServiceTestimonials service="glass-replacement" />

      {/* FAQs */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Common Questions
            </span>
            <h2 id="faq-heading" className="text-3xl font-bold text-gray-900">
              Window Glass Replacement FAQs
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden group"
              >
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-primary transition-colors list-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform shrink-0 ml-4" aria-hidden="true" />
                </summary>
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Reading */}
      <section className="py-8 px-4 md:px-8 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <p className="text-gray-700 font-medium">
            Related reading:{" "}
            <Link href="/blog/types-of-window-glass-explained" className="text-primary font-semibold hover:underline">
              Types of Window Glass Explained: A Complete Guide for Canadian Homeowners
            </Link>
          </p>
          <p className="text-gray-700 font-medium">
            Also:{" "}
            <Link href="/blog/safety-glass-ontario-building-code" className="text-primary font-semibold hover:underline">
              Safety Glass and the Ontario Building Code: What Homeowners Need to Know
            </Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <CTABanner
        title="Replace the Glass, Not the Whole Window"
        subtitle="Send a photo for a quote, or book a $30 site visit, credited to your repair."
      />
    </>
  );
}
