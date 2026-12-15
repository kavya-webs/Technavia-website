"use client";

import React, { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { GA4_MEASUREMENT_ID, trackPageView } from "@/lib/analytics";

function GaRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchKey = searchParams?.toString() || "";

  useEffect(() => {
    const pagePath = searchKey ? `${pathname}?${searchKey}` : pathname;
    trackPageView(pagePath);
  }, [pathname, searchKey]);

  return null;
}

/**
 * Loads Google Analytics 4 (`G-2GHV7B08NV`) via gtag.js after hydration and tracks Next.js App Router transitions.
 */
export function GoogleAnalytics() {
  return (
    <>
      <Script
        id="ga4-gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="ga4-gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA4_MEASUREMENT_ID}', { send_page_view: false });
          `.trim(),
        }}
      />
      <Suspense fallback={null}>
        <GaRouteTracker />
      </Suspense>
    </>
  );
}
