import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, ChevronRight, MapPin } from "lucide-react";
import { CTABanner } from "@/components/shared/CTABanner";
import { PATIO_DOOR_CITY_PAGES } from "@/lib/patio-door-city-data";
import { PHONE_HREF } from "@/lib/constants";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
  generateHowToSchema,
} from "@/lib/schema";
import { ServiceTestimonials } from "@/components/shared/ServiceTestimonials";

const BREADCRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Patio Door Repair", url: "/patio-door-repair" },
];

const PROBLEMS = [
  { title: "Hard to slide, grinding or jerking", desc: "The rollers are worn or seized, or the track is full of grit." },
  { title: "The door comes off the track", desc: "The rollers are damaged, the track lip is bent, or the panel is out of adjustment." },
  { title: "It won’t lock or latch", desc: "The panel has dropped and no longer meets the lock keeper." },
  { title: "Drafts and water at the bottom", desc: "The panel is sitting low and not compressing the weatherstripping." },
  { title: "Foggy glass", desc: "The sealed unit in the panel has failed.", link: { href: "/foggy-windows", text: "Foggy glass repair" } },
  { title: "Cracked or broken glass", desc: "We make tempered patio door glass to size.", link: { href: "/glass-replacement", text: "Glass replacement" } },
  { title: "A torn or broken screen door", desc: "We fit new mesh, rollers and frames.", link: { href: "/window-screens", text: "Screen repair" } },
];


const FAQS = [
  {
    q: "Why is my sliding patio door so hard to open?",
    a: "Usually the rollers under the panel are worn or the track is full of grit, so the door drags instead of rolling. Cleaning the track helps for a while, but worn rollers need replacing to fix the problem properly.",
  },
  {
    q: "Can you replace the rollers on a sliding door?",
    a: "Yes. We remove the panel, fit new rollers, clean or cap the track, then re-hang and adjust the door so it slides, seals and locks correctly.",
  },
  {
    q: "Can you fix a damaged sliding door track?",
    a: "Yes. If the track is dirty we clean it, and if the running lip is dented or worn we cap it with a new track cover, without replacing the door or sill.",
  },
  {
    q: "Can you replace just the glass in a patio door?",
    a: "Yes. We replace the sealed glass unit in your existing panel with tempered safety glass made to size, which takes 5-15 business days depending on glass type and size.",
  },
  {
    q: "My patio door won’t lock. Is the lock broken?",
    a: "Often the lock is fine and the panel has dropped on worn rollers, so it no longer lines up with the lock keeper. New rollers and an adjustment usually fix it. If the lock is worn, we replace it.",
  },
  {
    q: "How much does patio door repair cost?",
    a: "It depends on what’s worn and which parts your door takes, so we give you the exact price in writing at the visit, before any work. Rollers and a track fix cost far less than a new glass panel, and either one costs a fraction of a new patio door. The $30 visit is credited to the job if you go ahead.",
  },
  {
    q: "How long does a patio door repair take?",
    a: "Roller and track work is usually done in one visit, in an hour or two, if we carry the rollers your door takes. Odd or discontinued rollers and new glass panels are ordered, then installed on a second visit. Tempered glass takes 5 to 15 business days to make.",
  },
  {
    q: "Is foggy patio door glass worth fixing?",
    a: "Yes. A patio door panel is one of the largest sealed units in a house, so losing the seal makes a real cold spot in winter. We replace the sealed unit in the existing panel, with tempered glass as the code requires. The frame and the door stay.",
  },
  {
    q: "What is the warranty on patio door work?",
    a: "A new sealed glass unit carries up to 5 years: years 1 and 2 cover the glass and the labour, years 3 to 5 cover the glass. Rollers, locks, handles and other repairs carry 1 year on parts and labour.",
  },
];

export const metadata: Metadata = {
  title: "Sliding Patio Door Repair Toronto: Rollers, Tracks & Glass",
  description:
    "Sliding patio door sticking or won’t lock? We replace rollers, fix tracks, adjust panels and replace glass. No new door needed.",
  alternates: { canonical: "/patio-door-repair" },
  openGraph: {
    title: "Sliding Patio Door Repair Toronto: Rollers, Tracks & Glass | LuminaSky",
    description:
      "Sliding patio door sticking or won’t lock? We replace rollers, fix tracks, adjust the panel and replace glass, with no new door needed. Photo quote.",
    url: "/patio-door-repair",
    images: [
      {
        url: "/api/og?title=Patio%20Door%20Repair%20Toronto&subtitle=Rollers%2C%20Tracks%2C%20Locks%20and%20Glass",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services - Patio Door Repair",
      },
    ],
  },
};

export default function PatioDoorRepairPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbSchema(BREADCRUMBS),
            generateServiceSchema(
              "Patio Door Repair",
              "/patio-door-repair",
              "Sliding patio door repair in Toronto and the GTA: rollers, tracks, locks, handles and glass replacement."
            ),
            generateFAQSchema(FAQS),
            generateHowToSchema({
              name: "How Patio Door Repair Works",
              description: "Our step-by-step process for repairing sliding patio doors across Toronto and the GTA.",
              steps: [
                { name: "Book a Visit", text: "Call or text 437-344-8490 to schedule a convenient time. Our $30 site visit fee is credited toward your repair." },
                { name: "Diagnose the Problem", text: "A technician inspects your patio door: rollers, track, handle, lock and glass are all checked." },
                { name: "Written Quote on the Spot", text: "You receive a fixed written quote before any work begins, so there are no surprises." },
                { name: "Repair or Replace Parts", text: "Rollers, tracks, handles and locks are repaired on the same visit when parts are in stock. Glass is measured, custom-made, then installed on a return visit." },
                { name: "Final Testing", text: "The door is tested for smooth operation, proper seal and secure locking before we leave." },
              ],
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

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Sliding Patio Door Repair in Toronto: Rollers, Tracks, Locks &amp; Glass
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              A patio door that drags, jumps the track or won&apos;t lock almost never needs replacing, because the glass and frame outlast the moving parts by decades. We replace worn rollers, clean or cap damaged tracks, and adjust the panel so it slides, seals and locks again. We also replace broken glass in your existing frame.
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
            <Link href="/warranty" className="inline-flex items-center gap-2 text-accent-light text-sm mt-4 hover:text-white transition-colors">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" /></svg>
              2-Year Parts & Labour Warranty on Glass
            </Link>
          </div>
        </div>
      </section>

      {/* Common Patio Door Problems We Fix */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="problems-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="problems-heading" className="text-3xl font-bold text-gray-900 mb-8">
            Common Patio Door Problems We Fix
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROBLEMS.map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-xl border border-gray-100 p-6">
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

      {/* Sliding Door Roller Replacement */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="rollers-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="rollers-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Sliding Door Roller Replacement
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Rollers are the small wheels under the door panel that carry its full weight. Once they flatten or seize, the door drags on the track and wears the track out too. We lift the panel out and replace the rollers with matching or compatible parts. Then we clean the track, or cap it if the running lip is damaged, re-hang the panel and adjust it so it closes and locks properly. Most roller repairs are finished in one visit.
          </p>
          <Link href="/blog/sliding-patio-door-wont-slide" className="text-primary font-semibold hover:underline">
            Want to try a quick fix first? Read our guide: Patio Door Won&apos;t Slide &rarr;
          </Link>
        </div>
      </section>

      {/* Damaged Track Repair */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="track-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="track-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Damaged Track Repair
          </h2>
          <p className="text-gray-600 leading-relaxed">
            A dented or worn track will chew through new rollers. Where the track is still sound we clean it thoroughly. Where the running lip is damaged, we cap it with a new track cover so the rollers have a smooth surface again, without replacing the door or the sill.
          </p>
        </div>
      </section>

      {/* Patio Door Glass Replacement */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="glass-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="glass-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Patio Door Glass Replacement
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Building code requires tempered safety glass in patio doors. We measure the panel, have a new tempered sealed unit made (5-15 business days, depending on glass type and size), and install it in your existing panel. You can upgrade to Low-E or argon-filled glass at the same time. Sealed glass units come with 2 years parts and labour against seal failure, then up to 5 years on the glass unit itself. Hardware repairs come with 1 year on parts and labour.
          </p>
        </div>
      </section>

      {/* Locks, Handles and Weatherstripping */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="hardware-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="hardware-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Locks, Handles and Weatherstripping
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Worn locks, loose handles and flattened weatherstripping let cold air in and make the door feel insecure. Often the lock itself is fine and only the panel needs adjusting. Where the hardware is worn, we replace it with compatible parts and renew the weatherstripping so the door closes tight again. We handle{" "}
            <Link href="/cranks" className="text-primary font-semibold hover:underline">window crank and operator repairs</Link>{" "}
            the same way.
          </p>
        </div>
      </section>

      {/* Repair or Replace */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="repair-replace-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="repair-replace-heading" className="text-3xl font-bold text-gray-900 mb-6">
            Repair or Replace Your Patio Door?
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Repair it if the frame is straight and solid. Replace it if the frame is rotted, badly bent or beyond adjustment. A new patio door is a big project, and a repair usually costs a fraction of it. We&apos;ll tell you which one you actually need.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/window-replacement" className="text-primary font-semibold hover:underline">
              Window replacement &rarr;
            </Link>
            <Link href="/window-repair-cost" className="text-primary font-semibold hover:underline">
              What affects the cost? &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── Common Problems We See ── */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="common-problems-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              What We Find
            </span>
            <h2
              id="common-problems-heading"
              className="text-3xl font-bold text-gray-900"
            >
              Common Problems We See
            </h2>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                The door is hard to slide
              </h3>
              <p className="text-gray-600 leading-relaxed">
                You have to pull with both hands, or it jumps and grinds along
                the way. Most of the time the rollers under the door are worn out
                or the track is damaged. New rollers usually make it slide like
                new, and the door itself stays.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                Fog between the panes
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Patio doors have big sealed glass units, and when the seal fails
                you get the same haze you see in foggy windows. We replace the
                glass unit and keep the door frame.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                Broken or cracked glass
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A big pane of glass is easy to hit with furniture, a ball or a
                barbecue. We replace the glass so the door is safe and sealed
                again.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                The handle or lock doesn&apos;t work
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The latch doesn&apos;t catch, the lock won&apos;t turn, or the
                handle is loose. That&apos;s a security problem on a door that
                opens to the backyard. Handles and locks are usually a quick fix.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                A torn or stuck screen door
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The screen comes off the track, sticks, or the mesh is ripped.
                We can replace the mesh or the whole screen door.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── What You Can Expect ── */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="expect-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Our Process
            </span>
            <h2
              id="expect-heading"
              className="text-3xl font-bold text-gray-900"
            >
              What You Can Expect
            </h2>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Book a visit.</h3>
                <p className="text-gray-600 leading-relaxed">
                  We come to your home, check how the door slides, look at the
                  glass and the hardware and take measurements. The visit is $30,
                  and that $30 comes off the job if you go ahead.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                2
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Get a written quote on the spot.
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  You get the price before we leave, so you know what you&apos;re
                  paying.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                3
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Small repairs, most of the time the same day.
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Rollers, handles and locks can usually be fixed on the first
                  visit, so you don&apos;t have to wait for a second trip.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                4
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Glass is ordered to size.
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  If the glass needs replacing, a 50% deposit lets us order a
                  unit made to your door&apos;s exact size. It usually arrives 5
                  to 15 days after measuring, and we book the install with you
                  once it&apos;s in. The balance is paid on installation day.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                5
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">
                  You&apos;re covered.
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Sealed glass units come with 2 years parts and labour against
                  seal failure, then up to 5 years on the glass unit itself. Hardware repairs come with
                  1 year on parts and labour.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 rounded-md shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Book a Visit
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
            >
              Get a Written Quote
            </Link>
          </div>
        </div>
      </section>

      <ServiceTestimonials service="patio-door-repair" />

      {/* FAQs */}
      <section className="py-16 px-4 md:px-8 bg-gray-50" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Common Questions
            </span>
            <h2 id="faq-heading" className="text-3xl font-bold text-gray-900">
              Patio Door Repair FAQs
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden group"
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

      {/* Real job */}
      <section className="py-16 px-4 md:px-8 bg-white" aria-labelledby="job-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-3">
              Real Job
            </span>
            <h2 id="job-heading" className="text-3xl font-bold text-gray-900">
              Foggy Patio Door Glass, Woodbridge
            </h2>
            <p className="text-gray-500 mt-3 leading-relaxed max-w-2xl mx-auto">
              The door slid fine and the frame was solid. Only the sealed unit in the panel had failed, so we replaced the glass and nothing else.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: "/images/services/patio-door-foggy-woodbridge-before.webp", label: "Before", color: "bg-red-600", alt: "Sliding patio door with foggy glass before the sealed unit was replaced" },
              { src: "/images/services/patio-door-foggy-woodbridge-after.webp", label: "After", color: "bg-green-600", alt: "The same sliding patio door with new clear glass" },
            ].map((img) => (
              <div key={img.label} className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 28rem" />
                <span className={`absolute top-3 left-3 ${img.color} text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow`}>
                  {img.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities We Serve */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Patio Door Repair Across the GTA
          </h2>
          <p className="text-gray-500 mb-6 max-w-2xl">
            We repair patio doors across {PATIO_DOOR_CITY_PAGES.length} cities in the Greater Toronto Area:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {PATIO_DOOR_CITY_PAGES.map((city) => (
              <Link
                key={city.slug}
                href={`/patio-door-repair-${city.slug}`}
                className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:text-primary hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                {city.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTABanner
        title="Get Your Patio Door Sliding Again"
        subtitle="Send a photo for a quote, or call for same-day service."
      />
    </>
  );
}
