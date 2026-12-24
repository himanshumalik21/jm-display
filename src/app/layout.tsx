import Script from "next/script";
import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { SITE } from "@/data/site";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { ConsentBanner } from "@/components/ConsentBanner";
import { RfqProvider } from "@/components/RfqContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RfqModal } from "@/components/RfqModal";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "JM Display | Custom Acrylic & PVC Display Manufacturer",
    template: "%s | JM Display",
  },
  description:
    "Direct factory manufacturer of custom cast acrylic risers, PVC POP floor racks & signage. MOQ 20 pcs, ±0.1mm CNC/laser & 24h written quotes.",
  keywords: [
    "custom acrylic display stand manufacturer",
    "PVC display stand supplier China",
    "POP retail display rack factory",
    "acrylic cosmetic display risers",
    "pegboard display stand OEM ODM",
    "Zhaoqing Jimei Screen Printing Co., Ltd.",
    "JM Display",
  ],
  alternates: {
    canonical: SITE.domain,
  },
  openGraph: {
    type: "website",
    url: SITE.domain,
    siteName: SITE.brandName,
    title: "JM Display | Custom Acrylic & PVC Display Manufacturer",
    description:
      "Direct factory manufacturer of custom cast acrylic risers, PVC POP floor racks & signage. MOQ 20 pcs, ±0.1mm CNC/laser & 24h written quotes.",
    images: [
      {
        url: "/media/products/multi-tier-white-acrylic-cosmetic-counter-display.webp",
        width: 1200,
        height: 900,
        alt: "JM Display custom acrylic and PVC display stands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JM Display | Custom Acrylic & PVC Display Stands",
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Manufacturer",
    name: SITE.companyEn,
    alternateName: [SITE.brandName, SITE.companyCn],
    url: SITE.domain,
    sameAs: [SITE.social.instagramHref, SITE.social.facebookHref],
    email: SITE.email,
    telephone: SITE.phone,
    foundingDate: "1992",
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shuibian Village Industrial Park, Jindu Town, Gaoyao District",
      addressLocality: "Zhaoqing",
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phone,
      email: SITE.email,
      contactType: "sales",
      availableLanguage: ["English", "Chinese"],
      hoursAvailable: "Quote provided within 24 hours",
    },
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Script
          id="consent-mode-v2-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = window.gtag || gtag;
                var stored = null;
                try {
                  stored = JSON.parse(window.localStorage.getItem('jm_consent_v2') || 'null');
                } catch (e) {}
                var params = new URLSearchParams(window.location.search);
                var overrideRegion = (params.get('consent_region') || params.get('market_region') || '').toUpperCase();
                var tz = '';
                try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
                var isGdprTz = /^(Europe\\/|Atlantic\\/(Reykjavik|Canary|Madeira|Azores)$)/.test(tz);
                var isGdprOverride = overrideRegion === 'EU' || overrideRegion === 'UK' || overrideRegion === 'EFTA';
                var isGdpr = overrideRegion ? isGdprOverride : isGdprTz;
                var analyticsDefault = stored && (stored.analytics_storage === 'granted' || stored.analytics_storage === 'denied')
                  ? stored.analytics_storage
                  : (isGdpr ? 'denied' : 'granted');
                var adsDefault = stored && stored.ad_storage === 'granted' ? 'granted' : 'denied';
                gtag('set', 'url_passthrough', true);
                gtag('set', 'ads_data_redaction', true);
                gtag('consent', 'default', {
                  analytics_storage: analyticsDefault,
                  ad_storage: adsDefault,
                  ad_user_data: adsDefault,
                  ad_personalization: adsDefault,
                  functionality_storage: 'granted',
                  security_storage: 'granted',
                  wait_for_update: 500
                });
              })();
            `,
          }}
        />
        <JsonLd data={orgSchema} />
        <AnalyticsProvider />
        <RfqProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <RfqModal />
          <ConsentBanner />
        </RfqProvider>
      </body>
    </html>
  );
}
