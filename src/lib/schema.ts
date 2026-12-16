import { SITE_URL, SERVICE_AREAS, COMPANY_NAME, EMAIL } from "./constants";

const PHONE_E164 = "+1-437-344-8490";
const BUSINESS_ID = `${SITE_URL}/#business`;

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: COMPANY_NAME,
    description:
      "Window and glass repair across the Greater Toronto Area. Sealed unit replacement, foggy glass repair, window cranks, skylights, and emergency glass services.",
    url: SITE_URL,
    telephone: PHONE_E164,
    email: EMAIL.toLowerCase(),
    image: `${SITE_URL}/og-image.jpg`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo.png`,
    },
    currenciesAccepted: "CAD",
    paymentAccepted: "Cash, Credit Card, E-Transfer",
    areaServed: SERVICE_AREAS.map((city) => ({
      "@type": "City",
      name: city,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Thornhill",
      addressRegion: "ON",
      postalCode: "L4J 7W9",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 43.8088,
      longitude: -79.4525,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [
      "https://www.facebook.com/LuminaSkyGlassServices",
      "https://www.instagram.com/luminasky_glass_services/",
      "https://www.tiktok.com/@luminaskyglassservices",
      "https://www.bbb.org/ca/on/vaughan/profile/window-repair/luminasky-glass-services-0107-1422165",
      "https://maps.google.com/?cid=11308652498566906926",
      "https://www.homestars.com/profile/luminasky-glass-services",
      "https://www.yelp.ca/biz/luminasky-glass-services-vaughan",
      "https://www.youtube.com/@luminaskyglass",
      "https://trustedpros.ca/company/luminasky-glass-services",
    ],
    founder: {
      "@type": "Person",
      name: "Dan",
    },
    foundingDate: "2024",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Glass Repair Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Foggy Window Repair",
            url: `${SITE_URL}/foggy-windows`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Front Door Glass Replacement",
            url: `${SITE_URL}/front-door-glass`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Glass Replacement",
            url: `${SITE_URL}/glass-replacement`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Window Crank Repair",
            url: `${SITE_URL}/cranks`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Skylight Repair",
            url: `${SITE_URL}/skylights`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Screen & Storm Doors",
            url: `${SITE_URL}/screen-storm-doors`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Window Screen Repair",
            url: `${SITE_URL}/window-screens`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full Window Replacement",
            url: `${SITE_URL}/window-replacement`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Emergency Glass Repair",
            url: `${SITE_URL}/emergency-glass-repair`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Patio Door Repair",
            url: `${SITE_URL}/patio-door-repair`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial Glass Repair",
            url: `${SITE_URL}/commercial-glass-repair`,
          },
        },
      ],
    },
  };
}

const PRICE_DISCLAIMER =
  "Prices based on average GTA jobs. Actual price may vary after on-site assessment, depending on size, accessibility, and specific project requirements. Call 437-344-8490 for exact quote.";

const ALL_WEEK_24_7 = {
  "@type": "OpeningHoursSpecification" as const,
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  opens: "00:00",
  closes: "23:59",
};

const CONTACT_CHANNELS = [
  { "@type": "ServiceChannel", servicePhone: PHONE_E164, name: "Phone" },
  {
    "@type": "ServiceChannel",
    serviceUrl: "https://wa.me/14373448490",
    name: "WhatsApp",
  },
];

export function generateServiceSchema(
  serviceName: string,
  serviceUrl: string,
  description: string,
  pricing?: {
    minPrice: number;
    maxPrice?: number; // leave out to publish only a starting price
    priceDescription: string;
  }
) {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    serviceType: serviceName,
    provider: { "@id": BUSINESS_ID },
    url: `${SITE_URL}${serviceUrl}`,
    description,
  };

  if (pricing) {
    base.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "CAD",
      lowPrice: pricing.minPrice,
      ...(pricing.maxPrice ? { highPrice: pricing.maxPrice } : {}),
      description: `${pricing.priceDescription} ${PRICE_DISCLAIMER}`,
    };
    base.hoursAvailable = ALL_WEEK_24_7;
    base.availableChannel = CONTACT_CHANNELS;
  }

  return base;
}

export function generateCityServiceSchema(opts: {
  name: string;
  serviceType: string;
  url: string;
  description: string;
  city: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    provider: { "@id": BUSINESS_ID },
    url: `${SITE_URL}${opts.url}`,
    description: opts.description,
    areaServed: { "@type": "City", name: opts.city },
    hoursAvailable: ALL_WEEK_24_7,
    availableChannel: CONTACT_CHANNELS,
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${SITE_URL}${article.url}`,
    image: article.image ?? `${SITE_URL}/og-image.jpg`,
    datePublished: article.publishedAt,
    ...(article.updatedAt && { dateModified: article.updatedAt }),
    author: {
      "@type": "Person",
      name: article.author,
      jobTitle: "Lead Glass Specialist",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "LuminaSky Glass Services",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${article.url}` },
  };
}

export function generateHowToSchema(opts: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function generateFAQSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
