"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SITE } from "@/data/site";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  window.dataLayer.push({ event: eventName, ...params });
}

export function AnalyticsProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof window.gtag === "function") {
      window.gtag("config", SITE.analytics.ga4Id, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  return (
    <>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${SITE.analytics.gtmId}`}
      />
      <Script
        id="gtag-ga4"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${SITE.analytics.ga4Id}`}
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${SITE.analytics.ga4Id}', { send_page_view: true });
          `,
        }}
      />
    </>
  );
}
