import { SITE } from "@/data/site";

export const dynamic = "force-static";

const CHILD_SITEMAPS = [
  "core",
  "international",
  "display-signage",
  "acrylic-display-stands",
  "gifts",
  "ip-anime",
  "wedding-events",
] as const;

export function GET() {
  const lastmod = new Date().toISOString();
  const entries = CHILD_SITEMAPS.map(
    (name) => `  <sitemap>
    <loc>${SITE.domain}/sitemaps/${name}.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
