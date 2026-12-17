import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { TOP_MARKETS } from "@/data/markets";
import { APPLICATIONS } from "@/data/applications";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const coreRoutes = [
    "",
    "/products",
    "/display-signage",
    "/acrylic-display-stands",
    "/gifts",
    "/ip-anime",
    "/wedding-events",
    "/applications",
    "/oem-service",
    "/odm-service",
    "/about-us",
    "/quality-control",
    "/case-studies",
    "/resources",
    "/faq",
    "/contact-us",
    "/get-a-quote",
    "/markets",
    "/privacy-policy",
    "/terms-conditions",
  ];

  const appRoutes = APPLICATIONS.map((a) => `/${a.slug}`);
  const marketRoutes = TOP_MARKETS.map((m) => `/markets/${m.slug}`);

  return [
    ...coreRoutes.map((route) => ({
      url: `${SITE.domain}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.85,
    })),
    ...appRoutes.map((route) => ({
      url: `${SITE.domain}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...marketRoutes.map((route) => ({
      url: `${SITE.domain}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
