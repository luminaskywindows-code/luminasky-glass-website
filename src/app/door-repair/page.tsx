import type { Metadata } from "next";
import { MobileHeroQuote } from "@/components/services/MobileHeroQuote";
import { DesktopQuoteBar } from "@/components/services/DesktopQuoteBar";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Phone, ChevronRight, Wrench, MessageCircle, DoorOpen, Lock, Building2, Zap, ShieldAlert, Hammer } from "lucide-react";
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
  { name: "Door Repair", url: "/door-repair" },
];

const TRUST_POINTS = [
  "Licensed & insured in Ontario",
  "Written price before work",
  "1-year warranty on door repairs",
  "Homes, condos and businesses",
];

const SERVICES_GRID = [
  {
    icon: DoorOpen,
    title: "Front & entry door repair",
    desc: "Doors that stick, drag, sag or won't latch. Hinges, frames, strike plates and weather stripping, in wood, steel and fibreglass.",
  },
  {
    icon: Hammer,
    title: "Door replacement & installation",
    desc: "New entry, interior and back doors measured, supplied and installed so they close, seal and lock the way they should.",
  },
  {
    icon: Lock,
    title: "Locks & hardware",
    desc: "Lock repair and replacement, cylinders, deadbolts, handles and handlesets, closers and door stops.",
  },
  {
    icon: Building2,
    title: "Commercial door repair",
    desc: "Storefront and aluminum doors, door closers, panic bars, pivots, and steel and fire-rated doors for offices, stores and buildings.",
  },
  {
    icon: Zap,
    title: "Automatic door repair",
    desc: "Sliding and swing automatic doors, sensors, operators and accessibility push buttons that stop working or open slowly.",
    link: { href: "/automatic-door-repair", text: "More on automatic door repair" },
  },
  {
    icon: ShieldAlert,
    title: "Emergency & break-in repair",
    desc: "Kicked-in doors, split frames, doors that won't lock and broken door glass. We secure it first, then fix it properly.",
  },
];

const EXISTING_PAGES = [
  { href: "/patio-door-repair", title: "Patio & sliding door repair", desc: "Rollers, tracks, locks and patio door glass." },
  { href: "/front-door-glass", title: "Front door glass", desc: "Broken, foggy or dated glass inserts and sidelites." },
  { href: "/screen-storm-doors", title: "Screen & storm doors", desc: "Storm door repair, closers and screens." },
  { href: "/commercial-glass-repair", title: "Storefront glass", desc: "Broken storefront and commercial door glass." },
];

const WHAT_WE_FIX = [
  "Door won't close or latch",
  "Door sticks or drags on the floor",
  "Sagging door, loose hinges",
  "Cracked or split door frame",
  "Kicked-in door after a break-in",
  "Lock won't turn or key sticks",
  "Deadbolt doesn't line up",
  "Broken handle or handleset",
  "Draft around the door",
  "Worn weather stripping and door sweep",
  "Door closer leaking or slamming",
  "Panic bar or exit device not working",
  "Storefront door won't lock",
  "Pivot or floor closer failure",
  "Automatic door sensor not responding",
  "Automatic door opens slowly or stops",
  "Accessibility push button not working",
  "Steel door rusting or not latching",
  "Broken door glass or sidelite",
  "Interior door off its hinges",
];

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Tell us what's wrong",
    desc: "Call or send a photo of the door. We'll ask a few questions and book a visit at a time that works for you.",
  },
  {
    step: "2",
    title: "We come and look at it",
    desc: "The visit is $30, and it's credited to the job if you go ahead. The technician finds the cause, not just the symptom.",
  },
  {
    step: "3",
    title: "You get a written price on the spot",
    desc: "If the door can be repaired, that's what we quote. You approve the price before any work starts.",
  },
  {
    step: "4",
    title: "We fix it",
    desc: "Most repairs are done the same visit. If a part or a new door has to be ordered, we book the second visit with you.",
  },
  {
    step: "5",
    title: "Warranty on the invoice",
    desc: "Door repairs come with 1 year on parts and labour, written on your invoice.",
  },
];

const FAQS = [
  {
    q: "Is it cheaper to fix a door or replace it?",
    a: "In most cases, yes, a repair costs much less. Sagging, sticking, latching and lock problems usually come from hinges, the strike, the frame or the hardware, and all of those can be fixed. We recommend a new door only when the slab itself is cracked, rotted, badly warped or kicked in beyond repair.",
  },
  {
    q: "How much does door repair cost in Toronto?",
    a: "It depends on the door and what failed. A hinge or strike adjustment costs far less than a new lock, a closer or a frame repair. The visit is $30 and credited to the job if you go ahead, and you get a written price on the spot before any work starts.",
  },
  {
    q: "Why won't my door close or latch?",
    a: "The most common causes are loose or worn hinges, a door that has dropped in the frame, a strike plate that no longer lines up, or a frame that has moved with the seasons. Most of these are fixed in one visit.",
  },
  {
    q: "Do you repair commercial doors?",
    a: "Yes. We repair storefront and aluminum doors, door closers, panic bars, pivots, steel and fire-rated doors, and automatic doors for stores, offices, clinics and condo buildings. We can schedule work outside your business hours.",
  },
  {
    q: "Do you fix automatic doors?",
    a: "Yes. We repair sliding and swing automatic doors, sensors, operators and accessibility push buttons. Tell us the make if you know it, and what the door is doing.",
  },
  {
    q: "Can you repair a door after a break-in?",
    a: "Yes. We secure the door the same day so your home or business is safe, then repair the frame, replace the lock or replace the door. There's no special emergency price.",
  },
  {
    q: "Do you replace and install new doors?",
    a: "Yes. We measure, supply and install entry, interior and back doors, and commercial doors. We'll tell you honestly if a repair will do the job instead.",
  },
  {
    q: "Is the work under warranty?",
    a: "Yes. Door repairs come with 1 year on parts and labour. Glass in doors follows our glass warranty: 2 years parts and labour on sealed units, then up to 5 years on the glass unit itself.",
  },
];

export const metadata: Metadata = {
  title: "Door Repair Toronto: Front, Commercial & Automatic Doors",
  description:
    "Door repair and replacement in Toronto and the GTA. Doors that stick, won't latch or won't lock, broken frames, closers, storefront and automatic doors. Written price on the spot.",
  alternates: { canonical: "/door-repair" },
  openGraph: {
    title: "Door Repair Toronto: Front, Commercial & Automatic Doors | LuminaSky",
    description:
      "Door repair and replacement in Toronto and the GTA. Doors that stick, won't latch or won't lock, broken frames, closers, storefront and automatic doors.",
    url: "/door-repair",
    images: [
      {
        url: "/api/og?title=Door%20Repair%20Toronto&subtitle=Front%2C%20Commercial%20%26%20Automatic%20Doors",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Door Repair Toronto",
      },
    ],
  },
};

export default function DoorRepairPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(BREADCRUMBS),
            generateServiceSchema(
              "Door Repair and Replacement",
              "/door-repair",
              "LuminaSky Glass Services repairs and replaces residential, commercial and automatic doors across Toronto and the GTA."
            ),
            generateFAQSchema(FAQS),
            generateHowToSchema({
              name: "How Door Repair Works",
              description: "How a door repair visit works with LuminaSky in Toronto and the GTA.",
              steps: PROCESS_STEPS.map((s) => ({ name: s.title, text: s.desc })),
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
                Door Repair &amp; Replacement in Toronto and the GTA
              </h1>
              <MobileHeroQuote service="Door Repair" warranty="1 year parts and labour on door repairs" />
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                <strong>Front doors, commercial doors and automatic doors.</strong> Doors that stick, sag, won&apos;t latch or won&apos;t lock, broken frames, closers and locks. We repair first and replace only when the door can&apos;t be saved, and you get a written price on the spot.
              </p>
              <DesktopQuoteBar inline service="Door Repair" title="Tell us what the door is doing" />
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
                >
                  Book a Visit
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
                href="https://wa.me/14373448490?text=Hi%2C%20I%20need%20help%20with%20a%20door"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp: Send a Photo of the Door
              </a>
              <Link href="/warranty" className="inline-flex items-center gap-2 text-accent-light text-sm mt-4 hover:text-white transition-colors">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                1-Year Parts &amp; Labour Warranty on Door Repairs
              </Link>
            </div>

            <div className="relative aspect-[4/3] max-h-[420px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/services/front-door-scarborough-after.webp"
                alt="New white front door with a decorative leaded glass insert, installed by LuminaSky in Scarborough"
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

      {/* Services */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="door-services-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              What We Do
            </span>
            <h2 id="door-services-heading" className="text-3xl font-bold text-gray-900">
              Door Repair Services
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              Residential and commercial, every type of door: wood, steel, fibreglass, aluminum and glass.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_GRID.map(({ icon: Icon, title, desc, link }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-gray-100 hover:border-accent/30 hover:shadow-sm transition-all">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                {link && (
                  <Link href={link.href} className="inline-block mt-3 text-sm text-primary font-semibold hover:underline">
                    {link.text} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXISTING_PAGES.map((p) => (
              <Link key={p.href} href={p.href} className="block bg-gray-50 rounded-xl border border-gray-100 p-5 hover:border-primary/30 transition-colors">
                <span className="font-semibold text-gray-900">{p.title} &rarr;</span>
                <span className="block text-sm text-gray-500 mt-1">{p.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What we fix */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="what-we-fix-heading">
        <div className="max-w-5xl mx-auto">
          <h2 id="what-we-fix-heading" className="text-3xl font-bold text-gray-900 mb-3">
            Door Problems We Fix
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            If your door is doing any of these, it can usually be repaired without replacing the whole door.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {WHAT_WE_FIX.map((x) => (
              <li key={x} className="flex items-start gap-2 text-gray-700">
                <Wrench className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Repair or replace */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="repair-replace-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="repair-replace-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Repair First, Replace Only When You Have To
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            A door that drags or won&apos;t latch is rarely a dead door. Most of the time a hinge has worn, the door has dropped a few millimetres in the frame, or the strike no longer lines up with the latch. Those are repairs, and they cost a fraction of a new door.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We recommend a new door when the slab is cracked, rotted, badly warped or kicked in past saving. When that&apos;s the case, we measure, supply and install the new door, and we&apos;ll show you why the old one can&apos;t be repaired before you decide.
          </p>
        </div>
      </section>

      {/* Homes and businesses */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="homes-business-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="homes-business-heading" className="text-3xl font-bold text-gray-900 mb-8 text-center">
            For Homes and for Businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Homes and condos</h3>
              <p className="text-gray-600 leading-relaxed">
                Front and back doors, interior doors, patio doors, storm doors and the glass in them. We work inside condo units on any floor, and leave the place clean.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Stores, offices and buildings</h3>
              <p className="text-gray-600 leading-relaxed">
                Storefront and aluminum entrances, closers, panic bars, pivots, steel and fire-rated doors, and automatic doors. Property managers get one company for the doors and the glass, and we can work after hours so you stay open.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real work */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="door-work-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Our Work
            </span>
            <h2 id="door-work-heading" className="text-3xl font-bold text-gray-900">
              Doors We&apos;ve Worked On
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="relative aspect-[3/4]">
                  <Image src="/images/services/front-door-scarborough-before.webp" alt="Dated cream double front doors before replacement in Scarborough" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  <span className="absolute top-2 left-2 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded">Before</span>
                </div>
                <div className="relative aspect-[3/4]">
                  <Image src="/images/services/front-door-scarborough-after.webp" alt="New white front door with decorative leaded glass after LuminaSky replacement in Scarborough" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  <span className="absolute top-2 left-2 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">After</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Front door replacement, Scarborough</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Outdated double doors swapped for a modern single door with a decorative leaded glass insert.</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="relative aspect-[3/4]">
                  <Image src="/images/services/toronto-door-insert-replacement-before.webp" alt="Front door with a dated glass insert before replacement in Toronto" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  <span className="absolute top-2 left-2 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded">Before</span>
                </div>
                <div className="relative aspect-[3/4]">
                  <Image src="/images/services/toronto-door-insert-replacement-after.webp" alt="Front door with a new glass insert after LuminaSky replacement in Toronto" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  <span className="absolute top-2 left-2 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">After</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Door insert replacement, Toronto</h3>
                <p className="text-gray-600 text-sm leading-relaxed">The door stayed, the old insert came out and a new one went in. No new door needed.</p>
              </div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            <InlineVideoPlayer
              videoId="zjcjoSpsz3A"
              title="Watch a front door glass replacement"
              isShort={true}
              className="w-full max-w-sm mx-auto"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Front door glass, start to finish</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                A front door glass replacement from one of our jobs. The door stays, the glass is replaced and sealed.
              </p>
              <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-primary font-semibold hover:underline">
                See more of our projects &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="py-14 px-4 md:px-8 bg-primary" aria-labelledby="emergency-heading">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="emergency-heading" className="text-3xl font-bold text-white mb-4">
            Door Kicked In or Won&apos;t Lock?
          </h2>
          <p className="text-blue-100 leading-relaxed mb-6">
            After a break-in, or when a door won&apos;t lock at night, we come out and secure it, then repair the frame, the lock or the door. There&apos;s no special emergency price.
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-4 rounded-md shadow-lg transition-all"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call 437-344-8490
          </a>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="process-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="process-heading" className="text-3xl font-bold text-gray-900 mb-8">
            How a Door Repair Visit Works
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
        </div>
      </section>

      <ServiceTestimonials service="door-repair" />

      {/* Service area */}
      <section className="py-12 px-4 md:px-8 bg-white" aria-labelledby="area-heading">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="area-heading" className="text-2xl font-bold text-gray-900 mb-3">
            Door Repair Across Toronto and the GTA
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We&apos;re based in Thornhill and repair doors in homes, condos and businesses across Toronto and the Greater Toronto Area.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Common Questions
            </span>
            <h2 id="faq-heading" className="text-3xl font-bold text-gray-900">
              Door Repair FAQs
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden group">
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

      <CTABanner
        title="Get Your Door Working Again"
        subtitle="Send a photo of the door, or book a $30 visit, credited to your repair."
      />
    </>
  );
}
