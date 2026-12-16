import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ChevronRight,
  Wrench,
  MapPin,
} from "lucide-react";
import { CTABanner } from "@/components/shared/CTABanner";
import { RelatedArticles } from "@/components/shared/RelatedArticles";
import { ServiceTestimonials } from "@/components/shared/ServiceTestimonials";
import { COMMERCIAL_GLASS_CITY_PAGES } from "@/lib/commercial-glass-city-data";
import { ServiceCard } from "@/components/shared/ServiceCard";
import {
  SERVICES,
  PHONE_HREF,
} from "@/lib/constants";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
  generateHowToSchema,
} from "@/lib/schema";

const HERO_IMAGE = {
  src: "/images/services/door-after-repaired.webp",
  alt: "Shattered commercial front door glass after break-in, emergency glass repair by LuminaSky",
};

const BEFORE_AFTER = {
  before: {
    src: "/images/services/door-after-repaired.webp",
    alt: "Shattered commercial front door glass after break-in: glass everywhere, security compromised",
    badge: "Before: Emergency Call",
    heading: "Shattered Glass After Break-In",
    caption:
      "Business called us at night for emergency board-up and glass replacement. Security compromised, glass everywhere, urgent response needed.",
  },
  after: {
    src: "/images/services/door-before-broken.webp",
    alt: "Fully restored commercial front door with new tempered glass installed by LuminaSky Glass Services",
    badge: "After: Fully Restored",
    heading: "New Tempered Glass, Security Restored",
    caption:
      "Same location, next day. Fast board-up, day or night. Permanent glass replacement installed the following morning. Business back to normal.",
  },
};

const COMMERCIAL_TYPES = [
  {
    title: "Storefront glass replacement",
    text: "Storefront windows and display windows for shops, restaurants and offices. We replace broken, cracked or foggy storefront glass with tempered safety glass. For chips, cracks and failed seals, storefront glass repair is often possible without replacing the whole pane.",
  },
  {
    title: "Commercial door glass",
    text: "Glass entry doors, storefront doors and office doors. We replace the glass and get the door secure again.",
  },
  {
    title: "Office and lobby glass",
    text: "Glass doors, sidelites and partitions in office buildings and building lobbies.",
  },
  {
    title: "Commercial skylights",
    text: "Pyramid skylights, flat skylights and glass towers in condos, offices and retail spaces. We replace failed glass units and repair leaks.",
  },
];

const PROCESS = [
  {
    step: "Call Us",
    desc: "24/7, any day.",
  },
  {
    step: "Secure",
    desc: "Fast board-up, day or night. We clean up the broken glass.",
  },
  {
    step: "Measure",
    desc: "We measure for the permanent glass on the same visit.",
  },
  {
    step: "Replace",
    desc: "We install the new glass and remove the board-up.",
  },
];

const FAQS = [
  {
    q: "Do you offer emergency glass repair at night and on weekends?",
    a: "Yes. We're available 24/7, including nights, weekends and holidays. We respond fast, 24/7, to board up and secure your business.",
  },
  {
    q: "How fast can you replace a broken storefront window?",
    a: "We board up right away so you're secure. The permanent glass is cut to size, and we install it as soon as it's ready. We'll give you the timeline when we measure.",
  },
  {
    q: "Do you do the board-up yourselves?",
    a: "Yes. Our own crew handles the board-up, the cleanup and the permanent glass. No subcontractors.",
  },
  {
    q: "What kind of glass do you install in storefronts and commercial doors?",
    a: "Tempered safety glass, which is required for doors and storefronts. Laminated glass is available on request for extra security.",
  },
  {
    q: "Do you work with property managers and condo buildings?",
    a: "Yes. We work with property managers, condo boards and building owners across the GTA, for both emergencies and planned glass work.",
  },
];

const RELATED_SLUGS = ["front-door-glass", "foggy-windows", "skylights"];

const COMMERCIAL_PROBLEMS = [
  {
    title: "Cracked storefront glass",
    desc: "A crack in the storefront looks bad and weakens the glass. We measure, order, and install commercial-grade replacements.",
  },
  {
    title: "Foggy insulated glass units",
    desc: "When the seal between panes fails, moisture gets trapped inside. We replace the IGU without touching the frame.",
  },
  {
    title: "Door closer failure",
    desc: "Commercial door closers take heavy use. When they leak oil or lose tension, the door slams or won't latch. We replace them.",
  },
  {
    title: "Broken pivot hinges",
    desc: "Pivot doors in offices and lobbies rely on floor and header pivots. We source and install commercial-grade replacements.",
  },
  {
    title: "Vandalism or break-in damage",
    desc: "Broken glass after a break-in needs fast boarding and permanent replacement. We handle the temporary fix and the final install.",
  },
  {
    title: "Leaking window frames",
    desc: "Water infiltration around commercial window frames causes damage inside. We reseal or replace the affected units.",
  },
];

const BREADCRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Commercial Glass Repair", url: "/commercial-glass-repair" },
];

export const metadata: Metadata = {
  title: "Commercial Glass Repair Toronto: Storefronts, Offices & Condos",
  description:
    "Commercial glass repair in Toronto and the GTA. Storefront glass, commercial doors, partition walls, 24/7 emergency board-up.",
  alternates: { canonical: "/commercial-glass-repair" },
  openGraph: {
    title: "Commercial Glass Repair Toronto: Storefronts, Offices & Condos | LuminaSky",
    description:
      "Commercial glass repair in Toronto and the GTA. Storefront glass, commercial doors, partition walls, 24/7 emergency board-up.",
    url: "/commercial-glass-repair",
    images: [
      {
        url: "/api/og?title=Commercial%20Glass%20Repair&subtitle=Storefronts%2C%20Offices%2C%2024%2F7%20Service",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Commercial Glass Repair",
      },
    ],
  },
};

export default function CommercialGlassRepairPage() {
  const relatedServices = SERVICES.filter((s) =>
    RELATED_SLUGS.includes(s.slug)
  ).slice(0, 3);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(BREADCRUMBS),
            generateServiceSchema(
              "Commercial Glass Repair",
              "/commercial-glass-repair",
              "LuminaSky Glass Services provides 24/7 commercial glass repair across Toronto and the GTA, including storefront glass replacement, commercial door glass and emergency board-up."
            ),
            generateFAQSchema(FAQS),
            generateHowToSchema({
              name: "How Commercial Glass Repair Works",
              description: "Our step-by-step process for commercial glass repair and storefront glass replacement across Toronto and the GTA.",
              steps: [
                { name: "Emergency Contact", text: "Call 437-344-8490 any time, 24/7. For break-ins or shattered storefronts, we prioritize board-up to secure your property." },
                { name: "On-Site Assessment", text: "A technician visits your business, measures the damaged glass, and assesses the frame and hardware." },
                { name: "Written Quote", text: "You receive a detailed written quote covering glass, labour and any hardware needed, before work begins." },
                { name: "Glass Fabrication", text: "Commercial glass is custom-made to your exact specifications: tempered, laminated or insulated units as required by code." },
                { name: "Professional Installation", text: "Our team installs the new glass, verifies the seal and ensures your storefront is secure and clean." },
              ],
            }),
          ]),
        }}
      />

      {/* Hero */}
      <section
        className="relative bg-gradient-to-br from-primary via-blue-800 to-primary-700 py-20 px-4 md:px-8 overflow-hidden"
        aria-label="Commercial glass repair hero section"
      >
        <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
          <Image
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fill
            className="object-cover opacity-25"
            sizes="(min-width: 1024px) 100vw, 1px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-primary/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid gap-10 items-center grid-cols-1 lg:grid-cols-2">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex items-center gap-2 text-sm text-blue-200 flex-wrap">
                  {BREADCRUMBS.map((crumb, index) => (
                    <li key={crumb.url} className="flex items-center gap-2">
                      {index < BREADCRUMBS.length - 1 ? (
                        <>
                          <Link
                            href={crumb.url}
                            className="hover:text-white transition-colors"
                          >
                            {crumb.name}
                          </Link>
                          <span aria-hidden="true">/</span>
                        </>
                      ) : (
                        <span
                          className="text-white font-medium"
                          aria-current="page"
                        >
                          {crumb.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Commercial Glass Repair Toronto: Storefront &amp; Office Glass
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl">
                <strong>LuminaSky Glass Services provides commercial glass repair across the GTA for storefronts, office buildings, condo buildings, and retail spaces, with 24/7 emergency board-up and fast response.</strong> We stock plywood in advance for after-hours jobs, handle insurance documentation, and work with property managers on volume pricing. Services include storefront windows, office glass, decorative door glass, and sealed unit replacement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call Now: 24/7
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border-2 border-white/70 text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
                >
                  Get Quote
                </Link>
              </div>
              <Link href="/warranty" className="inline-flex items-center gap-2 text-accent-light text-sm mt-4 hover:text-white transition-colors">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" /></svg>
                2-Year Parts & Labour Warranty on Glass
              </Link>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Glass Repair, 24/7 */}
      <section
        className="py-16 px-4 md:px-8 bg-white"
        aria-labelledby="emergency-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <h2
              id="emergency-heading"
              className="text-3xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Emergency Glass Repair Toronto, 24/7
            </h2>
            <p className="text-gray-600 leading-relaxed">
              A broken storefront window can&apos;t wait until Monday. It leaves
              your business open to the weather, theft and liability. We&apos;re
              available 24/7, any day, any time. We respond fast to
              board up and secure the opening, then schedule the permanent glass
              replacement as fast as possible. For residential emergencies, see our{" "}
              <Link href="/emergency-glass-repair" className="text-primary font-semibold hover:underline">emergency glass repair service</Link>.
            </p>
          </div>

          {/* Before/After */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="relative group">
              <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {BEFORE_AFTER.before.badge}
              </div>
              <div className="relative rounded-xl overflow-hidden bg-gray-200 aspect-[4/3]">
                <Image
                  src={BEFORE_AFTER.before.src}
                  alt={BEFORE_AFTER.before.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-gray-900 mb-1">
                  {BEFORE_AFTER.before.heading}
                </h3>
                <p className="text-gray-500 text-sm">
                  {BEFORE_AFTER.before.caption}
                </p>
              </div>
            </div>
            {/* After */}
            <div className="relative group">
              <div className="absolute top-4 left-4 z-10 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {BEFORE_AFTER.after.badge}
              </div>
              <div className="relative rounded-xl overflow-hidden bg-gray-200 aspect-[4/3]">
                <Image
                  src={BEFORE_AFTER.after.src}
                  alt={BEFORE_AFTER.after.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-gray-900 mb-1">
                  {BEFORE_AFTER.after.heading}
                </h3>
                <p className="text-gray-500 text-sm">
                  {BEFORE_AFTER.after.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Glass We Repair and Replace */}
      <section
        className="py-16 px-4 md:px-8 bg-gray-50"
        aria-labelledby="types-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              What We Do
            </span>
            <h2
              id="types-heading"
              className="text-3xl font-bold text-gray-900"
            >
              Commercial Glass We Repair and Replace
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMERCIAL_TYPES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-gray-100 p-6"
              >
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.text}
                  {item.title === "Commercial skylights" && (
                    <>
                      {" "}
                      <Link href="/skylights" className="text-primary font-semibold hover:underline">
                        Skylight repair &rarr;
                      </Link>
                    </>
                  )}
                </p>
              </div>
            ))}
            {/* Condo buildings */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                Condo buildings
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Lobby doors, common area glass and windows in condo buildings.
                We work with{" "}
                <Link
                  href="/property-managers"
                  className="text-primary hover:underline"
                >
                  property managers
                </Link>{" "}
                and condo boards across the GTA.
              </p>
            </div>
            {/* Foggy commercial windows */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                Foggy commercial windows
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Failed sealed units in office and commercial windows. We replace
                the glass unit and keep the frame. See{" "}
                <Link
                  href="/foggy-windows"
                  className="text-primary hover:underline"
                >
                  foggy window repair
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Board Up Service Toronto */}
      <section
        className="py-16 px-4 md:px-8 bg-white"
        aria-labelledby="boardup-heading"
      >
        <div className="max-w-3xl mx-auto">
          <h2
            id="boardup-heading"
            className="text-3xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Board Up Service Toronto
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our emergency board up services are available 24/7 across Toronto
            and the GTA. After a break-in, vandalism or an accident, the first step is to
            secure the property. Our own crew boards up the opening, cleans up
            the broken glass, and measures for the permanent replacement in the
            same visit. You&apos;re secure the same night.
          </p>
        </div>
      </section>

      {/* Safety Glass */}
      <section
        className="py-16 px-4 md:px-8 bg-gray-50"
        aria-labelledby="safety-heading"
      >
        <div className="max-w-3xl mx-auto">
          <h2
            id="safety-heading"
            className="text-3xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Safety Glass
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Commercial doors and storefronts need safety glass. We install
            tempered glass, and laminated glass is available on request for
            extra security. For residential windows, see our{" "}
            <Link href="/glass-replacement" className="text-primary font-semibold hover:underline">glass replacement service</Link>.
            For a breakdown of what affects pricing, see our{" "}
            <Link href="/window-repair-cost" className="text-primary font-semibold hover:underline">window repair cost guide</Link>.
          </p>
          <p className="text-sm italic text-gray-500 mt-4">
            Pricing shown is a general estimate based on typical jobs across the GTA. Final pricing depends on size, access, frame condition, and other site-specific factors. For an exact written quote, call{" "}
            <a href="tel:+14373448490" className="text-primary hover:underline">(437) 344-8490</a>.
          </p>
        </div>
      </section>

      {/* ── Common Commercial Glass Problems ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="problems-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              We Fix These
            </span>
            <h2 id="problems-heading" className="text-3xl font-bold text-gray-900">
              Common Commercial Glass Problems We Fix
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              From storefronts to office towers, these are the issues we handle for commercial property owners and managers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMERCIAL_PROBLEMS.map(({ title, desc }) => (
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

      {/* How It Works */}
      <section
        className="py-16 px-4 md:px-8 bg-gray-50"
        aria-labelledby="process-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              How It Works
            </span>
            <h2
              id="process-heading"
              className="text-3xl font-bold text-gray-900"
            >
              Our Process
            </h2>
          </div>
          <div
            className="grid gap-6"
            style={{
              gridTemplateColumns: `repeat(${PROCESS.length}, minmax(0, 1fr))`,
            }}
          >
            {PROCESS.map((step, index) => (
              <div key={step.step} className="relative text-center">
                {index < PROCESS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-7 left-[calc(50%+2rem)] right-[-50%] h-px bg-gray-200"
                    aria-hidden="true"
                  />
                )}
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <span className="text-white font-bold text-lg">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">
                  {step.step}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real commercial jobs */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="jobs-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Real Jobs
            </span>
            <h2 id="jobs-heading" className="text-3xl font-bold text-gray-900">
              Commercial Glass We Replaced
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Storefront after a break-in, Richmond Hill",
                text: "The front glass was smashed overnight. We secured the opening, measured, and installed new tempered glass in the existing storefront frame.",
                before: "/images/services/storefront-emergency-richmond-hill-before.webp",
                after: "/images/services/storefront-emergency-richmond-hill-after.webp",
              },
              {
                title: "Office window, Thornhill",
                text: "A large office pane cracked corner to corner. Made safe the same day, then new glass in the same frame.",
                before: "/images/services/office-window-glass-thornhill-before.webp",
                after: "/images/services/office-window-glass-thornhill-after.webp",
              },
            ].map((j) => (
              <div key={j.title} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                <div className="grid grid-cols-2">
                  {[
                    { src: j.before, label: "Before", color: "bg-red-600", alt: `${j.title}, broken glass before replacement` },
                    { src: j.after, label: "After", color: "bg-green-600", alt: `${j.title}, new glass after replacement` },
                  ].map((img) => (
                    <div key={img.label} className="relative aspect-[3/4] overflow-hidden">
                      <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                      <span className={`absolute top-3 left-3 ${img.color} text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow`}>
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
          <p className="text-gray-600 leading-relaxed mt-10 text-center max-w-3xl mx-auto">
            We work across the Greater Toronto Area, from emergency calls at night to planned glass work for property managers.
          </p>
        </div>
      </section>

      <ServiceTestimonials service="commercial-glass-repair" />

      {/* FAQ */}
      <section
        className="py-16 px-4 md:px-8 bg-gray-50"
        aria-labelledby="faq-heading"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Common Questions
            </span>
            <h2
              id="faq-heading"
              className="text-3xl font-bold text-gray-900"
            >
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <details
                key={index}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden group"
              >
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-primary transition-colors list-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight
                    className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform shrink-0 ml-4"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section
          className="py-16 px-4 md:px-8 bg-white"
          aria-labelledby="related-heading"
        >
          <div className="max-w-7xl mx-auto">
            <h2
              id="related-heading"
              className="text-2xl font-bold text-gray-900 mb-8 text-center"
            >
              Other Services You May Need
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((s) => (
                <ServiceCard
                  key={s.slug}
                  title={s.title}
                  description={s.description}
                  href={s.href}
                  icon={s.icon}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cities We Serve */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Commercial Glass Repair Across the GTA
          </h2>
          <p className="text-gray-500 mb-6 max-w-2xl">
            We provide commercial glass repair and replacement across {COMMERCIAL_GLASS_CITY_PAGES.length} cities in the Greater Toronto Area:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {COMMERCIAL_GLASS_CITY_PAGES.map((city) => (
              <Link
                key={city.slug}
                href={`/commercial-glass-repair-${city.slug}`}
                className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:text-primary hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                {city.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedArticles slugs={["commercial-glass-repair-vaughan-guide", "storefront-glass-emergency-board-up", "safety-glass-ontario-building-code"]} />

      <CTABanner
        title="Ready for Commercial Glass Repair?"
        subtitle="Call now: 24/7 emergency response across the GTA."
      />
    </>
  );
}
