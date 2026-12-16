import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Star, ChevronRight, Wrench, Shield } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { LocalCityContent } from "@/components/city/LocalCityContent";
import { CityAreaSection } from "@/components/city/CityAreaSection";
import { cityProcess, oneFor, pickFor } from "@/lib/city-variety";
import { REVIEWS } from "@/components/shared/ServiceTestimonials";
import { generateCityServiceSchema, generateBreadcrumbSchema, generateFAQSchema, generateHowToSchema } from "@/lib/schema";
import type { CityPageData } from "@/lib/city-pages-data";
import { NEARBY_CITIES } from "@/lib/nearby-cities";
import { CITY_PAGES } from "@/lib/city-pages-data";
import { CITY_LOCAL_WORK } from "@/lib/city-local-work";

export function CityPageLayout({ city }: { city: CityPageData }) {
  const nearby = (NEARBY_CITIES[city.slug] ?? []).filter((n) => CITY_PAGES.some((c) => c.slug === n.slug));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCityServiceSchema({
          name: `Window & Door Repair in ${city.city}`,
          serviceType: "Window and Door Repair",
          url: `/window-repair-${city.slug}`,
          description: `Professional window and door repair services in ${city.city}. Foggy glass, door glass, window cranks and more.`,
          city: city.city,
        })) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Areas We Serve", url: "/areas-we-serve" },
          { name: city.city, url: `/window-repair-${city.slug}` },
        ])) }}
      />
      {city.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(city.faqs)) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateHowToSchema({
          name: `How Window and Glass Repair Works in ${city.city}`,
          description: `Our step-by-step process for repairing windows and glass in ${city.city}.`,
          steps: [
            { name: "Send a Photo", text: "Text or WhatsApp a photo of the problem to 437-344-8490. We reply with a written quote range the same day." },
            { name: "Book a Site Visit", text: "Schedule a convenient time. Our $30 site visit fee is credited toward your repair." },
            { name: "On-Site Assessment", text: "A technician inspects the damage, takes exact measurements, and provides a written quote on the spot." },
            { name: "Repair or Replacement", text: "Hardware repairs are typically completed on the first visit. Glass is custom-made to your measurements, then installed on a return visit." },
          ],
        })) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-blue-200 text-sm mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link href="/areas-we-serve" className="hover:text-white transition-colors">Areas We Serve</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-medium">{city.city}</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-balance">{city.heroHeadline}</h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-3xl leading-relaxed mb-4">
            {city.heroSubtext}
          </p>

          <Link href="/warranty" className="inline-flex items-center gap-2 text-accent-light hover:text-white transition-colors text-sm mb-8">
            <Shield className="w-4 h-4" aria-hidden="true" />
            <span>Glass backed by <strong>2 years parts and labour</strong>, up to 5 years on the glass</span>
          </Link>

          <div className="flex flex-wrap gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-md shadow hover:bg-blue-50 transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Call {PHONE}
            </a>
            <WhatsAppLink
              className="inline-flex items-center gap-2 bg-green-500 text-white font-semibold px-6 py-3 rounded-md shadow hover:bg-green-600 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Text Us a Photo
            </WhatsAppLink>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="max-w-3xl">
          {city.intro.map((p, i) => (
            <p key={i} className="text-gray-600 text-lg leading-relaxed mb-4">{p}</p>
          ))}
          <p className="text-primary text-base font-medium mt-6">
            Looking for foggy glass repair specifically? See{" "}
            <Link href="/foggy-windows" className="underline hover:text-accent transition-colors">
              foggy window repair
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Our work in this city (from real job records) */}
      {CITY_LOCAL_WORK[city.slug] && (() => { const w = CITY_LOCAL_WORK[city.slug]; return (
      <section className="bg-white pb-12 md:pb-16" aria-labelledby="local-work-heading">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 id="local-work-heading" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              What We Fix Most in {city.city}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">{w.summary}</p>
            <h3 className="font-bold text-gray-900 mb-3">A few recent jobs in {city.city}</h3>
            <ul className="space-y-3 mb-8">
              {w.jobs.map((j) => (
                <li key={j} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                  <span className="mt-2 w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  <span>{j}</span>
                </li>
              ))}
            </ul>
          </div>
          {w.photos && w.photos.length > 0 && (
            <div className={`grid grid-cols-1 ${w.photos.length > 1 ? "md:grid-cols-2" : "max-w-2xl"} gap-6`}>
              {w.photos.map((ph) => (
                <figure key={ph.caption} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                  <div className="grid grid-cols-2">
                    {[{ src: ph.before, label: "Before", color: "bg-red-600" }, { src: ph.after, label: "After", color: "bg-green-600" }].map((img) => (
                      <div key={img.label} className="relative aspect-[3/4] overflow-hidden">
                        <Image src={img.src} alt={`${ph.caption}, ${img.label.toLowerCase()}`} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                        <span className={`absolute top-3 left-3 ${img.color} text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow`}>{img.label}</span>
                      </div>
                    ))}
                  </div>
                  <figcaption className="p-4 text-sm text-gray-600 font-medium">{ph.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {w.collage && w.collage.map((c) => (
            <figure key={c.src} className="max-w-md bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
              <Image src={c.src} alt={c.caption} width={c.w} height={c.h} className="w-full h-auto" sizes="(max-width: 768px) 100vw, 28rem" />
              <figcaption className="p-4 text-sm text-gray-600 font-medium">{c.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      ); })()}

      {/* Local City Content */}
      <LocalCityContent citySlug={city.slug} type="window-repair" />

      <CityAreaSection citySlug={city.slug} city={city.city} service="window-repair" />

      {/* Services */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Glass and Window Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {city.services.map((service) => (
              <Link
                key={service.name}
                href={service.href}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                    <Wrench className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cityProcess("window-repair", city.slug).map((p, idx) => ({ step: String(idx + 1), title: p.step, desc: p.desc })).map((item) => (
              <div key={item.step} className="relative bg-white rounded-xl border border-gray-200 p-6">
                <span className="absolute -top-3 left-4 bg-primary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {item.step}
                </span>
                <h3 className="font-semibold text-gray-900 mb-2 mt-1">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      {city.featuredProject && (
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Recent Repair Work
        </h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {city.featuredProject.mediaType === "video" &&
            city.featuredProject.beforeVideo &&
            city.featuredProject.afterVideo ? (
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                <video
                  src={city.featuredProject.beforeVideo.src}
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover"
                  aria-label={city.featuredProject.beforeVideo.alt}
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow z-10">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                <video
                  src={city.featuredProject.afterVideo.src}
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover"
                  aria-label={city.featuredProject.afterVideo.alt}
                />
                <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow z-10">
                  After
                </span>
              </div>
            </div>
          ) : city.featuredProject.beforeImage && city.featuredProject.afterImage ? (
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                <Image
                  src={city.featuredProject.beforeImage.src}
                  alt={city.featuredProject.beforeImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow z-10">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                <Image
                  src={city.featuredProject.afterImage.src}
                  alt={city.featuredProject.afterImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow z-10">
                  After
                </span>
              </div>
            </div>
          ) : city.featuredProject.image ? (
            <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
              <Image
                src={city.featuredProject.image.src}
                alt={city.featuredProject.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ) : null}
          <div className="p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-2">{city.featuredProject.title}</h3>
            <p className="text-gray-500 leading-relaxed">{city.featuredProject.description}</p>
          </div>
        </div>
      </section>
      )}

      {/* Review */}
      {(() => { const rv = pickFor(REVIEWS, `wr:review:${city.slug}`, 1)[0]; return rv && (
      <section className="bg-blue-50 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="text-gray-700 text-lg md:text-xl leading-relaxed italic mb-4">
            &ldquo;{rv.text}&rdquo;
          </blockquote>
          <p className="font-semibold text-gray-900">{rv.name}</p>
          <p className="text-gray-500 text-sm">Google Review</p>
        </div>
      </section>
      ); })()}

      {/* Neighborhoods */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Areas We Cover in {city.city}
        </h2>
        <p className="text-gray-500 mb-6 max-w-2xl">
          {oneFor(["We cover every neighbourhood below and the streets around them.", "These are the neighbourhoods we visit most, plus everything in between.", "Our crews work across all of these areas and the surrounding streets.", "If your street is near one of these, we cover it."], `serve:${city.slug}`)}
        </p>
        <div className="flex flex-wrap gap-2">
          {city.neighborhoods.map((n) => (
            <span
              key={n}
              className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full"
            >
              <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              {n}
            </span>
          ))}
        </div>
      </section>


      {/* FAQ */}
      {city.faqs.length > 0 && (
        <section className="bg-gray-50 py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {city.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden group"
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
      )}

      {/* Cost guide link */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900">{oneFor(["Want to know what affects repair pricing?", "Curious what a repair usually costs?", "See typical prices before you book"], `pq:${city.slug}`)}</p>
            <p className="text-gray-500 text-sm mt-1">{oneFor(["Glass type, size and how easy the window is to reach all change the price. The guide explains each one.", "Our cost guide lists common sizes and glass types with typical price ranges.", "Real price ranges for the jobs we do most, and what pushes a price up or down."], `pg:${city.slug}`)}</p>
          </div>
          <Link href="/window-repair-cost" className="shrink-0 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:underline">
            Window repair cost guide <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Nearby areas */}
      {nearby.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3">
            We Also Serve Nearby
          </h2>
          <div className="flex flex-wrap gap-2">
            {nearby.map((n) => (
              <Link
                key={n.slug}
                href={`/window-repair-${n.slug}`}
                className="inline-flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-700 hover:border-primary hover:text-primary transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {n.city}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary text-white py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Get a Quote in {city.city}
          </h2>
          <p className="text-blue-100 text-lg mb-4 leading-relaxed">{city.closingCTA}</p>
          <p className="text-blue-300 text-xs mb-8">Glass: 2 years parts and labour, then up to 5 years on the glass. 1-year warranty on hardware repairs (parts and labour).</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-md shadow-lg hover:bg-blue-50 transition-colors text-lg"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Call {PHONE}
            </a>
            <WhatsAppLink
              className="inline-flex items-center gap-2 bg-green-500 text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:bg-green-600 transition-colors text-lg cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Text Us a Photo
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
