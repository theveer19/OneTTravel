"use client";

import Script from "next/script";
import { site } from "@/data/site";

// Google Analytics 4 — shows who visits, from where, and how they arrived.
// Add your Measurement ID in data/site.js (site.gaId) to switch it on.
export default function Analytics() {
  if (!site.gaId) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${site.gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
