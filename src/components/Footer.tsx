"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Globe2, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { TOP_MARKETS } from "@/data/markets";
import { LOCALE_HUBS } from "@/data/locales";
import { JmLogo } from "./JmLogo";
import { WeChatButton } from "./WeChatButton";
import { useRfq } from "./RfqContext";
import { trackEvent, trackCtaClick } from "./AnalyticsProvider";
import { openConsentPreferences } from "@/lib/analytics";

export function Footer() {
  const { openRfq } = useRfq();

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300 pt-16 pb-10">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Conversion Banner */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              24h Engineering &amp; Quotation Desk Online
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Need Custom Acrylic or PVC Display Stands?
            </h2>
            <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
              Send your CAD drawing, sketch, or product dimensions. Receive an itemized OEM/ODM factory quote within 24 hours — MOQ from 20 pcs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                trackCtaClick({
                  cta_type: "quote_request",
                  cta_label: "Get a Quote in 24 Hours",
                  cta_location: "footer_banner",
                  cta_channel: "rfq_modal",
                });
                openRfq();
              }}
              className="min-h-[44px] rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Get a Quote in 24 Hours
            </button>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackCtaClick({
                  cta_type: "contact_sales",
                  cta_label: `WhatsApp ${SITE.phone}`,
                  cta_location: "footer_banner",
                  cta_channel: "whatsapp",
                });
                trackEvent("click_whatsapp", { location: "footer_banner" });
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-500/50 transition-colors"
            >
              WhatsApp {SITE.phone}
              <ArrowUpRight className="h-4 w-4 text-cyan-400" />
            </a>
            <WeChatButton variant="pill" location="footer_banner" />
          </div>
        </div>

        {/* Multi-column Sitemap */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 pb-12 border-b border-slate-800/80">
          <div className="lg:col-span-2 space-y-4">
            <JmLogo variant="light" size="md" />
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              <strong className="text-white">{SITE.companyEn}</strong> ({SITE.companyCn}) — 5,000㎡ direct manufacturer of custom cast/extruded acrylic and PVC display stands, retail POP fixtures, and precision UV/screen-printed signage since {SITE.foundedYear}.
            </p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-cyan-400 shrink-0" />
                <a
                  href={SITE.phoneHref}
                  onClick={() => {
                    trackCtaClick({
                      cta_type: "contact_sales",
                      cta_label: SITE.phone,
                      cta_location: "footer",
                      cta_channel: "phone",
                    });
                    trackEvent("click_phone", { location: "footer" });
                  }}
                  className="hover:text-white transition-colors"
                >
                  {SITE.phone} (Call / WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <WeChatButton variant="list" location="footer" />
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                <a
                  href={SITE.emailHref}
                  onClick={() => {
                    trackCtaClick({
                      cta_type: "contact_sales",
                      cta_label: SITE.email,
                      cta_location: "footer",
                      cta_channel: "email",
                    });
                    trackEvent("click_email", { location: "footer" });
                  }}
                  className="hover:text-white transition-colors"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={SITE.social.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow JM Display on Instagram"
                onClick={() => {
                  trackEvent("click_social", { platform: "instagram", location: "footer" });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-500/60 hover:text-white transition-colors"
              >
                <svg className="h-4 w-4 text-pink-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram ({SITE.social.instagramHandle})</span>
              </a>
              <a
                href={SITE.social.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow JM Display on Facebook"
                onClick={() => {
                  trackEvent("click_social", { platform: "facebook", location: "footer" });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-500/60 hover:text-white transition-colors"
              >
                <svg className="h-4 w-4 text-sky-400 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Products &amp; Applications
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/acrylic-display-stands" className="hover:text-cyan-300 transition-colors">Acrylic &amp; PVC Display Stands</Link></li>
              <li><Link href="/display-signage" className="hover:text-cyan-300 transition-colors">Display &amp; Signage</Link></li>
              <li><Link href="/gifts" className="hover:text-cyan-300 transition-colors">Gifts &amp; Photo Blocks</Link></li>
              <li><Link href="/ip-anime" className="hover:text-cyan-300 transition-colors">IP &amp; Anime Merchandise</Link></li>
              <li><Link href="/wedding-events" className="hover:text-cyan-300 transition-colors">Wedding &amp; Events</Link></li>
              <li><Link href="/products" className="hover:text-cyan-300 transition-colors">All Custom Products (24+)</Link></li>
              <li><Link href="/applications" className="hover:text-cyan-300 transition-colors">Application Directory</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Solutions &amp; Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/oem-service" className="hover:text-cyan-300 transition-colors">OEM Manufacturing</Link></li>
              <li><Link href="/odm-service" className="hover:text-cyan-300 transition-colors">ODM Design &amp; Engineering</Link></li>
              <li><Link href="/quality-control" className="hover:text-cyan-300 transition-colors">6-Stage Quality Control</Link></li>
              <li><Link href="/about-us" className="hover:text-cyan-300 transition-colors">About Our Factory</Link></li>
              <li><Link href="/case-studies" className="hover:text-cyan-300 transition-colors">Case Studies</Link></li>
              <li><Link href="/resources" className="hover:text-cyan-300 transition-colors">Technical Guides</Link></li>
              <li><Link href="/faq" className="hover:text-cyan-300 transition-colors">Buyer FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5 text-cyan-400" />
              Export Markets
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-slate-400">
              {TOP_MARKETS.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/markets/${m.slug}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {m.country}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <Link href="/markets" className="hover:text-cyan-300">All Markets</Link>
              <span>·</span>
              <Link href="/sitemap.xml" className="hover:text-cyan-300">sitemap.xml</Link>
            </div>
          </div>
        </div>

        {/* Regional Subdirectory Editions (Equal-Equity International SEO) */}
        <div className="py-5 border-b border-slate-800/80 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
          <span className="font-bold uppercase tracking-wider text-slate-300 mr-1">
            Regional Editions:
          </span>
          {LOCALE_HUBS.map((loc) => (
            <Link
              key={loc.slug}
              href={`/${loc.slug}`}
              hrefLang={loc.hreflang}
              className="hover:text-cyan-300 transition-colors"
            >
              {loc.nativeName}
            </Link>
          ))}
        </div>

        {/* Bottom Compliance & Legal */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>
              © {new Date().getFullYear()} {SITE.companyEn} ({SITE.companyCn}). All rights reserved.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-slate-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact-us" className="hover:text-slate-300 transition-colors">
              Contact &amp; Factory Audit
            </Link>
            <button
              type="button"
              onClick={openConsentPreferences}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Ambient Bottom Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 right-6 text-[11rem] font-black tracking-tighter text-white/[0.03] leading-none"
      >
        JM
      </div>
    </footer>
  );
}
