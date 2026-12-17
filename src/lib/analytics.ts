export type ProductLine =
  | "display-signage"
  | "acrylic-display-stands"
  | "gifts"
  | "ip-anime"
  | "wedding-events"
  | "multi_product"
  | "corporate";

export type ContentType =
  | "product_hub"
  | "product_detail"
  | "spec_sheet"
  | "blog_guide"
  | "comparison"
  | "case_study"
  | "faq";

export type MarketRegion =
  | "US"
  | "CA"
  | "EU"
  | "UK"
  | "EFTA"
  | "JP"
  | "KR"
  | "VN"
  | "IN"
  | "AE"
  | "AU"
  | "OTHER";

export type TrafficIntent =
  | "organic_search"
  | "ai_search_referral"
  | "direct"
  | "referral"
  | "paid"
  | "social";

export interface ContentTaxonomy {
  product_line: ProductLine;
  product_id: string;
  page_slug: string;
  content_type: ContentType;
  market_region: MarketRegion;
  page_locale: string;
  traffic_intent: TrafficIntent;
  traffic_source_detail: string;
  landing_product_line: ProductLine;
}

export interface ConsentChoice {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  region_mode: "gdpr_opt_in" | "notice_opt_out";
  updated_at: string;
}

export const JM_CONSENT_STORAGE_KEY = "jm_consent_v2";
export const JM_SESSION_ATTRIBUTION_KEY = "jm_session_attribution_v1";
export const CONSENT_OPEN_EVENT = "jm:open-consent-preferences";

export const EQUAL_WEIGHT_PRODUCT_LINES: readonly ProductLine[] = [
  "display-signage",
  "acrylic-display-stands",
  "gifts",
  "ip-anime",
  "wedding-events",
] as const;

const LOCALE_PREFIX_MAP: Record<string, { locale: string; region: MarketRegion }> = {
  "en-us": { locale: "en-US", region: "US" },
  "en-ca": { locale: "en-CA", region: "CA" },
  "fr-ca": { locale: "fr-CA", region: "CA" },
  "en-gb": { locale: "en-GB", region: "UK" },
  de: { locale: "de-DE", region: "EU" },
  "de-de": { locale: "de-DE", region: "EU" },
  fr: { locale: "fr-FR", region: "EU" },
  "fr-fr": { locale: "fr-FR", region: "EU" },
  es: { locale: "es-ES", region: "EU" },
  "es-es": { locale: "es-ES", region: "EU" },
  it: { locale: "it-IT", region: "EU" },
  "it-it": { locale: "it-IT", region: "EU" },
  nl: { locale: "nl-NL", region: "EU" },
  "nl-nl": { locale: "nl-NL", region: "EU" },
  "de-ch": { locale: "de-CH", region: "EFTA" },
  "nb-no": { locale: "nb-NO", region: "EFTA" },
  ja: { locale: "ja-JP", region: "JP" },
  "ja-jp": { locale: "ja-JP", region: "JP" },
  ko: { locale: "ko-KR", region: "KR" },
  "ko-kr": { locale: "ko-KR", region: "KR" },
  "en-vn": { locale: "en-VN", region: "VN" },
  "vi-vn": { locale: "vi-VN", region: "VN" },
  "en-in": { locale: "en-IN", region: "IN" },
  "en-ae": { locale: "en-AE", region: "AE" },
  "ar-ae": { locale: "ar-AE", region: "AE" },
  "en-au": { locale: "en-AU", region: "AU" },
};

const MARKET_SLUG_MAP: Record<string, { region: MarketRegion; locale: string }> = {
  "united-states": { region: "US", locale: "en-US" },
  canada: { region: "CA", locale: "en-CA" },
  germany: { region: "EU", locale: "de-DE" },
  france: { region: "EU", locale: "fr-FR" },
  "united-kingdom": { region: "UK", locale: "en-GB" },
  japan: { region: "JP", locale: "ja-JP" },
  "south-korea": { region: "KR", locale: "ko-KR" },
  vietnam: { region: "VN", locale: "en-VN" },
  india: { region: "IN", locale: "en-IN" },
  "united-arab-emirates": { region: "AE", locale: "en-AE" },
  australia: { region: "AU", locale: "en-AU" },
};

interface RouteTaxonomyRule {
  product_line: ProductLine;
  product_id: string;
  content_type: ContentType;
}

const STATIC_ROUTE_RULES: Record<string, RouteTaxonomyRule> = {
  "/": { product_line: "multi_product", product_id: "home", content_type: "product_hub" },
  "/products": { product_line: "multi_product", product_id: "products", content_type: "product_hub" },
  "/display-signage": { product_line: "display-signage", product_id: "display-signage", content_type: "product_hub" },
  "/custom-acrylic-signs": { product_line: "display-signage", product_id: "custom-acrylic-signs", content_type: "product_detail" },
  "/acrylic-sign-holders": { product_line: "display-signage", product_id: "acrylic-sign-holders", content_type: "product_detail" },
  "/acrylic-display-stands": { product_line: "acrylic-display-stands", product_id: "acrylic-display-stands", content_type: "product_hub" },
  "/gifts": { product_line: "gifts", product_id: "gifts", content_type: "product_hub" },
  "/acrylic-photo-blocks": { product_line: "gifts", product_id: "acrylic-photo-blocks", content_type: "product_detail" },
  "/ip-anime": { product_line: "ip-anime", product_id: "ip-anime", content_type: "product_hub" },
  "/acrylic-badges": { product_line: "ip-anime", product_id: "acrylic-badges", content_type: "product_detail" },
  "/acrylic-keychains": { product_line: "ip-anime", product_id: "acrylic-keychains", content_type: "product_detail" },
  "/tcg-card-display-cases": { product_line: "ip-anime", product_id: "tcg-card-display-cases", content_type: "product_detail" },
  "/wedding-events": { product_line: "wedding-events", product_id: "wedding-events", content_type: "product_hub" },
  "/acrylic-wedding-signs": { product_line: "wedding-events", product_id: "acrylic-wedding-signs", content_type: "product_detail" },
  "/acrylic-table-cards": { product_line: "wedding-events", product_id: "acrylic-table-cards", content_type: "product_detail" },
  "/applications": { product_line: "multi_product", product_id: "applications", content_type: "product_hub" },
  "/oem-service": { product_line: "multi_product", product_id: "oem-service", content_type: "spec_sheet" },
  "/odm-service": { product_line: "multi_product", product_id: "odm-service", content_type: "spec_sheet" },
  "/quality-control": { product_line: "multi_product", product_id: "quality-control", content_type: "spec_sheet" },
  "/resources": { product_line: "multi_product", product_id: "resources", content_type: "blog_guide" },
  "/case-studies": { product_line: "multi_product", product_id: "case-studies", content_type: "case_study" },
  "/faq": { product_line: "multi_product", product_id: "faq", content_type: "faq" },
  "/get-a-quote": { product_line: "multi_product", product_id: "get-a-quote", content_type: "product_hub" },
  "/markets": { product_line: "multi_product", product_id: "markets", content_type: "comparison" },
  "/about-us": { product_line: "corporate", product_id: "about-us", content_type: "product_hub" },
  "/contact-us": { product_line: "corporate", product_id: "contact-us", content_type: "product_hub" },
  "/privacy-policy": { product_line: "corporate", product_id: "privacy-policy", content_type: "spec_sheet" },
  "/terms-conditions": { product_line: "corporate", product_id: "terms-conditions", content_type: "spec_sheet" },
};

const EU_TZ_CITIES = new Set([
  "Amsterdam", "Andorra", "Athens", "Berlin", "Bratislava", "Brussels", "Bucharest",
  "Budapest", "Busingen", "Copenhagen", "Dublin", "Helsinki", "Lisbon", "Ljubljana",
  "Luxembourg", "Madrid", "Malta", "Mariehamn", "Monaco", "Nicosia", "Paris",
  "Prague", "Riga", "Rome", "San_Marino", "Sofia", "Stockholm", "Tallinn",
  "Vatican", "Vienna", "Vilnius", "Warsaw", "Zagreb",
]);

const UK_TZ_CITIES = new Set(["London", "Belfast", "Guernsey", "Isle_of_Man", "Jersey"]);
const EFTA_TZ_CITIES = new Set(["Zurich", "Oslo", "Vaduz"]);

const REGION_TO_DEFAULT_LOCALE: Record<MarketRegion, string> = {
  US: "en-US",
  CA: "en-CA",
  EU: "de-DE",
  UK: "en-GB",
  EFTA: "de-CH",
  JP: "ja-JP",
  KR: "ko-KR",
  VN: "en-VN",
  IN: "en-IN",
  AE: "en-AE",
  AU: "en-AU",
  OTHER: "en-US",
};

const AI_REFERRER_HOSTS = [
  "chatgpt.com",
  "chat.openai.com",
  "perplexity.ai",
  "claude.ai",
  "gemini.google.com",
  "copilot.microsoft.com",
  "you.com",
  "phind.com",
];

const ORGANIC_ENGINE_PATTERNS: Array<{ pattern: RegExp; name: string }> = [
  { pattern: /(^|\.)google\./i, name: "google" },
  { pattern: /(^|\.)bing\.com$/i, name: "bing" },
  { pattern: /search\.yahoo\.co\.jp$/i, name: "yahoo_japan" },
  { pattern: /(^|\.)search\.yahoo\.com$/i, name: "yahoo" },
  { pattern: /(^|\.)(m\.)?search\.naver\.com$/i, name: "naver" },
  { pattern: /(^|\.)search\.daum\.net$/i, name: "daum" },
  { pattern: /(^|\.)duckduckgo\.com$/i, name: "duckduckgo" },
  { pattern: /(^|\.)ecosia\.org$/i, name: "ecosia" },
  { pattern: /(^|\.)qwant\.com$/i, name: "qwant" },
  { pattern: /(^|\.)baidu\.com$/i, name: "baidu" },
  { pattern: /(^|\.)yandex\./i, name: "yandex" },
];

const SOCIAL_HOSTS = [
  "linkedin.com",
  "lnkd.in",
  "facebook.com",
  "fb.com",
  "instagram.com",
  "twitter.com",
  "x.com",
  "t.co",
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "pinterest.com",
  "reddit.com",
];

export function stripLocalePrefix(pathname: string): {
  cleanPath: string;
  localeOverride?: { locale: string; region: MarketRegion };
} {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname || "/";
  const segments = normalized.split("/").filter(Boolean);
  if (segments.length > 0) {
    const first = segments[0].toLowerCase();
    if (LOCALE_PREFIX_MAP[first]) {
      const rest = "/" + segments.slice(1).join("/");
      return {
        cleanPath: rest === "/" ? "/" : rest,
        localeOverride: LOCALE_PREFIX_MAP[first],
      };
    }
  }
  return { cleanPath: normalized };
}

export function detectBrowserMarketRegion(): MarketRegion {
  if (typeof window === "undefined") return "OTHER";

  const params = new URLSearchParams(window.location.search);
  const override = (params.get("market_region") || params.get("consent_region") || "").toUpperCase();
  const validRegions: MarketRegion[] = [
    "US", "CA", "EU", "UK", "EFTA", "JP", "KR", "VN", "IN", "AE", "AU", "OTHER",
  ];
  if (validRegions.includes(override as MarketRegion)) {
    return override as MarketRegion;
  }

  let tz = "";
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {
    tz = "";
  }

  if (tz.startsWith("Europe/")) {
    const city = tz.slice("Europe/".length);
    if (UK_TZ_CITIES.has(city)) return "UK";
    if (EFTA_TZ_CITIES.has(city)) return "EFTA";
    if (EU_TZ_CITIES.has(city)) return "EU";
    return "EU";
  }
  if (tz === "Atlantic/Reykjavik") return "EFTA";
  if (tz === "Atlantic/Canary" || tz === "Atlantic/Madeira" || tz === "Atlantic/Azores") return "EU";
  if (tz === "Asia/Tokyo") return "JP";
  if (tz === "Asia/Seoul") return "KR";
  if (tz === "Asia/Ho_Chi_Minh" || tz === "Asia/Saigon") return "VN";
  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "IN";
  if (tz === "Asia/Dubai") return "AE";
  if (tz.startsWith("Australia/")) return "AU";
  if (
    /America\/(Toronto|Vancouver|Montreal|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Whitehorse)/i.test(
      tz
    )
  ) {
    return "CA";
  }
  if (
    /America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana|Boise|Juneau)|Pacific\/Honolulu/i.test(
      tz
    )
  ) {
    return "US";
  }

  const lang = (navigator.language || "").toLowerCase();
  if (lang.endsWith("-us")) return "US";
  if (lang.endsWith("-ca")) return "CA";
  if (lang.endsWith("-gb")) return "UK";
  if (lang === "ja" || lang.endsWith("-jp")) return "JP";
  if (lang === "ko" || lang.endsWith("-kr")) return "KR";
  if (lang.endsWith("-vn") || lang === "vi") return "VN";
  if (lang.endsWith("-in")) return "IN";
  if (lang.endsWith("-ae")) return "AE";
  if (lang.endsWith("-au")) return "AU";
  if (lang.endsWith("-ch") || lang.endsWith("-no") || lang.endsWith("-is")) return "EFTA";
  if (/-((de|fr|es|it|nl|be|at|pl|se|dk|fi|pt|ie|cz|gr|hu|ro|bg|hr|sk|si|ee|lv|lt|lu|mt|cy))$/i.test(lang)) {
    return "EU";
  }

  return "OTHER";
}

export function isGdprOptInRegion(region?: MarketRegion): boolean {
  const r = region || detectBrowserMarketRegion();
  return r === "EU" || r === "UK" || r === "EFTA";
}

function classifyCurrentTraffic(landingLine: ProductLine): {
  traffic_intent: TrafficIntent;
  traffic_source_detail: string;
  landing_product_line: ProductLine;
} {
  if (typeof window === "undefined") {
    return {
      traffic_intent: "direct",
      traffic_source_detail: "direct",
      landing_product_line: landingLine,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const utmSource = (params.get("utm_source") || "").toLowerCase();
  const utmMedium = (params.get("utm_medium") || "").toLowerCase();
  const hasPaidClickId =
    params.has("gclid") || params.has("wbraid") || params.has("gbraid") || params.has("msclkid");

  if (
    hasPaidClickId ||
    /^(cpc|ppc|paid|paid_search|display|sem|paid_social)$/.test(utmMedium)
  ) {
    return {
      traffic_intent: "paid",
      traffic_source_detail: utmSource || (params.has("msclkid") ? "bing_ads" : "google_ads"),
      landing_product_line: landingLine,
    };
  }

  let refHost = "";
  try {
    if (document.referrer) {
      refHost = new URL(document.referrer).hostname.toLowerCase();
    }
  } catch {
    refHost = "";
  }

  const isSameHost = refHost === window.location.hostname.toLowerCase();

  if (
    utmSource.includes("chatgpt") ||
    utmSource.includes("perplexity") ||
    utmSource.includes("claude") ||
    utmSource.includes("gemini") ||
    AI_REFERRER_HOSTS.some((h) => refHost === h || refHost.endsWith(`.${h}`))
  ) {
    return {
      traffic_intent: "ai_search_referral",
      traffic_source_detail: refHost || utmSource || "ai_search",
      landing_product_line: landingLine,
    };
  }

  if (utmMedium === "organic") {
    return {
      traffic_intent: "organic_search",
      traffic_source_detail: utmSource || refHost || "organic_search",
      landing_product_line: landingLine,
    };
  }

  if (refHost && !isSameHost) {
    const matchedEngine = ORGANIC_ENGINE_PATTERNS.find((e) => e.pattern.test(refHost));
    if (matchedEngine) {
      return {
        traffic_intent: "organic_search",
        traffic_source_detail: matchedEngine.name,
        landing_product_line: landingLine,
      };
    }
    if (SOCIAL_HOSTS.some((s) => refHost === s || refHost.endsWith(`.${s}`))) {
      return {
        traffic_intent: "social",
        traffic_source_detail: refHost,
        landing_product_line: landingLine,
      };
    }
    return {
      traffic_intent: "referral",
      traffic_source_detail: refHost,
      landing_product_line: landingLine,
    };
  }

  if (utmMedium === "social") {
    return {
      traffic_intent: "social",
      traffic_source_detail: utmSource || "social",
      landing_product_line: landingLine,
    };
  }

  if (utmSource) {
    return {
      traffic_intent: "referral",
      traffic_source_detail: utmSource,
      landing_product_line: landingLine,
    };
  }

  return {
    traffic_intent: "direct",
    traffic_source_detail: "direct",
    landing_product_line: landingLine,
  };
}

export function resolveSessionAttribution(landingLine: ProductLine) {
  if (typeof window === "undefined") {
    return {
      traffic_intent: "direct" as TrafficIntent,
      traffic_source_detail: "direct",
      landing_product_line: landingLine,
    };
  }

  const current = classifyCurrentTraffic(landingLine);
  try {
    const existingRaw = window.sessionStorage.getItem(JM_SESSION_ATTRIBUTION_KEY);
    if (!existingRaw || current.traffic_intent !== "direct") {
      window.sessionStorage.setItem(JM_SESSION_ATTRIBUTION_KEY, JSON.stringify(current));
      return current;
    }
    const parsed = JSON.parse(existingRaw) as {
      traffic_intent?: TrafficIntent;
      traffic_source_detail?: string;
      landing_product_line?: ProductLine;
    };
    if (parsed.traffic_intent && parsed.traffic_source_detail && parsed.landing_product_line) {
      return {
        traffic_intent: parsed.traffic_intent,
        traffic_source_detail: parsed.traffic_source_detail,
        landing_product_line: parsed.landing_product_line,
      };
    }
  } catch {
    // Ignore storage access failures in private browsing modes.
  }

  return current;
}

export function resolvePageTaxonomy(pathname: string): ContentTaxonomy {
  const { cleanPath, localeOverride } = stripLocalePrefix(pathname || "/");
  const slugSegment = cleanPath === "/" ? "home" : cleanPath.slice(1);

  let rule: RouteTaxonomyRule | undefined = STATIC_ROUTE_RULES[cleanPath];
  let marketRegion: MarketRegion = localeOverride?.region || detectBrowserMarketRegion();
  let pageLocale =
    localeOverride?.locale ||
    (typeof document !== "undefined" && document.documentElement.lang && document.documentElement.lang !== "en"
      ? document.documentElement.lang
      : REGION_TO_DEFAULT_LOCALE[marketRegion] || "en-US");

  if (!rule && cleanPath.startsWith("/markets/")) {
    const marketSlug = cleanPath.replace("/markets/", "");
    const marketInfo = MARKET_SLUG_MAP[marketSlug];
    if (marketInfo) {
      marketRegion = marketInfo.region;
      pageLocale = marketInfo.locale;
    }
    rule = {
      product_line: "multi_product",
      product_id: `market-${marketSlug}`,
      content_type: "comparison",
    };
  }

  if (!rule) {
    rule = {
      product_line: "corporate",
      product_id: slugSegment,
      content_type: "product_hub",
    };
  }

  const attribution = resolveSessionAttribution(rule.product_line);

  return {
    product_line: rule.product_line,
    product_id: rule.product_id,
    page_slug: slugSegment,
    content_type: rule.content_type,
    market_region: marketRegion,
    page_locale: pageLocale,
    traffic_intent: attribution.traffic_intent,
    traffic_source_detail: attribution.traffic_source_detail,
    landing_product_line: attribution.landing_product_line,
  };
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(JM_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentChoice;
    if (parsed.analytics_storage === "granted" || parsed.analytics_storage === "denied") {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export function applyConsentUpdate(analyticsGranted: boolean, adsGranted = false): ConsentChoice {
  const regionMode = isGdprOptInRegion() ? "gdpr_opt_in" : "notice_opt_out";
  const choice: ConsentChoice = {
    analytics_storage: analyticsGranted ? "granted" : "denied",
    ad_storage: adsGranted ? "granted" : "denied",
    ad_user_data: adsGranted ? "granted" : "denied",
    ad_personalization: adsGranted ? "granted" : "denied",
    region_mode: regionMode,
    updated_at: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(JM_CONSENT_STORAGE_KEY, JSON.stringify(choice));
    } catch {
      // Ignore storage errors
    }

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: choice.analytics_storage,
        ad_storage: choice.ad_storage,
        ad_user_data: choice.ad_user_data,
        ad_personalization: choice.ad_personalization,
      });
    }
    window.dataLayer.push({
      event: "consent_update",
      analytics_storage: choice.analytics_storage,
      ad_storage: choice.ad_storage,
      region_mode: choice.region_mode,
    });
  }

  return choice;
}

export function openConsentPreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
}
