import type { Metadata } from "next";
import { MobileHeroQuote } from "@/components/services/MobileHeroQuote";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Phone,
  Mail,
  ChevronRight,
  ShieldCheck,
  Star,
  Wrench,
  MessageCircle,
  FileText,
  Camera,
  XCircle,
  ArrowRight,
} from "lucide-react";
import { ServiceTestimonials } from "@/components/shared/ServiceTestimonials";
import { CTABanner } from "@/components/shared/CTABanner";
import { RelatedArticles } from "@/components/shared/RelatedArticles";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF } from "@/lib/constants";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
  generateHowToSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Window Repair Toronto & GTA, Repair First",
  description:
    "Foggy glass, broken cranks, stuck patio doors, cracked panes. We repair the part that failed instead of selling you a new window. $30 visit, credited back.",
  alternates: { canonical: "/window-repair-toronto" },
  openGraph: {
    title: "Window Repair Toronto & GTA, Repair First | LuminaSky",
    description:
      "Foggy glass, broken cranks, stuck patio doors, cracked panes. We repair the part that failed instead of selling you a new window. $30 visit, credited back.",
    url: "/window-repair-toronto",
    images: [
      {
        url: "/api/og?title=Window%20Repair%20Toronto%20%26%20GTA&subtitle=Repair%20First",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Window Repair Toronto",
      },
    ],
  },
};

/* ── Data ── */

const TRUST_BADGES = [
  { icon: Star, label: "5-Star Google Reviews" },
  { icon: ShieldCheck, label: "Up to 5-Year Glass Warranty" },
  { icon: CheckCircle2, label: "Licensed & Insured" },
  { icon: Wrench, label: "Window Specialists" },
  { icon: FileText, label: "Written Quote on the Spot" },
];

/* Each problem in plain words, what is usually behind it, and the page that covers it in depth */
const PROBLEMS = [
  {
    title: "Fog or moisture between the panes",
    desc: "The seal around a double-pane unit has failed and moist air got in. Wiping won't help because it's inside the glass. The fix is a new sealed unit in your existing frame, not a new window.",
    href: "/foggy-windows",
    link: "Foggy glass repair",
  },
  {
    title: "Cracked or broken glass",
    desc: "A ball, a stone from the mower, a slammed sash, or a crack that showed up on its own from heat stress. We measure, order the glass to size and install it in the same frame.",
    href: "/glass-replacement",
    link: "Glass replacement",
  },
  {
    title: "Crank spins, slips or won't close",
    desc: "Worn gears in the operator, a handle with rounded teeth, or hinges that have seized and are fighting the crank. Most of these are fixed in about half an hour.",
    href: "/cranks",
    link: "Window crank and hinge repair",
  },
  {
    title: "Patio door that drags or won't lock",
    desc: "Rollers wear flat, the track fills with grit, and the latch stops lining up. New rollers and an adjusted latch usually make a heavy door glide again. Foggy patio door glass can be replaced on its own.",
    href: "/patio-door-repair",
    link: "Patio door repair",
  },
  {
    title: "Front door glass cracked, foggy or dated",
    desc: "Door inserts can be swapped without replacing the door: clear, frosted, decorative or with blinds between the glass.",
    href: "/front-door-glass",
    link: "Front door glass",
  },
  {
    title: "Torn screens or a broken storm door",
    desc: "Rescreening, new frames, new storm door closers and hardware. Small jobs that are easy to add to a visit for something else.",
    href: "/window-screens",
    link: "Window screens",
  },
  {
    title: "Leaking or foggy skylight",
    desc: "A skylight can fog like any sealed window, or leak at the flashing. We replace the glass or the full unit depending on what failed.",
    href: "/skylights",
    link: "Skylight repair",
  },
  {
    title: "Storefront or office glass",
    desc: "Broken storefront panes, office partitions and commercial doors, including boarding up after a break-in until the new glass is in.",
    href: "/commercial-glass-repair",
    link: "Commercial glass repair",
  },
];

const PRICES = [
  { item: "Window crank or hinge repair", price: "From $150 per window", href: "/cranks" },
  { item: "Foggy or broken double-pane glass", price: "From $300 per unit, depending on size", href: "/foggy-windows" },
  { item: "Single-pane glass", price: "From $250", href: "/glass-replacement" },
  { item: "Front door glass insert", price: "From $450", href: "/front-door-glass" },
  { item: "Patio doors, screens, skylights, storm doors", price: "Quoted in writing at the visit", href: "/patio-door-repair" },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Send a photo on WhatsApp",
    desc: "A photo of the problem and, for glass, the size of the pane. For cranks and glass we can usually give you a price range from the photo alone.",
  },
  {
    step: "2",
    title: "$30 visit, written quote on the spot",
    desc: "The technician looks at the whole window, explains what failed and why, and gives you a written quote before any work starts.",
  },
  {
    step: "3",
    title: "The $30 comes off your invoice",
    desc: "If you go ahead, the visit fee is credited back. Hardware is usually fixed on the same visit. Glass is made to size and installed on a second visit.",
  },
];

const JOBS = [
  {
    before: "/images/services/toronto-foggy-glass-replacement-before.webp",
    after: "/images/services/toronto-foggy-glass-replacement-after.webp",
    title: "Foggy kitchen window, Toronto",
    text: "The glass had fogged so badly you couldn't see the brick outside. New sealed unit, same frame. The window looks and insulates like new.",
    beforeAlt: "Foggy double-pane kitchen window with condensation between the glass",
    afterAlt: "Same kitchen window with a new clear sealed glass unit",
  },
  {
    before: "/images/services/cracked-glass-brampton-before.webp",
    after: "/images/services/cracked-glass-brampton-after.webp",
    title: "Cracked casement glass, Brampton",
    text: "A crack running across a grilled casement. We matched the grilles between the glass and replaced only the unit.",
    beforeAlt: "Cracked casement window glass with grilles",
    afterAlt: "Same casement window with new glass and matching grilles",
  },
  {
    before: "/images/services/patio-door-foggy-woodbridge-before.webp",
    after: "/images/services/patio-door-foggy-woodbridge-after.webp",
    title: "Foggy patio door glass, Woodbridge",
    text: "The patio door itself was fine. Only the glass had failed, so only the glass was replaced.",
    beforeAlt: "Foggy sliding patio door glass",
    afterAlt: "Sliding patio door with new clear glass",
  },
  {
    before: "/images/services/office-window-glass-thornhill-before.webp",
    after: "/images/services/office-window-glass-thornhill-after.webp",
    title: "Office window, Thornhill",
    text: "A large cracked pane in a ground-floor office. Made to size and installed with minimal disruption to the business.",
    beforeAlt: "Large cracked office window glass",
    afterAlt: "Same office window with new glass installed",
  },
  {
    before: "/images/services/crank-before.webp",
    after: "/images/services/crank-after.webp",
    title: "Stripped window crank",
    text: "Worn gears in the operator meant the window wouldn't close. A new operator, fitted the same visit.",
    beforeAlt: "Broken window crank operator with worn gears",
    afterAlt: "New window crank operator installed",
  },
  {
    before: "/images/services/skylight-richmond-hill-before.webp",
    after: "/images/services/skylight-richmond-hill-after.webp",
    title: "Foggy skylight, Richmond Hill",
    text: "The skylight dome had clouded over and let in almost no light. Replaced and resealed on the roof.",
    beforeAlt: "Cloudy old skylight on a shingled roof",
    afterAlt: "New clear skylight installed on the same roof",
  },
];

const FAQS = [
  {
    q: "How much does window repair cost in Toronto?",
    a: "It depends on what failed. Window crank and hinge repairs start at $150 per window. Foggy or broken double-pane glass starts at $300 per unit and depends on the size, before tax. Patio doors, skylights and screens are quoted at the visit. Every job starts with a $30 visit, which is credited back if you go ahead, and you get a written quote before any work begins.",
  },
  {
    q: "Should I repair my window or replace it?",
    a: "Repair it if the frame is solid and square and the problem is the glass, the hardware or the seals. That covers most of what we see. Replace it if the frame is rotted, cracked or warped, or if the window is so old that parts no longer exist and several things are failing at once. Our technicians tell you honestly which one applies, and if replacement makes sense we say so.",
  },
  {
    q: "Can you replace just the glass and keep my frame?",
    a: "Yes. That is most of our glass work. We measure the sealed unit, have it made to size with the same options you have now (Low-E, argon, grilles, frosted or tempered), and install it in your existing frame. Your trim, paint and wall stay untouched.",
  },
  {
    q: "What warranty do I get?",
    a: "New sealed glass units have a 5-year warranty. In years 1 and 2 it covers the glass and the labour. In years 3 to 5 it covers the glass. Cranks, hinges, patio door parts, screens and every other repair have a 1-year warranty on parts and labour.",
  },
  {
    q: "How long does a repair take?",
    a: "Hardware like cranks, hinges, handles and rollers is usually fixed on the first visit, about 30 minutes per window. Glass has to be made to size, so we measure on the first visit and install on the second, typically within two weeks.",
  },
  {
    q: "Can you give me a price over the phone?",
    a: "For glass and cranks, we can give you a range from a photo (and the size of the pane, for glass). We don't give exact prices over the phone, because the final price depends on what the technician finds. Everything else is quoted in writing at the $30 visit.",
  },
  {
    q: "Do you work in condos?",
    a: "Yes. Crank, hinge, handle and glass work in condos is done from inside the unit. If your building needs contractor documents, we send our insurance details to management before the visit.",
  },
  {
    q: "Do you charge extra for evenings or emergencies?",
    a: "No. If glass breaks at night and the opening needs to be secured, we come out. There is no special emergency rate.",
  },
  {
    q: "Will you try to sell me other repairs?",
    a: "If the technician notices something else, like a second foggy unit or a crank that is about to fail, he will mention it with a price so you know. You decide. There is no pressure and nothing is added to the quote without your approval.",
  },
  {
    q: "Do you also install new windows?",
    a: "Yes, when a window really has to be replaced. Most of the time it doesn't, and we would rather fix the part that failed.",
  },
];

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Window Repair", url: "/window-repair-toronto" },
];

export default function WindowRepairTorontoPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(crumbs),
            generateServiceSchema(
              "Window Repair",
              "/window-repair-toronto",
              "Window repair across Toronto and the GTA: foggy and broken glass, cranks and hinges, patio doors, front door glass, screens, skylights and commercial glass.",
              { minPrice: 150, priceDescription: "Starting price per window or per glass unit, before tax." }
            ),
            generateFAQSchema(FAQS),
            generateHowToSchema({
              name: "How Window Repair Works",
              description: "Our process for repairing windows across Toronto and the GTA.",
              steps: HOW_IT_WORKS.map((s) => ({ name: s.title, text: s.desc })),
            }),
          ]),
        }}
      />

      {/* ── Hero ── */}
      <section
        className="relative bg-gradient-to-br from-primary via-blue-800 to-primary-700 py-20 px-4 md:px-8 overflow-hidden"
        aria-label="Window repair Toronto hero"
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="svc-hero">
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex items-center gap-2 text-sm text-blue-200 flex-wrap">
                  {crumbs.map((crumb, i) => (
                    <li key={crumb.url} className="flex items-center gap-2">
                      {i < crumbs.length - 1 ? (
                        <>
                          <Link href={crumb.url} className="hover:text-white transition-colors">
                            {crumb.name}
                          </Link>
                          <span aria-hidden="true">/</span>
                        </>
                      ) : (
                        <span className="text-white font-medium" aria-current="page">
                          {crumb.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>

              <a href="https://wa.me/14373448490?text=Hi%2C%20I%27d%20like%20a%20price%20range%20for%20a%20window%20repair.%20Here%27s%20a%20photo%3A" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#dcfce7] text-[#166534] font-semibold px-4 py-2.5 rounded-lg mb-3 hover:bg-[#bbf7d0] transition-colors">
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Send a photo for a price range</span>
              </a>

              <h1 className="text-[1.75rem] md:text-5xl font-bold text-white mb-3 md:mb-6 leading-[1.2] md:leading-tight">
                Window Repair in Toronto &amp; the GTA
              </h1>
              <MobileHeroQuote service="Window Repair" />
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                Most windows don&apos;t need replacing. They need new glass, a new
                crank or a door that rolls again. We find the part that failed, fix
                it in your existing frame, and give you a{" "}
                <strong className="text-white">written quote before any work starts</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-md shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call {PHONE}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border-2 border-white/60 text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-95"
                >
                  Get a Written Quote
                </Link>
              </div>
              <a
                href="https://wa.me/14373448490?text=Hi%2C%20I%20need%20a%20window%20repaired"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp: Send a Photo
              </a>
            </div>

            <div className="hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image
                  src="/images/services/toronto-foggy-glass-replacement-after.webp"
                  alt="Kitchen window in Toronto after the foggy glass was replaced with a new sealed unit"
                  fill
                  className="object-cover"
                  sizes="50vw"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/15"
              >
                <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                <span className="text-white text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="py-14 px-4 md:px-8 bg-white" aria-labelledby="intro-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="intro-heading" className="text-3xl font-bold text-gray-900 mb-5">
            Repair First, Replace Only When You Have To
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
            <p>
              A window is a frame, glass, seals and hardware. In most homes around
              Toronto, the frame outlives everything else. What wears out is the
              seal around the glass, the gears in the crank, the rollers under a
              patio door. Those parts can be replaced on their own.
            </p>
            <p>
              Replacing a whole window means new trim, sometimes new drywall or
              brick work, and a bill many times larger than the repair. It is the
              right call when the frame is rotted or out of square. It is the wrong
              call when only the glass fogged or a crank stripped, and that is most
              of the calls we get.
            </p>
            <p>
              So every visit starts the same way: the technician looks at the whole
              window, tells you what failed and why, and writes down what it costs
              to fix. If replacement really makes more sense, he tells you that too.
            </p>
          </div>
        </div>
      </section>

      {/* ── Problems ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="problems-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              What We Fix
            </span>
            <h2 id="problems-heading" className="text-3xl font-bold text-gray-900">
              What&apos;s Wrong With Your Window?
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              Find your problem below. Each one links to a page with the full
              details, prices and photos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROBLEMS.map(({ title, desc, href, link }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:border-accent/30 hover:shadow-sm transition-all flex flex-col"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{desc}</p>
                <Link href={href} className="inline-flex items-center gap-1 text-primary font-semibold text-sm mt-4 hover:underline">
                  {link}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Repair vs replace ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="vs-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 id="vs-heading" className="text-3xl font-bold text-gray-900">
              Repair or Replace? An Honest Answer
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              The same checks our technicians make at your window.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary/5 rounded-2xl p-8 border-2 border-primary/20">
              <h3 className="text-lg font-bold text-primary mb-5">Repair is enough when</h3>
              <ul className="space-y-3">
                {[
                  "The frame is solid, dry and square",
                  "Only the glass is foggy, cracked or broken",
                  "The crank, hinges, handle or lock have failed",
                  "A patio door drags but the frame is straight",
                  "Air leaks come from worn weatherstrip or caulking",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-700 mb-5">Replacement makes sense when</h3>
              <ul className="space-y-3">
                {[
                  "The frame is rotted, cracked or soft to the touch",
                  "The window is warped and can't close square",
                  "Water is getting into the wall around the window",
                  "Parts are discontinued and several things fail at once",
                  "You want a different style or size of window",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-center text-gray-600 mt-8">
            More on this in{" "}
            <Link href="/blog/window-repair-vs-replacement-toronto" className="text-primary font-semibold hover:underline">
              Window Repair vs Replacement: Which One Do You Actually Need?
            </Link>
          </p>
        </div>
      </section>

      {/* ── Window types ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="types-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="types-heading" className="text-3xl font-bold text-gray-900 mb-5">
            The Windows We Work On
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              <strong className="text-gray-900">Casement and awning windows</strong> are
              the crank-out windows in most GTA homes built since the 1980s. They
              fail in two places: the hardware (cranks, hinges, locks) and the sealed
              glass. Both are repairable without touching the frame.
            </p>
            <p>
              <strong className="text-gray-900">Sliders and double-hung windows</strong> move
              on tracks or balances instead of cranks. When they stick, drop or won&apos;t
              lock, the cause is usually a worn balance, a dirty track or a bent
              latch, and the glass can be replaced the same way as in a casement.
            </p>
            <p>
              <strong className="text-gray-900">Fixed and picture windows</strong> don&apos;t
              open, so the only thing that usually goes wrong is the glass: fog
              between the panes or a crack. Large units are measured on site and made
              to order.
            </p>
            <p>
              <strong className="text-gray-900">Patio doors, front doors and skylights</strong> use
              the same sealed glass as windows, so the same rule applies. If the
              frame is good, the glass or the rollers can be replaced on their own.
            </p>
            <p>
              <strong className="text-gray-900">Condo windows</strong> are usually aluminum
              frames with slim cranks and large sealed units. We do this work from
              inside the unit, and we can send insurance documents to your property
              manager before the visit.
            </p>
          </div>
        </div>
      </section>

      {/* ── Winter signs ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="signs-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="signs-heading" className="text-3xl font-bold text-gray-900 mb-5">
            Signs a Window Needs Attention Before Winter Gets Worse
          </h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            Cold weather shows window problems faster than any other time of year.
            None of these mean the window is finished, but each one gets more
            expensive if it is left alone.
          </p>
          <ul className="space-y-3 text-gray-600 leading-relaxed">
            {[
              ["Fog that comes and goes between the panes.", "The seal has started to fail. It will only get worse, and the unit loses most of its insulation once the gas leaks out."],
              ["Frost or ice on the inside of the glass.", "Often a failed seal, or a sash that no longer closes tight. Check that the crank pulls the window fully shut and the lock catches."],
              ["A draft you can feel with your hand.", "Worn weatherstrip, a sash that sits crooked on tired hinges, or gaps in the caulking outside."],
              ["A crank that suddenly needs more force.", "Stop forcing it. A frozen or binding sash is how gears get stripped."],
              ["Water on the sill or stains on the wall below.", "This one needs a look soon, because water in the wall is how frames rot."],
            ].map(([b, t]) => (
              <li key={b} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-gray-900">{b}</strong> {t}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Jobs ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="jobs-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Our Work
            </span>
            <h2 id="jobs-heading" className="text-3xl font-bold text-gray-900">
              Before &amp; After: Recent Window Repairs
            </h2>
            <p className="text-gray-500 mt-3 leading-relaxed max-w-2xl mx-auto">
              Photos from our own jobs. Glass, hardware and skylights, all fixed
              without replacing the window.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {JOBS.map((job) => (
              <div key={job.title} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                <div className="grid grid-cols-2">
                  {[
                    { src: job.before, alt: job.beforeAlt, label: "Before", color: "bg-red-600" },
                    { src: job.after, alt: job.afterAlt, label: "After", color: "bg-green-600" },
                  ].map((img) => (
                    <div key={img.label} className="relative aspect-[3/4] overflow-hidden">
                      <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                      <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center ${img.color} text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest`}>
                          {img.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{job.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{job.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center mt-8 text-gray-500 text-sm">
            See more on our{" "}
            <Link href="/projects" className="text-primary font-semibold hover:underline">
              projects page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── Prices ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="price-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Straight Answer
            </span>
            <h2 id="price-heading" className="text-3xl font-bold text-gray-900">
              What Window Repair Costs
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              Starting prices before tax, parts and installation included. The exact
              price is in the written quote you get at the visit.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 overflow-hidden">
            {PRICES.map(({ item, price, href }, i) => (
              <Link
                key={item}
                href={href}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-4 hover:bg-gray-50 transition-colors ${i ? "border-t border-gray-100" : ""}`}
              >
                <span className="font-medium text-gray-900">{item}</span>
                <span className="text-primary font-semibold">{price}</span>
              </Link>
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed mt-6">
            Every job starts with a $30 visit. The technician inspects the window and
            gives you a written quote on the spot. If you go ahead, the $30 is
            credited back on your invoice. For more detail, see our{" "}
            <Link href="/window-repair-cost" className="text-primary font-semibold hover:underline">
              window repair cost guide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="process-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Simple Process
            </span>
            <h2 id="process-heading" className="text-3xl font-bold text-gray-900">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-accent/10 border border-accent/20 rounded-xl p-6 text-center">
            <p className="text-gray-700 font-medium">
              Tip for the photo: stand back far enough to show the whole window, then add one close-up of the problem.
            </p>
          </div>
        </div>
      </section>

      {/* ── Warranty ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="warranty-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-4" aria-hidden="true" />
            <h2 id="warranty-heading" className="text-3xl font-bold text-gray-900">
              Our Warranty, in Plain Words
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-2">Sealed glass units</p>
              <p className="text-3xl font-bold text-primary mb-4">5 years</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Years 1 and 2:</strong> the glass and the labour</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Years 3 to 5:</strong> the glass</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200 p-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-2">Cranks and all other repairs</p>
              <p className="text-3xl font-bold text-primary mb-4">1 year</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Parts and labour</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Cranks, hinges, locks, patio door parts, screens and every other repair</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            Does not cover new damage from impact, vandalism or forced operation. Licensed and insured in Ontario.
          </p>
        </div>
      </section>

      <ServiceTestimonials service="window-repair" />

      {/* ── FAQ ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Common Questions
            </span>
            <h2 id="faq-heading" className="text-3xl font-bold text-gray-900">
              Window Repair Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden group shadow-sm">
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

      {/* ── Final CTA ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-label="Contact call to action">
        <div className="max-w-3xl mx-auto">
          <div className="bg-accent/10 border border-accent/25 rounded-2xl p-8 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3 leading-tight">
              Send Us a Photo of the Window
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto">
              Tell us what it&apos;s doing and send a picture. We will tell you what
              it likely is, whether it&apos;s worth repairing, and what it should
              cost. We work across the GTA, and you can{" "}
              <Link href="/areas-we-serve" className="text-primary font-semibold hover:underline">
                check your area here
              </Link>
              .
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-md shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-95"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call {PHONE}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-8 py-4 rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Get a Written Quote
              </Link>
            </div>
            <a
              href={EMAIL_HREF}
              className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded text-sm"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {EMAIL}
            </a>
          </div>
        </div>
      </section>

      <RelatedArticles slugs={["window-repair-vs-replacement-toronto", "broken-window-crank-what-to-do", "cost-to-fix-condensation-double-glazed-windows"]} />

      <CTABanner
        title="Fix the Window You Already Have"
        subtitle="Written quote on the spot. The $30 visit is credited back when you go ahead."
      />
    </>
  );
}
