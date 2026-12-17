import type { Metadata } from "next";
import { SITE } from "@/data/site";

export interface PageSeoInput {
  title: string;
  description: string;
  canonicalPath: string;
  imagePath?: string;
  ogLocale?: string;
  languages?: Record<string, string>;
}

/**
 * Generates consistent canonical, hreflang, Open Graph, and Twitter metadata per route.
 */
export function buildPageSeo({
  title,
  description,
  canonicalPath,
  imagePath = "/media/products/multi-tier-white-acrylic-cosmetic-counter-display.webp",
  ogLocale = "en_US",
  languages,
}: PageSeoInput): Metadata {
  const canonicalUrl = `${SITE.domain}${canonicalPath === "/" ? "" : canonicalPath}`;
  const fullImageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${SITE.domain}${imagePath}`;

  return {
    title,
    description,
    alternates: languages
      ? { canonical: canonicalUrl, languages }
      : { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: SITE.brandName,
      locale: ogLocale,
      title: `${title} | ${SITE.brandName}`,
      description,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 900,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.brandName}`,
      description,
      images: [fullImageUrl],
    },
  };
}
