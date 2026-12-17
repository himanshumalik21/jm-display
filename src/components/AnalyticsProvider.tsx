"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SITE } from "@/data/site";
import {
  resolvePageTaxonomy,
  type ProductLine,
  type ContentTaxonomy,
} from "@/lib/analytics";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (...args: unknown[]) => void;
    __JM_LAST_TAXONOMY__?: ContentTaxonomy;
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const baseTaxonomy = resolvePageTaxonomy(window.location.pathname || "/");
  const payload = {
    ...baseTaxonomy,
    ...params,
  };
  window.__JM_LAST_TAXONOMY__ = {
    ...baseTaxonomy,
    ...(typeof params.product_line === "string"
      ? { product_line: params.product_line as ProductLine }
      : {}),
    ...(typeof params.product_id === "string" ? { product_id: params.product_id } : {}),
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
  window.dataLayer.push({ event: eventName, ...payload });
}

export function trackCtaClick(opts: {
  cta_type: "quote_request" | "contact_sales" | "demo" | "sample" | "buy";
  cta_label: string;
  cta_location: string;
  cta_channel?: "rfq_modal" | "email" | "phone" | "whatsapp" | "wechat";
  product_line?: ProductLine;
  product_id?: string;
}) {
  const { product_line, product_id, ...rest } = opts;
  trackEvent("product_cta_click", {
    ...rest,
    ...(product_line ? { product_line } : {}),
    ...(product_id ? { product_id } : {}),
  });
}

export function AnalyticsProvider() {
  const pathname = usePathname();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const currentPath = pathname || "/";
    const taxonomy = resolvePageTaxonomy(currentPath);
    window.__JM_LAST_TAXONOMY__ = taxonomy;

    if (typeof window.gtag === "function") {
      window.gtag("config", SITE.analytics.ga4Id, {
        page_path: currentPath,
        page_title: document.title,
        product_line: taxonomy.product_line,
        product_id: taxonomy.product_id,
        page_slug: taxonomy.page_slug,
        content_type: taxonomy.content_type,
        market_region: taxonomy.market_region,
        page_locale: taxonomy.page_locale,
        traffic_intent: taxonomy.traffic_intent,
      });
    }

    if (lastTrackedPathRef.current !== currentPath) {
      lastTrackedPathRef.current = currentPath;
      trackEvent("content_view", {
        page_path: currentPath,
        page_title: document.title,
      });
    }

    let activeSeconds = 0;
    let maxScrollPct = 0;
    let engagedFired = false;
    let deepReadFired = false;
    let lastInteractionAt = Date.now();

    const markInteraction = () => {
      lastInteractionAt = Date.now();
    };

    const computeScrollPct = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(doc.scrollHeight - window.innerHeight, 0);
      if (scrollable <= 0) return 100;
      return Math.min(100, Math.round((window.scrollY / scrollable) * 100));
    };

    const evaluateMilestones = (triggerHint?: "active_time_30s" | "scroll_50") => {
      if (!engagedFired && (activeSeconds >= 30 || maxScrollPct >= 50)) {
        engagedFired = true;
        trackEvent("content_engaged", {
          engagement_trigger: triggerHint || (activeSeconds >= 30 ? "active_time_30s" : "scroll_50"),
          active_seconds: activeSeconds,
          max_scroll_pct: maxScrollPct,
        });
      }

      if (!deepReadFired && maxScrollPct >= 75 && activeSeconds >= 15) {
        deepReadFired = true;
        trackEvent("deep_read", {
          active_seconds: activeSeconds,
          max_scroll_pct: maxScrollPct,
        });
      }
    };

    const onScroll = () => {
      markInteraction();
      const pct = computeScrollPct();
      if (pct > maxScrollPct) {
        maxScrollPct = pct;
      }
      evaluateMilestones(maxScrollPct >= 50 ? "scroll_50" : undefined);
    };

    const onAssetClick = (ev: MouseEvent) => {
      markInteraction();
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest("a, [data-track-download]") as
        | HTMLAnchorElement
        | HTMLElement
        | null;
      if (!anchor) return;

      const customName = anchor.getAttribute("data-track-download");
      const href = anchor instanceof HTMLAnchorElement ? anchor.getAttribute("href") || "" : "";
      const isAssetFile = /\.(pdf|stp|step|dxf|dwg|ai|eps|cdr|zip)(\?|#|$)/i.test(href);
      const isDownloadAttr = anchor.hasAttribute("download");

      if (customName || isAssetFile || isDownloadAttr) {
        const assetUrl = anchor instanceof HTMLAnchorElement ? anchor.href : window.location.href;
        const extMatch = href.match(/\.([a-z0-9]+)(?:\?|#|$)/i);
        trackEvent("spec_or_asset_download", {
          asset_name: customName || href.split("/").pop() || "spec_asset",
          asset_type: (extMatch?.[1] || "document").toLowerCase(),
          asset_url: assetUrl,
        });
      }
    };

    const timer = window.setInterval(() => {
      const visible = document.visibilityState === "visible";
      const recentlyActive = Date.now() - lastInteractionAt < 45_000;
      if (visible && recentlyActive) {
        activeSeconds += 1;
        evaluateMilestones(activeSeconds >= 30 ? "active_time_30s" : undefined);
      }
    }, 1000);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", markInteraction, { passive: true });
    window.addEventListener("keydown", markInteraction, { passive: true });
    document.addEventListener("click", onAssetClick);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", markInteraction);
      window.removeEventListener("keydown", markInteraction);
      document.removeEventListener("click", onAssetClick);
    };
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
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${SITE.analytics.ga4Id}', { send_page_view: false });
          `,
        }}
      />
    </>
  );
}
