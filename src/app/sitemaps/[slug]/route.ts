import { NextResponse } from "next/server";
import { SITE } from "@/data/site";
import { TOP_MARKETS } from "@/data/markets";
import {
  LOCALE_HUBS,
  buildHreflangAlternates,
  type EqualProductLineSlug,
} from "@/data/locales";

export const dynamic = "force-static";
export const dynamicParams = false;

const SITEMAP_SLUGS = [
  "core",
  "international",
  "display-signage",
  "acrylic-display-stands",
  "gifts",
  "ip-anime",
  "wedding-events",
] as const;

const DETAIL_ROUTES_BY_LINE: Record<EqualProductLineSlug, string[]> = {
  "display-signage": ["/custom-acrylic-signs", "/acrylic-sign-holders"],
  "acrylic-display-stands": [],
  gifts: ["/acrylic-photo-blocks"],
  "ip-anime": ["/acrylic-badges", "/acrylic-keychains", "/tcg-card-display-cases"],
  "wedding-events": ["/acrylic-wedding-signs", "/acrylic-table-cards"],
};

export function generateStaticParams() {
  return SITEMAP_SLUGS.map((s) => ({ slug: `${s}.xml` }));
}

interface UrlEntry {
  loc: string;
  lastmod: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  alternates?: Record<string, string>;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderUrlset(entries: UrlEntry[]): string {
  const urls = entries
    .map((entry) => {
      const altXml = entry.alternates
        ? "\n" +
          Object.entries(entry.alternates)
            .map(
              ([hreflang, href]) =>
                `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`
            )
            .join("\n")
        : "";

      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${altXml}
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const name = slug.replace(/\.xml$/, "");
  const lastmod = new Date().toISOString();
  const rootAlternates = buildHreflangAlternates("", "/").languages;

  let entries: UrlEntry[] = [];

  if (name === "core") {
    const corePaths = [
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
      ...TOP_MARKETS.map((m) => `/markets/${m.slug}`),
    ];

    entries = [
      {
        loc: SITE.domain,
        lastmod,
        changefreq: "weekly",
        priority: "1.0",
        alternates: rootAlternates,
      },
      ...corePaths.map((p) => ({
        loc: `${SITE.domain}${p}`,
        lastmod,
        changefreq: p.startsWith("/markets/") ? ("monthly" as const) : ("weekly" as const),
        priority: "0.85",
      })),
    ];
  } else if (name === "international") {
    entries = LOCALE_HUBS.map((loc) => ({
      loc: `${SITE.domain}/${loc.slug}`,
      lastmod,
      changefreq: "weekly",
      priority: "0.9",
      alternates: rootAlternates,
    }));
  } else if (name in DETAIL_ROUTES_BY_LINE) {
    const line = name as EqualProductLineSlug;
    const lineAlternates = buildHreflangAlternates(`/${line}`, `/${line}`).languages;
    const detailPaths = DETAIL_ROUTES_BY_LINE[line];

    entries = [
      {
        loc: `${SITE.domain}/${line}`,
        lastmod,
        changefreq: "weekly",
        priority: "0.9",
        alternates: lineAlternates,
      },
      ...LOCALE_HUBS.map((loc) => ({
        loc: `${SITE.domain}/${loc.slug}/${line}`,
        lastmod,
        changefreq: "weekly" as const,
        priority: "0.85",
        alternates: lineAlternates,
      })),
      ...detailPaths.map((p) => ({
        loc: `${SITE.domain}${p}`,
        lastmod,
        changefreq: "monthly" as const,
        priority: "0.8",
      })),
    ];
  } else {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(renderUrlset(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
