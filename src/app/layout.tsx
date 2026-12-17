import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { SITE } from "@/data/site";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { RfqProvider } from "@/components/RfqContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RfqModal } from "@/components/RfqModal";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "JM Display | Custom Acrylic & PVC Display Stand Manufacturer China",
    template: "%s | JM Display — Zhaoqing Jimei Screen Printing Co., Ltd.",
  },
  description: SITE.description,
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
    title: "JM Display | Custom Acrylic & PVC Display Stands — Quote in 24 Hours",
    description: SITE.description,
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
        <JsonLd data={orgSchema} />
        <AnalyticsProvider />
        <RfqProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <RfqModal />
        </RfqProvider>
      </body>
    </html>
  );
}
