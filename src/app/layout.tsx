import type { Metadata } from "next";
import { Inter } from "next/font/google";
import dynamic from "next/dynamic";
import { GtagInit } from "@/components/analytics/GtagInit";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { generateOrganizationSchema } from "@/lib/schema";
import { ClarityInit } from "@/components/analytics/ClarityInit";

const WhatsAppButton = dynamic(
  () => import("@/components/layout/WhatsAppButton").then((m) => m.WhatsAppButton),
  { ssr: false }
);

const SourceTracker = dynamic(
  () => import("@/components/layout/SourceTracker").then((m) => m.SourceTracker),
  { ssr: false }
);

const PhoneClickTracker = dynamic(
  () => import("@/components/analytics/PhoneClickTracker").then((m) => m.PhoneClickTracker),
  { ssr: false }
);

const WhatsAppClickTracker = dynamic(
  () => import("@/components/analytics/WhatsAppClickTracker").then((m) => m.WhatsAppClickTracker),
  { ssr: false }
);

const JourneyTracker = dynamic(
  () => import("@/components/analytics/JourneyTracker").then((m) => m.JourneyTracker),
  { ssr: false }
);

const MobileStickyBar = dynamic(
  () => import("@/components/layout/MobileStickyBar").then((m) => m.MobileStickyBar),
  { ssr: false }
);

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.luminasky.com"),
  title: {
    default:
      "Window & Glass Repair Toronto | LuminaSky Glass Services",
    template: "%s | LuminaSky",
  },
  description:
    "Window and glass repair in Toronto. We fix foggy glass, door glass, cranks and screens without replacing the whole window. Written quote on the spot.",
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "LuminaSky Glass Services",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LuminaSky Glass Services",
      },
    ],
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: "/apple-touch-icon.png",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA" className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1E3A8A" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="alternate" type="application/rss+xml" title="LuminaSky Blog" href="/feed.xml" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "LuminaSky Glass Services",
              url: "https://www.luminasky.com",
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SiteNavigationElement",
              name: [
                "Foggy Glass Repair",
                "Glass Replacement",
                "Window Cranks",
                "Front Door Glass",
                "Patio Door Repair",
                "Skylights",
                "Window Screens",
                "Emergency Glass Repair",
                "Areas We Serve",
                "Blog",
                "Contact",
              ],
              url: [
                "https://www.luminasky.com/foggy-windows",
                "https://www.luminasky.com/glass-replacement",
                "https://www.luminasky.com/cranks",
                "https://www.luminasky.com/front-door-glass",
                "https://www.luminasky.com/patio-door-repair",
                "https://www.luminasky.com/skylights",
                "https://www.luminasky.com/window-screens",
                "https://www.luminasky.com/emergency-glass-repair",
                "https://www.luminasky.com/areas-we-serve",
                "https://www.luminasky.com/blog",
                "https://www.luminasky.com/contact",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ClarityInit />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileStickyBar />
        <SourceTracker />
        <GtagInit />
        <PhoneClickTracker />
        <WhatsAppClickTracker />
        <JourneyTracker />
      </body>
    </html>
  );
}
