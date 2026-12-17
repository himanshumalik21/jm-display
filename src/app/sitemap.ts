import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { TOP_MARKETS } from "@/data/markets";
import { APPLICATIONS } from "@/data/applications";
import { LOCALE_HUBS, buildHreflangAlternates, type EqualProductLineSlug } from "@/data/locales";

const PRODUCT_LINE_SLUGS: EqualProductLineSlug[] = [
  "display-signage",
  "acrylic-display-stands",
  "gifts",
  "ip-anime",
  "wedding-events",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const nonInternationalRoutes = [
    "/products",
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

  const rootAlternates = buildHreflangAlternates("", "/").languages;
  const productLineEntries: MetadataRoute.Sitemap = PRODUCT_LINE_SLUGS.map((slug) => ({
    url: `${SITE.domain}/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: buildHreflangAlternates(`/${slug}`, `/${slug}`).languages,
    },
  }));

  const localizedHubEntries: MetadataRoute.Sitemap = LOCALE_HUBS.map((loc) => ({
    url: `${SITE.domain}/${loc.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: rootAlternates,
    },
  }));

  const localizedProductEntries: MetadataRoute.Sitemap = LOCALE_HUBS.flatMap((loc) =>
    PRODUCT_LINE_SLUGS.map((slug) => ({
      url: `${SITE.domain}/${loc.slug}/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: {
        languages: buildHreflangAlternates(`/${slug}`, `/${loc.slug}/${slug}`).languages,
      },
    }))
  );

  return [
    {
      url: SITE.domain,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: rootAlternates,
      },
    },
    ...productLineEntries,
    ...localizedHubEntries,
    ...localizedProductEntries,
    ...nonInternationalRoutes.map((route) => ({
      url: `${SITE.domain}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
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
