"use client";

import Script from "next/script";

const GA_ID = "G-HXCR5SS2S5";
const AW_ID = "AW-17856467818";
// Dec 2026: Google's website call tracking (forwarding number swap, e.g. 365-334-9494) is off.
// Every visitor sees only the main number 437-344-8490.

export function GtagInit() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="lazyOnload"
      />
      <Script id="gtag-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');gtag('config','${AW_ID}');`}
      </Script>
    </>
  );
}
