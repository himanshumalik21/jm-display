"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Phone, Sparkles, ArrowRight } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { JmLogo } from "./JmLogo";
import { WeChatButton } from "./WeChatButton";
import { useRfq } from "./RfqContext";
import { trackEvent, trackCtaClick } from "./AnalyticsProvider";

export function Navbar() {
  const pathname = usePathname();
  const { openRfq } = useRfq();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Industrial Utility Strip */}
      <div className="bg-slate-950 text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-2 text-slate-300 truncate">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate">{SITE.companyEn} · Factory Direct Since {SITE.foundedYear}</span>
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={SITE.phoneHref}
              onClick={() => {
                trackCtaClick({
                  cta_type: "contact_sales",
                  cta_label: SITE.phone,
                  cta_location: "top_bar",
                  cta_channel: "phone",
                });
                trackEvent("click_phone", { location: "top_bar" });
              }}
              className="hidden sm:inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
            >
              <Phone className="h-3 w-3" />
              {SITE.phone}
            </a>
            <WeChatButton variant="topbar" location="top_bar" />
            <a
              href={SITE.emailHref}
              onClick={() => {
                trackCtaClick({
                  cta_type: "contact_sales",
                  cta_label: SITE.email,
                  cta_location: "top_bar",
                  cta_channel: "email",
                });
                trackEvent("click_email", { location: "top_bar" });
              }}
              className="hover:text-cyan-300 transition-colors font-medium"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Floating Glassmorphic Navbar */}
      <div className="mx-auto max-w-7xl px-4 pt-3">
        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredIdx(null)}
          className={`relative flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-slate-900/5 border border-slate-200/80"
              : "bg-white/80 backdrop-blur-md shadow-sm border border-slate-200/60"
          }`}
        >
          <Link href="/" className="shrink-0 focus-visible:rounded-lg">
            <JmLogo variant="dark" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                pathname === item.href ||
                item.children?.some((c) => pathname === c.href);

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setHoveredIdx(idx)}
                >
                  <Link
                    href={item.href}
                    className={`relative z-10 inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-cyan-700"
                        : "text-slate-700 hover:text-slate-950"
                    }`}
                  >
                    {hoveredIdx === idx && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-slate-100/90"
                      />
                    )}
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          hoveredIdx === idx ? "rotate-180 text-cyan-600" : "text-slate-400"
                        }`}
                      />
                    )}
                  </Link>

                  {/* Mega-Menu Dropdown */}
                  <AnimatePresence>
                    {item.children && hoveredIdx === idx && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className={`absolute left-0 top-full pt-3 z-50 ${
                          item.children.length > 4 ? "w-[540px]" : "w-[360px]"
                        }`}
                      >
                        <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                          <div
                            className={`grid gap-1.5 ${
                              item.children.length > 4 ? "grid-cols-2" : "grid-cols-1"
                            }`}
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.href + child.label}
                                href={child.href}
                                onClick={() => setHoveredIdx(null)}
                                className="group flex flex-col rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                              >
                                <span className="flex items-center justify-between gap-2 text-sm font-semibold text-slate-900 group-hover:text-cyan-700">
                                  {child.label}
                                  {child.badge && (
                                    <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-700 border border-cyan-200/70">
                                      {child.badge}
                                    </span>
                                  )}
                                </span>
                                <span className="mt-0.5 text-xs text-slate-500 line-clamp-2">
                                  {child.description}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Action Cluster */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                trackCtaClick({
                  cta_type: "quote_request",
                  cta_label: "Get a Quote",
                  cta_location: "navbar_desktop",
                  cta_channel: "rfq_modal",
                });
                openRfq();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-cyan-700 hover:shadow-cyan-500/20 active:scale-[0.98] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Get a Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-white p-5 shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <JmLogo variant="dark" size="sm" />
                <button
                  type="button"
                  aria-label="Close mobile drawer"
                  onClick={() => setMobileOpen(false)}
                  className="h-11 w-11 inline-flex items-center justify-center rounded-xl bg-slate-100 text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-2">
                {NAV_ITEMS.map((item, idx) => (
                  <div key={item.label} className="border-b border-slate-100 pb-2">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(mobileExpanded === idx ? null : idx)
                          }
                          className="flex w-full min-h-[44px] items-center justify-between py-2 text-left text-base font-semibold text-slate-900"
                        >
                          {item.label}
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileExpanded === idx ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {mobileExpanded === idx && (
                          <div className="space-y-1 pl-3 pb-2">
                            {item.children.map((child) => (
                              <Link
                                key={child.href + child.label}
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg py-2 px-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-cyan-700"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center py-2 text-base font-semibold text-slate-900"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    trackCtaClick({
                      cta_type: "quote_request",
                      cta_label: "Get a Quote in 24 Hours",
                      cta_location: "mobile_drawer",
                      cta_channel: "rfq_modal",
                    });
                    setMobileOpen(false);
                    openRfq();
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-700"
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
                      cta_label: `WhatsApp: ${SITE.phone}`,
                      cta_location: "mobile_drawer",
                      cta_channel: "whatsapp",
                    });
                    trackEvent("click_whatsapp", { location: "mobile_drawer" });
                  }}
                  className="flex w-full min-h-[44px] items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800"
                >
                  WhatsApp: {SITE.phone}
                </a>
                <WeChatButton variant="drawer" location="mobile_drawer" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
