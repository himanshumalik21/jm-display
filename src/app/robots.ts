import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Yeti",
          "Applebot",
          "Slurp",
          "DuckDuckBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "DuckAssistBot",
          "GPTBot",
          "ClaudeBot",
          "*",
        ],
        allow: "/",
        disallow: [
          "/admin/",
          "/cart/",
          "/checkout/",
          "/api/",
          "/_next/data/",
          "/*?s=",
          "/*?q=",
          "/*?search=",
        ],
      },
    ],
    sitemap: [
      `${SITE.domain}/sitemap_index.xml`,
      `${SITE.domain}/sitemap.xml`,
    ],
    host: SITE.domain,
  };
}
