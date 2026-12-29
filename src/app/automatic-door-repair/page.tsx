import type { Metadata } from "next";
import { MobileHeroQuote } from "@/components/services/MobileHeroQuote";
import { DesktopQuoteBar } from "@/components/services/DesktopQuoteBar";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Phone, ChevronRight, Wrench, MessageCircle, MoveHorizontal, DoorOpen, Accessibility, Radar, Cog } from "lucide-react";
import { CTABanner } from "@/components/shared/CTABanner";
import { ServiceTestimonials } from "@/components/shared/ServiceTestimonials";
import { PHONE_HREF } from "@/lib/constants";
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
  { name: "Automatic Door Repair", url: "/automatic-door-repair" },
];

const TRUST_POINTS = [
  "Licensed & insured in Ontario",
  "Written price before work",
  "1-year warranty on door repairs",
  "24/7 service",
];

const SERVICES_GRID = [
  { icon: MoveHorizontal, title: "Automatic sliding doors", desc: "Doors that stop halfway, reverse, drag on the track or stay open. Rollers, belts, guides and the glass panels." },
  { icon: DoorOpen, title: "Automatic swing doors", desc: "Doors that open slowly, close too hard or don't move. The operator, the arm, the hinges and the closing speed." },
  { icon: Accessibility, title: "Push button openers", desc: "Accessibility buttons that do nothing when pressed, or only work some of the time. Buttons, wiring, transmitters and receivers." },
  { icon: Radar, title: "Sensors", desc: "Doors that don't see people, open for no reason or won't close. We clean, aim, adjust or replace the sensor." },
  { icon: Cog, title: "Motors and controls", desc: "Noisy motors, worn belts and control boxes that keep resetting. We test the parts and replace the one that failed." },
  { icon: Wrench, title: "Door, frame and lock", desc: "Sometimes the opener is fine and the door is the problem. We also fix the hinges, pivots, frame, lock and glass." },
];

const CHECKS = [
  { title: "The power switch", desc: "Many doors have a small switch on the frame. Make sure it's on and set to automatic, and check the breaker." },
  { title: "The doorway", desc: "Move mats, signs, carts and displays that could be sitting in front of the sensor." },
  { title: "The sensor", desc: "Wipe the lens with a soft, dry cloth. Dust is enough to confuse it." },
  { title: "The panels", desc: "If a sliding panel was pushed outward, the door shuts itself off until the panel is back in place." },
];

const WHAT_WE_FIX = [
  "Door stuck open",
  "Door won't open for people",
  "Door stops halfway",
  "Door opens and closes on its own",
  "Door closes too fast or too hard",
  "Door opens slowly",
  "Push button does nothing",
  "Push button works only sometimes",
  "Sensor not picking people up",
  "Grinding or squealing when it moves",
  "Sliding door off its track",
  "Door won't lock at closing time",
  "Door stopped after a power outage",
  "Broken glass in an automatic door",
];

const PROCESS_STEPS = [
  { step: "1", title: "Tell us what the door is doing", desc: "Call or send a short video. A photo of the label on the opener helps too, because it shows the make and model." },
  { step: "2", title: "We come and test it", desc: "We find out which part failed before we talk about replacing anything." },
  { step: "3", title: "You get a written price", desc: "You see the price in writing and approve it before any work starts." },
  { step: "4", title: "We fix it", desc: "If the repair needs a part we don't have with us, we order it and book the second visit with you." },
  { step: "5", title: "We test it with you", desc: "Before we leave, we run the door, the sensors and the push buttons together. The repair has a 1-year warranty on parts and labour." },
];

const FAQS = [
  { q: "Can my automatic door be repaired, or do I need a new one?", a: "Start with a repair. A door that stops working often has one failed part, such as a sensor, a belt, a roller or a push button. We suggest a new opener when parts are no longer made for it, or when the repair would cost close to a replacement. We'll tell you which one makes sense and why, before you decide." },
  { q: "How much does automatic door repair cost?", a: "It depends on the part that failed and the make of the opener. You get a written price before any work starts." },
  { q: "Why does my automatic door keep opening by itself?", a: "The sensor is usually seeing something. It can be a sign, a plant, a reflection or dust on the lens, or the sensor may have moved. A stuck push button can do it too. If clearing the doorway and wiping the lens doesn't help, the sensor needs to be adjusted or replaced." },
  { q: "The accessibility push button stopped working. Can you fix only that?", a: "Yes. The fault can be in the button, the wiring, the battery in a wireless button, or the receiver at the opener. We test each one and replace what failed." },
  { q: "Is it safe to keep using a door that closes too fast?", a: "No. Stop using it, turn the opener off and send people through another entrance if you have one. A door that hits people or doesn't stop for them should stay off until it's repaired. Keep a way out of the building open at all times." },
  { q: "Can you come before we open or after we close?", a: "Yes. We're available 24/7. Tell us your hours when you book, and we'll plan the visit around them." },
  { q: "Which makes do you repair?", a: "Send us a photo of the label on the opener. We'll check the make, the model and whether parts are available before we book the visit." },
  { q: "Do you also fix the glass and the lock?", a: "Yes. We're a glass and door company, so we can repair the opener, the glass, the lock and the frame." },
];

export const metadata: Metadata = {
  title: "Automatic Door Repair Toronto & GTA",
  description:
    "Automatic door stuck? We repair sliding doors, swing doors and push button openers for shops, clinics and buildings across the GTA. Written price before any work starts.",
  alternates: { canonical: "/automatic-door-repair" },
  openGraph: {
    title: "Automatic Door Repair Toronto & GTA | LuminaSky",
    description:
      "Automatic door stuck? We repair sliding doors, swing doors and push button openers for shops, clinics and buildings across the GTA.",
    url: "/automatic-door-repair",
    images: [
      {
        url: "/api/og?title=Automatic%20Door%20Repair&subtitle=Sliding%2C%20Swing%20%26%20Push%20Button%20Doors",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Automatic Door Repair Toronto",
      },
    ],
  },
};

export default function AutomaticDoorRepairPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(BREADCRUMBS),
            generateServiceSchema(
              "Automatic Door Repair",
              "/automatic-door-repair",
              "LuminaSky Glass Services repairs automatic sliding doors, swing doors and push button openers for shops, clinics and buildings across Toronto and the GTA."
            ),
            generateFAQSchema(FAQS),
            generateHowToSchema({
              name: "How Automatic Door Repair Works",
              description: "How an automatic door repair visit works with LuminaSky in Toronto and the GTA.",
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
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-200 mb-3">
                Automatic Door Repair in Toronto and the GTA
              </p>
              <h1 className="text-[1.75rem] md:text-5xl font-bold text-white mb-3 md:mb-6 leading-[1.2] md:leading-tight">
                Automatic door stuck? Let&apos;s fix it before you replace it.
              </h1>
              <MobileHeroQuote service="Automatic Door Repair" warranty="1 year parts and labour on door repairs" />
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                We repair sliding doors, swing doors and push button openers for shops, clinics and buildings across the GTA. You get a written price before any work starts.
              </p>
              <DesktopQuoteBar inline service="Automatic Door Repair" title="Tell us what the door is doing" />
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
                href="https://wa.me/14373448490?text=Hi%2C%20I%20need%20help%20with%20an%20automatic%20door"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl transition-all w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-95"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp: Send a Video of the Door
              </a>
              <Link href="/warranty" className="inline-flex items-center gap-2 text-accent-light text-sm mt-4 hover:text-white transition-colors">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                1-Year Parts &amp; Labour Warranty on Door Repairs
              </Link>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/services/automatic-sliding-door-illustration.webp"
                alt="Diagram of an automatic sliding door showing the motor, belt, sensor, glass and push button"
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

      {/* Quick checks */}
      <section className="py-14 px-4 md:px-8 bg-gray-50" aria-labelledby="checks-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="checks-heading" className="text-3xl font-bold text-gray-900 text-center">Check These 4 Things First</h2>
          <p className="text-gray-500 mt-3 mb-8 text-center">It might save you the visit.</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHECKS.map((c, i) => (
              <li key={c.title} className="bg-white rounded-xl border border-gray-100 p-6">
                <span className="w-8 h-8 mb-3 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold" aria-hidden="true">{i + 1}</span>
                <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-gray-700">
            Door hitting people or closing too fast? Turn it off and keep another way out open.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="door-services-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Automatic Doors
            </span>
            <h2 id="door-services-heading" className="text-3xl font-bold text-gray-900">
              What We Repair
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
              The opener, the door and everything between them.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_GRID.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-gray-100 hover:border-accent/30 hover:shadow-sm transition-all">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-gray-600">
            Regular door that sticks or won&apos;t lock? See{" "}
            <Link href="/door-repair" className="text-primary font-semibold hover:underline">door repair</Link>. Broken storefront glass? See{" "}
            <Link href="/commercial-glass-repair" className="text-primary font-semibold hover:underline">commercial glass repair</Link>.
          </p>
        </div>
      </section>

      {/* What we fix */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="what-we-fix-heading">
        <div className="max-w-5xl mx-auto">
          <h2 id="what-we-fix-heading" className="text-3xl font-bold text-gray-900 mb-3">
            What Is Your Door Doing?
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            If it&apos;s on this list, have it checked before you pay for a new door.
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
            Repair the Door or Replace It?
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            An automatic door is a set of parts: a motor, a sensor, a belt or an arm, a control box and the door itself. When it stops, one of those has usually failed. Replacing that part costs less than replacing the whole system.
          </p>
          <p className="text-gray-600 leading-relaxed">
            A new opener makes sense when parts are no longer made for yours, or when it keeps breaking down. If that&apos;s where you are, we&apos;ll show you why, and you decide.
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="who-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="who-heading" className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Who We Fix Doors For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Shops and restaurants</h3>
              <p className="text-gray-600 leading-relaxed">A stuck entrance costs you customers. We can come before you open or after you close.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Clinics and offices</h3>
              <p className="text-gray-600 leading-relaxed">Patients with a walker, a wheelchair or a stroller depend on that button. We test it from both sides before we leave.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Condo and apartment buildings</h3>
              <p className="text-gray-600 leading-relaxed">
                Lobby doors, side entrances and accessibility openers. Property managers get a written price to send for approval.{" "}
                <Link href="/property-managers" className="text-primary font-semibold hover:underline">More for property managers</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="py-14 px-4 md:px-8 bg-primary" aria-labelledby="emergency-heading">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="emergency-heading" className="text-3xl font-bold text-white mb-4">
            Door Stuck Open at Closing Time?
          </h2>
          <p className="text-blue-100 leading-relaxed mb-6">
            If the entrance won&apos;t close or lock for the night, call us. We&apos;re available 24/7. We come out, secure it, and then repair it. There&apos;s no special emergency price.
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
            How the Visit Works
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

      <ServiceTestimonials service="automatic-door-repair" />

      {/* Service area */}
      <section className="py-12 px-4 md:px-8 bg-white" aria-labelledby="area-heading">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="area-heading" className="text-2xl font-bold text-gray-900 mb-3">
            Automatic Door Repair Across the GTA
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We&apos;re based in Thornhill and repair automatic doors in shops, clinics and buildings across Toronto and the Greater Toronto Area.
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
              Automatic Door FAQs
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
        title="Get Your Automatic Door Moving Again"
        subtitle="Send a short video of the door, or call us any time. We're available 24/7."
        hideVisitFee
      />
    </>
  );
}
