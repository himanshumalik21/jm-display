"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import {
  applyConsentUpdate,
  CONSENT_OPEN_EVENT,
  detectBrowserMarketRegion,
  getStoredConsent,
  isGdprOptInRegion,
} from "@/lib/analytics";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [isEuMode, setIsEuMode] = useState(false);

  useEffect(() => {
    const region = detectBrowserMarketRegion();
    const gdpr = isGdprOptInRegion(region);
    setIsEuMode(gdpr);

    const existing = getStoredConsent();
    if (!existing && gdpr) {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, handleOpen);
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    applyConsentUpdate(true, false);
    setVisible(false);
  };

  const handleDecline = () => {
    applyConsentUpdate(false, false);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie and measurement preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-[55] rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-2xl shadow-slate-900/15 backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <ShieldCheck className="h-4 w-4 text-cyan-700 shrink-0" />
          <span>Privacy &amp; Measurement Preferences</span>
        </div>
        <button
          type="button"
          aria-label="Close privacy preferences"
          onClick={() => setVisible(false)}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
        {isEuMode
          ? "In the EEA, UK, and Switzerland, analytics cookies remain disabled until you opt in. Selecting Essential Only preserves cookieless modeled measurement."
          : "We use privacy-safe analytics to measure product page helpfulness across global markets. You may opt out of analytics storage anytime."}{" "}
        <Link href="/privacy-policy" className="font-semibold text-cyan-700 hover:underline">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 min-h-[38px] rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-cyan-700 transition-colors cursor-pointer"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="flex-1 min-h-[38px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-slate-500 transition-colors cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
