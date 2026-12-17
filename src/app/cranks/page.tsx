import type { Metadata } from "next";
import { HeroQuickFacts } from "@/components/services/HeroQuickFacts";
import { MobileHeroQuote } from "@/components/services/MobileHeroQuote";
import { BeforeAfterStrip } from "@/components/services/BeforeAfterStrip";
import Link from "next/link";
import Image from "next/image";
import { ServiceTestimonials } from "@/components/shared/ServiceTestimonials";
import { CrankNudge } from "@/components/shared/CrankNudge";
import {
  XCircle,
  CheckCircle2,
  Phone,
  Mail,
  Snowflake,
  ChevronRight,
  ShieldCheck,
  Star,
  Wrench,
  MessageCircle,
  FileText,
  Camera,
  Building2,
  Palette,
  Droplets,
} from "lucide-react";
import { CTABanner } from "@/components/shared/CTABanner";
import { RelatedArticles } from "@/components/shared/RelatedArticles";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, WINTER_READY_ENABLED } from "@/lib/constants";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
  generateHowToSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Window Crank & Hinge Repair Toronto",
  description:
    "Crank spinning, handle slipping or window won't close? We repair casement and awning cranks and hinges across the GTA. Crank repairs start at $150. 1-year warranty.",
  alternates: { canonical: "/cranks" },
  openGraph: {
    title: "Window Crank & Hinge Repair Toronto | LuminaSky",
    description:
      "Crank spinning, handle slipping or window won't close? We repair casement and awning cranks and hinges across the GTA. Crank repairs start at $150. 1-year warranty.",
    url: "/cranks",
    images: [
      {
        url: "/api/og?title=Window%20Crank%20%26%20Hinge%20Repair%20Toronto&subtitle=Casement%20and%20Awning%20Hardware",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Window Crank and Hinge Repair",
      },
    ],
  },
};

/* ── Data ── */

const TRUST_BADGES = [
  { icon: Star, label: "5-Star Google Reviews" },
  { icon: ShieldCheck, label: "1-Year Warranty" },
  { icon: CheckCircle2, label: "Licensed & Insured" },
  { icon: Wrench, label: "Window Specialists" },
  { icon: FileText, label: "Written Quote on the Spot" },
];

/* What the homeowner sees, in their own words, and what usually causes it */
const SYMPTOMS = [
  {
    title: "The handle spins but nothing happens",
    desc: "You turn and turn, and the window doesn't move. Either the teeth inside the handle are worn smooth, or the gears inside the operator are stripped. If only the handle is gone, a new handle fixes it. If the gears are gone, the whole operator gets replaced.",
  },
  {
    title: "The handle slips",
    desc: "One customer put it perfectly: the windows close fine, but the handles slip. That is almost always a worn handle or a worn spline (the small toothed post the handle sits on). It is one of the cheapest crank repairs there is.",
  },
  {
    title: "It closes almost all the way, then stops",
    desc: "The window gets to about a quarter inch from the frame and won't pull in the last bit, so the lock won't catch. Worn gears can cause it, but so can a sash that is rubbing or hinges that have stiffened. We check both before we replace anything.",
  },
  {
    title: "It's stiff, grinds or needs two hands",
    desc: "A crank should turn with two fingers. If you have to force it, something is fighting it: dirt and old grease in the hinge track, a bent arm, or hinges that are seizing. Forcing it is how gears get stripped, so it is worth fixing before it fails completely.",
  },
  {
    title: "The window sags or drags when it opens",
    desc: "When the sash drops at the corner or scrapes the frame, the hinges are worn, not the crank. Replacing only the crank here would not last. New hinges bring the sash back up so it opens and closes square.",
  },
  {
    title: "The arm popped off the track",
    desc: "On some windows the crank arm slides in a track under the sash. If it jumps out, the window swings loose or won't close. Sometimes it just needs to be reseated and the track cleaned. Sometimes the arm or the track is bent and needs a part.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Send a photo on WhatsApp",
    desc: "Open the window, take a close-up of the crank and the arm, and tell us how many windows. We will tell you what it likely is and give you a price range.",
  },
  {
    step: "2",
    title: "$30 visit with a written quote",
    desc: "The technician checks the crank, the hinges and how the sash sits, then gives you a written quote on the spot before any work starts.",
  },
  {
    step: "3",
    title: "$30 credited back when you proceed",
    desc: "If you go ahead, the visit fee comes off your invoice. Most crank repairs are finished on that same visit.",
  },
];

const BRANDS = [
  {
    name: "AmesburyTruth (formerly Truth Hardware)",
    note: "The most common brand in Canadian casement and awning windows",
  },
  {
    name: "Roto",
    note: "European tilt-turn windows and high-end casements",
  },
  {
    name: "Maxim",
    note: "Found in older vinyl windows",
  },
  {
    name: "Encore",
    note: "Common in builder-grade homes",
  },
  {
    name: "Entrygard",
    note: "Security hardware systems",
  },
];

const REPAIR_ITEMS = [
  {
    title: "Window Operators (Cranks)",
    desc: "The gear mechanism that opens and closes casement and awning windows",
  },
  {
    title: "Folding Handles",
    desc: "The handle you turn to operate the window",
  },
  {
    title: "Hinges",
    desc: "The metal arms that let the window swing open and hold it square",
  },
  {
    title: "Multi-Point Locks",
    desc: "Security locks that engage at more than one point on the frame",
  },
  {
    title: "Keepers & Strike Plates",
    desc: "The receiving hardware the locks catch on",
  },
  {
    title: "Tilt Latches",
    desc: "Let double-hung windows tilt inward for cleaning",
  },
  {
    title: "Balances",
    desc: "Spring-loaded mechanisms in double-hung windows",
  },
  {
    title: "Screen Clips & Retainers",
    desc: "Hardware that holds screens in place",
  },
];

const PRICE_FACTORS = [
  {
    title: "What actually failed",
    desc: "A new handle is the simplest repair. A full operator with new gears costs more, and an operator plus a pair of hinges on the same window more again.",
  },
  {
    title: "The brand and the age of the window",
    desc: "Common AmesburyTruth hardware is easy to match. Hardware from a manufacturer that closed years ago can take more time to source, and sometimes needs an adapter plate.",
  },
  {
    title: "How many windows",
    desc: "When we do several windows on the same visit, the price per window comes down. Homes from the same era often need three, five or nine cranks, not one.",
  },
  {
    title: "Colour",
    desc: "White and beige are standard. Black, bronze or a matching colour on every window is possible, it just has to be ordered.",
  },
];

const WINDOW_TYPES = [
  {
    icon: Wrench,
    title: "Casement windows",
    desc: "Hinged on the side and swing out like a door. The crank sits on the sill and pushes the sash out on an arm. This is the most common crank we fix, and the one where hinges matter most: a casement sash hangs on its hinges, so worn hinges show up as a crank that suddenly feels heavy.",
  },
  {
    icon: Wrench,
    title: "Awning windows",
    desc: "Hinged at the top and open outward from the bottom, often under a larger fixed window or in a basement. Awning operators often use a scissor-style arm. They look similar to a casement crank but are not interchangeable, so we confirm the type before ordering.",
  },
  {
    icon: Building2,
    title: "Condo and aluminum-frame windows",
    desc: "Many condo towers use slim cranks on aluminum frames, and the handles crack from sun and cold. We do this work from inside the unit, which is where the crank is anyway. If your building has rules about contractors, we can send insurance documents to management ahead of time.",
  },
];

const FAQS = [
  {
    q: "How much does window crank repair cost?",
    a: "Window crank repairs start at $150 per window, including the part and installation, before tax. A new handle is the simplest repair. A full operator, an operator plus hinges, or hardware for an older or discontinued window costs more, because there is more to replace. When we fix several windows on the same visit, the price per window comes down. The technician gives you the exact price in a written quote before any work starts.",
  },
  {
    q: "Can I fix a window crank myself?",
    a: "Sometimes, yes. If only the handle is worn and you can find the exact match, it is a small job with a screwdriver. The trouble starts when the operator has to come out: the screws are often stripped, the trim is clipped or nailed, and the replacement has to match the arm style, the spline and the hand (left or right). If a new crank also goes on a window whose hinges are seizing, it will strip again. If you are not sure, send us a photo first.",
  },
  {
    q: "Why does my new crank keep breaking?",
    a: "Usually because the crank was never the real problem. If the sash is rubbing, the hinges are stiff, or the track is full of dirt, the crank works harder every time you turn it until the gears give out. This is why our technicians check the whole window, not just the handle, before replacing anything.",
  },
  {
    q: "Do you fix hinges too, or only cranks?",
    a: "Both. On casement windows the hinges carry the weight of the sash, and on windows over 15 or 20 years old they are often rusted or loose. A window that drops at the corner, scrapes the frame or won't close square usually needs hinges, and we replace them on the same visit as the crank.",
  },
  {
    q: "How long does the repair take?",
    a: "Most crank and handle repairs take about 30 minutes per window. A full operator plus hinges takes longer. If a part has to be ordered, for example for an older or discontinued brand, we tell you during the visit and book a second appointment to install it.",
  },
  {
    q: "What if you can't fix my crank during the first visit?",
    a: "Most cranks are fixed on the spot. If a part has to be ordered, which happens with some older windows from brands that are no longer made, we tell you at the visit and come back to install it. The $30 visit is credited back when you go ahead with the repair.",
  },
  {
    q: "How does the $30 service visit work?",
    a: "The $30 covers the technician's travel and the inspection. If you go ahead with the repair, the full $30 is credited back on your invoice. If you decide not to, the $30 covers the assessment and there are no other charges.",
  },
  {
    q: "Will you try to replace my whole window instead of fixing the crank?",
    a: "No. A crank or a pair of hinges costs a small fraction of a new window, and most windows with a broken crank are otherwise fine. We only bring up replacement if the frame itself is rotted or cracked, and even then we tell you what the repair would cost so you can compare.",
  },
  {
    q: "Can you change my cranks to black or another colour?",
    a: "Yes. We have done full sets of black cranks and matching locks for homeowners updating their interiors. The technician checks the exact models on your windows first, so the new hardware fits without new holes, and we order the set in the colour you pick.",
  },
  {
    q: "Can you fix cranks on 20+ year old windows?",
    a: "Yes. A big part of our crank work is on older windows, including hardware from brands that are no longer made. We work with suppliers that carry both current and discontinued lines, and we can often adapt a current operator to fit an older window.",
  },
  {
    q: "What does the 1-year warranty cover?",
    a: "Crank, hinge and other hardware repairs are covered for one year on both the parts and the labour. If the hardware we installed fails within 12 months, we come back and fix it at no charge. It does not cover new damage from impact, forced operation, or hardware we did not work on.",
  },
  {
    q: "Do you work in condos?",
    a: "Yes. Crank and hinge repairs in condos are done from inside the unit. For property managers with several units, we can schedule the visits together and send one invoice.",
  },
];

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Window Crank Repair", url: "/cranks" },
];

const beforeAfter = [
  {
    before: "/images/services/crank-handle-before.webp",
    after: "/images/services/crank-handle-after.webp",
    title: "Stripped casement operator",
    text: "The gears inside this operator were worn out and the housing was corroded, so the window would not open or lock. We replaced the operator and lined up the arm, and the window opens and locks with one hand again.",
    beforeAlt: "Broken casement window crank operator with exposed worn gears",
    afterAlt: "New casement window crank operator installed and working",
  },
  {
    before: "/images/services/crank-handle-before.webp",
    after: "/images/services/crank-handle-after.webp",
    title: "Cracked crank housing in a condo",
    text: "A high-floor condo window with a broken crank housing, a common problem when sun and cold make the plastic brittle. Done from inside the unit, with a new crank that matches the frame.",
    beforeAlt: "Broken crank housing on a condo window in a high-rise",
    afterAlt: "New crank installed on the same condo window",
  },
  {
    before: "/images/services/hinge-richmond-hill-1-before.webp",
    after: "/images/services/hinge-richmond-hill-1-after.webp",
    title: "Rusted hinge track",
    text: "The hinge on this casement was rusted into a track full of dirt, so the crank was fighting it every time it turned. New hinges and a clean track took the load off the crank.",
    beforeAlt: "Rusted casement window hinge in a dirty track",
    afterAlt: "New casement window hinge installed in a clean track",
  },
  {
    before: "/images/services/hinge-richmond-hill-2-before.webp",
    after: "/images/services/hinge-richmond-hill-2-after.webp",
    title: "Worn hinge, sagging sash",
    text: "This sash was dropping at the corner and dragging on the frame. The fix was a pair of new hinges, not a new crank, and the window now closes square.",
    beforeAlt: "Worn casement window hinge before replacement",
    afterAlt: "New casement window hinge after replacement",
  },
];

export default function WindowCranksPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(crumbs),
            generateServiceSchema(
              "Window Crank & Hinge Repair",
              "/cranks",
              "Repair and replacement of casement and awning window cranks, operators, handles and hinges across the GTA.",
              { minPrice: 150, priceDescription: "Starting price per window, part and installation, before tax." }
            ),
            generateFAQSchema(FAQS),
            generateHowToSchema({
              name: "How Window Crank Repair Works",
              description: "Our step-by-step process for repairing casement and awning window cranks across the GTA.",
              steps: HOW_IT_WORKS.map((s) => ({ name: s.title, text: s.desc })),
            }),
          ]),
        }}
      />

      {/* ── Hero ── */}
      <section
        className="relative bg-gradient-to-br from-primary via-blue-800 to-primary-700 py-20 px-4 md:px-8 overflow-hidden"
        aria-label="Window crank repair hero"
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="svc-hero">
              {/* Breadcrumb */}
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

              <div className="inline-flex items-center gap-2 bg-[#dcfce7] text-[#166534] font-semibold px-4 py-2.5 rounded-lg mb-3">
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Send a photo for a price range</span>
              </div>

              <h1 className="text-[1.75rem] md:text-5xl font-bold text-white mb-3 md:mb-6 leading-[1.2] md:leading-tight">
                Window Crank &amp; Hinge Repair in Toronto
              </h1>
              <BeforeAfterStrip before="/images/services/crank-handle-before.webp" after="/images/services/crank-handle-after.webp" alt="Window crank repaired in Toronto" caption="Make your crank work like new" />
              <MobileHeroQuote service="Window Crank / Hardware Repair" warranty="1-year warranty on parts and labour" />
              <p className="text-xl text-blue-100 leading-relaxed mb-5">
                When a crank spins, slips or won&apos;t pull the window shut, the
                window is almost never the problem. We fix the crank, check the
                hinges that wore it out, and back the repair with a{" "}
                <strong className="text-white">1-year warranty on parts and labour</strong>.
              </p>
              <HeroQuickFacts
                price="Crank repairs start at $150. The $30 visit is credited back when you go ahead."
                facts={[
                  "We fix the crank. We don't try to sell you a new window.",
                  "Most cranks are fixed on the first visit.",
                  "Condos and older windows, including discontinued brands.",
                ]}
              />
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
                href="https://wa.me/14373448490?text=Hi%2C%20I%20need%20a%20window%20crank%20repaired"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp: Send a Photo
              </a>
            </div>

            {/* Hero image */}
            <div className="hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image
                  src="/images/services/window-crank-door.webp"
                  alt="Old worn casement window crank operator next to the new replacement crank on a window sill"
                  fill
                  className="object-cover"
                  sizes="50vw"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Trust badges */}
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
            A Broken Crank Doesn&apos;t Mean a Bad Window
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
            <p>
              Casement and awning windows open with a small gearbox on the sill,
              called an operator, and a folding handle on top of it. After 15 or 20
              years of Toronto winters, the gears wear, the handle teeth round off,
              and the hinges that carry the sash start to rust. None of that means
              the window has to go. The glass, the frame and the seals are usually
              fine.
            </p>
            <p>
              Most of the crank calls we get are the same few problems: a handle
              that spins, a window that won&apos;t close the last quarter inch, or a
              crank that has become so stiff it takes two hands. Each one has a
              specific cause, and each one has a repair that costs a small part of
              what a new window would.
            </p>
            <p>
              What makes a crank repair last is finding out why it failed. A crank
              that broke because the hinges were seizing will break again if only
              the crank is replaced. That is why our technicians look at the whole
              window first, and why we do hinges on the same visit when they need it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Symptoms ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="problems-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              What You&apos;re Seeing
            </span>
            <h2 id="problems-heading" className="text-3xl font-bold text-gray-900">
              What&apos;s Wrong With Your Window Crank?
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              Find the one that sounds like your window. These are the problems we
              see every week, and what is usually behind each one.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SYMPTOMS.map(({ title, desc }) => (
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

      {/* ── Why cranks break ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="why-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="why-heading" className="text-3xl font-bold text-gray-900 mb-5">
            Why Window Cranks Break, and Why We Check the Hinges First
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              A crank operator doesn&apos;t usually fail on its own. It fails because
              something is making it work too hard. The most common reasons we find:
            </p>
            <ul className="space-y-3">
              {[
                ["Stiff or rusted hinges.", "The sash hangs on its hinges. When they seize, every turn of the handle pushes against them until the gears strip."],
                ["Dirt and old grease in the track.", "Grit packs into the hinge track and the arm slide. The window still opens, but it drags, and the crank takes the strain."],
                ["Forcing a frozen window.", "In winter a sash can freeze to the weatherstrip. Cranking hard against ice is one of the fastest ways to break an operator."],
                ["A sash that has shifted.", "If the window has dropped or the frame has moved, the sash rubs at one corner and never closes square."],
                ["Plain age.", "Plastic handles and housings get brittle from sun and cold, especially on south-facing windows and in condo towers."],
              ].map(([b, t]) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    <strong className="text-gray-900">{b}</strong> {t}
                  </span>
                </li>
              ))}
            </ul>
            <p>
              So the visit starts with the window, not the part. The technician
              opens and closes it, checks how the sash sits, looks at the hinges and
              the track, and only then decides what needs replacing. Sometimes the
              answer is just a handle. Sometimes it is a crank and two hinges. You see
              the written quote before anything is touched.
            </p>
          </div>
        </div>
      </section>

      {/* ── Before / After ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="before-after-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Our Work
            </span>
            <h2 id="before-after-heading" className="text-3xl font-bold text-gray-900">
              Before &amp; After: Real Crank and Hinge Repairs
            </h2>
            <p className="text-gray-500 mt-3 leading-relaxed max-w-2xl mx-auto">
              Photos from our own jobs in the GTA. Same windows, same day.
            </p>
          </div>

          <div className="space-y-10">
            {beforeAfter.map((job) => (
              <div key={job.title} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                <div className="grid grid-cols-2">
                  {[
                    { src: job.before, alt: job.beforeAlt, label: "Before", color: "bg-red-600" },
                    { src: job.after, alt: job.afterAlt, label: "After", color: "bg-green-600" },
                  ].map((img) => (
                    <div key={img.label} className="relative aspect-[3/4] md:aspect-[4/3] overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center ${img.color} text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest`}>
                          {img.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{job.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{job.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center mt-8 text-gray-500 text-sm">
            More finished jobs on our{" "}
            <Link href="/projects" className="text-primary font-semibold hover:underline">
              projects page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── Price ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="price-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Straight Answer
            </span>
            <h2 id="price-heading" className="text-3xl font-bold text-gray-900">
              How Much Does Window Crank Repair Cost?
            </h2>
          </div>

          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-8 text-center mb-10">
            <p className="text-4xl font-bold text-primary mb-2">Starting at $150</p>
            <p className="text-gray-700 font-medium">per window, part and installation included, before tax</p>
            <p className="text-gray-500 text-sm mt-4 max-w-xl mx-auto leading-relaxed">
              The technician gives you a written quote on the spot after looking at
              the window. The $30 visit is credited back if you go ahead.
            </p>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-5">What changes the price</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PRICE_FACTORS.map(({ title, desc }) => (
              <div key={title} className="rounded-xl border border-gray-200 p-5">
                <p className="font-semibold text-gray-900 mb-1">{title}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed mt-8">
            For comparison, replacing a single casement window usually costs well
            over a thousand dollars once the window, removal and installation are
            added up. When the frame and the glass are in good shape, new hardware
            gives you a window that works like it did when it was installed, for a
            fraction of that.
          </p>
        </div>
      </section>

      {/* ── Window types ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="types-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="types-heading" className="text-3xl font-bold text-gray-900">
              Casement, Awning and Condo Cranks
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              Cranks look alike but are not interchangeable. The right part depends
              on how the window opens.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WINDOW_TYPES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose a Window Specialist ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="compare-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Know the Difference
            </span>
            <h2 id="compare-heading" className="text-3xl font-bold text-gray-900">
              Why Choose a Window Specialist
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-500 mb-6">The Handyman Option</h3>
              <ul className="space-y-4">
                {[
                  "No written warranty or unclear terms",
                  "Replaces the crank without checking why it failed",
                  "May not carry your exact hardware brand",
                  "Limited experience with casement and awning operators",
                  "Hinges left for another day",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-500">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary/5 rounded-2xl p-8 border-2 border-primary/20 relative">
              <div className="absolute -top-3 left-6">
                <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Recommended
                </span>
              </div>
              <h3 className="text-lg font-bold text-primary mb-6">LuminaSky Glass Services</h3>
              <ul className="space-y-4">
                {[
                  "1-year warranty on parts and labour",
                  "Window and glass specialists only",
                  "Checks hinges, track and sash before replacing anything",
                  "AmesburyTruth, Roto and major brands, plus discontinued lines",
                  "Most repairs done in about 30 minutes, first visit",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="process-heading">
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
              Tip for the photo: open the window first, so we can see the crank, the arm and the hinge together.
            </p>
          </div>
        </div>
      </section>

      {/* ── Colour change ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="colour-heading">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-7 h-7 text-accent" aria-hidden="true" />
            <h2 id="colour-heading" className="text-3xl font-bold text-gray-900">
              Updating to Black or Matching Hardware
            </h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Not every crank job is a repair. Many homeowners redoing a kitchen or
            painting a room want the old white cranks and locks gone. We swap full
            sets, every crank and every lock in the house, to black, bronze or
            another finish.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The technician photographs each piece of hardware first so we can match
            the exact models with our supplier instead of guessing. That way the new
            hardware drops into the same holes, and if you want to see the finish
            first, we can bring a sample to hold against your frame before you
            decide.
          </p>
        </div>
      </section>

      {/* ── Maintenance ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="care-heading">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Droplets className="w-7 h-7 text-accent" aria-hidden="true" />
            <h2 id="care-heading" className="text-3xl font-bold text-gray-900">
              How to Make Your Cranks Last
            </h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-5">
            Our technicians show you this after every repair. It takes a few minutes
            once a year and saves most of the crank failures we see.
          </p>
          <ul className="space-y-3 text-gray-600 leading-relaxed">
            {[
              "Open each window fully once a year and vacuum the hinge track and the area around the operator.",
              "Use a silicone spray or a dry lubricant on the hinges and the arm slide, not oil or grease, which hold dirt.",
              "If a window feels stiff, stop cranking. Push gently on the sash to free it and find out what is holding it.",
              "In winter, never force a window that is frozen shut. Let it warm up first.",
              "Close the window with the crank, then lock it. Locking a window that is not fully closed bends the hardware.",
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-1" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Hardware Brands ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="brands-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Parts We Carry
            </span>
            <h2 id="brands-heading" className="text-3xl font-bold text-gray-900 mb-4">
              Hardware Brands We Stock &amp; Service
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              We carry replacement parts for the hardware used in most Canadian
              homes, and we source discontinued lines for older windows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {BRANDS.map(({ name, note }) => (
              <div
                key={name}
                className="bg-white rounded-xl border border-gray-200 p-5 flex items-start gap-3 hover:border-accent/40 hover:shadow-sm transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{name}</p>
                  <p className="text-gray-500 text-sm mt-0.5 leading-snug">{note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-6 text-center max-w-2xl mx-auto">
            <p className="text-gray-700 leading-relaxed">
              <strong className="text-primary">Not sure which brand you have?</strong>{" "}
              Send us a close-up photo of your crank handle and mechanism. We will
              identify it for you. Have Truth hardware?{" "}
              <Link href="/cranks/truth-hardware-crank-repair" className="text-primary font-semibold hover:underline">
                See our Truth Hardware crank repair page
              </Link>
              .
            </p>
            <a
              href={EMAIL_HREF}
              className="inline-flex items-center gap-2 mt-4 text-accent font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Email a Photo: {EMAIL}
            </a>
          </div>
        </div>
      </section>

      {/* ── What We Repair ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="repairs-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Full Scope of Work
            </span>
            <h2 id="repairs-heading" className="text-3xl font-bold text-gray-900">
              What We Repair &amp; Replace
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REPAIR_ITEMS.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-5 border border-gray-100 hover:border-accent/30 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-4 h-4 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{title}</h3>
                <p className="text-gray-500 text-sm leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Warranty ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="warranty-heading">
        <div className="max-w-3xl mx-auto text-center">
          <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-4" aria-hidden="true" />
          <h2 id="warranty-heading" className="text-3xl font-bold text-gray-900 mb-4">
            1-Year Warranty on Crank and Hinge Repairs
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Every crank, hinge and hardware repair is backed by a{" "}
            <strong className="text-primary">1-year warranty covering parts and labour</strong>.
            If the hardware we installed fails within a year, we come back and fix it at no cost.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed">
            Excludes vandalism, impact damage and forced operation. Licensed and insured in Ontario.
          </p>
        </div>
      </section>

      <ServiceTestimonials service="cranks" />
      <CrankNudge />

      {/* ── FAQ ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Common Questions
            </span>
            <h2 id="faq-heading" className="text-3xl font-bold text-gray-900">
              Window Crank Repair Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden group shadow-sm"
              >
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-primary transition-colors list-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight
                    className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform shrink-0 ml-4"
                    aria-hidden="true"
                  />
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
              Broken Crank? Send Us a Photo
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto">
              Open the window, take a close-up of the crank and the arm, and send it
              over. We will tell you what it likely is and what it should cost. We
              also repair{" "}
              <Link href="/patio-door-repair" className="text-primary font-semibold hover:underline">
                patio door hardware
              </Link>
              , including rollers, locks and handles, and crank work is part of our
              full{" "}
              <Link href="/window-repair-toronto" className="text-primary font-semibold hover:underline">
                window repair
              </Link>{" "}
              service.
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

      {WINTER_READY_ENABLED && (
        <section className="bg-accent/5 border-t border-accent/10 py-6 px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center">
            <Snowflake className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
            <p className="text-gray-700">
              Getting ready for winter?{" "}
              <Link href="/winter-ready" className="text-accent font-semibold hover:underline">
                Book a $30 Winter Ready Inspection.
              </Link>
            </p>
          </div>
        </section>
      )}


      {/* Related Reading */}
      <section className="py-8 px-4 md:px-8 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <p className="text-gray-700 font-medium">
            Related reading:{" "}
            <Link href="/blog/window-crank-repair-toronto" className="text-primary font-semibold hover:underline">
              Why Your Window Crank Broke, and What Actually Needs Fixing
            </Link>
          </p>
          <p className="text-gray-700 font-medium">
            Also:{" "}
            <Link href="/blog/broken-window-crank-what-to-do" className="text-primary font-semibold hover:underline">
              Window Crank Broken? Here&apos;s What to Do Before Calling a Repair Company
            </Link>
          </p>
          <p className="text-gray-700 font-medium">
            Hinges and locks too:{" "}
            <Link href="/blog/casement-window-repair-hinges-cranks-locks" className="text-primary font-semibold hover:underline">
              Casement Window Repair: Hinges, Cranks and Locks
            </Link>
          </p>
        </div>
      </section>

      <RelatedArticles slugs={["broken-window-crank-what-to-do", "window-crank-repair-toronto", "sliding-patio-door-wont-slide"]} />

      <CTABanner
        title="Ready to Fix Your Window Cranks?"
        subtitle="Most repairs done on the first visit. Written quote before any work starts."
      />
    </>
  );
}
