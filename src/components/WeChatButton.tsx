"use client";

import React, { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { trackCtaClick, trackEvent } from "./AnalyticsProvider";
import type { ProductLine } from "@/lib/analytics";

interface WeChatButtonProps {
  variant?: "topbar" | "pill" | "card" | "drawer" | "list" | "inline";
  location: string;
  productLine?: ProductLine;
  productId?: string;
}

export function WeChatButton({
  variant = "pill",
  location,
  productLine,
  productId,
}: WeChatButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.wechatId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }

    trackCtaClick({
      cta_type: "contact_sales",
      cta_label: `WeChat ${SITE.wechatId}`,
      cta_location: location,
      cta_channel: "wechat",
      product_line: productLine,
      product_id: productId,
    });
    trackEvent("click_wechat", { location, wechat_id: SITE.wechatId });
  };

  if (variant === "topbar") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        title="Click to copy WeChat ID"
        className="hidden md:inline-flex items-center gap-1 hover:text-cyan-300 transition-colors cursor-pointer"
      >
        {copied ? (
          <Check className="h-3 w-3 text-emerald-400" />
        ) : (
          <MessageCircle className="h-3 w-3 text-emerald-400" />
        )}
        <span>{copied ? `WeChat Copied (${SITE.wechatId})` : `WeChat: ${SITE.wechatId}`}</span>
      </button>
    );
  }

  if (variant === "card") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="text-left rounded-3xl border border-emerald-200 bg-emerald-50/40 p-6 shadow-sm hover:border-emerald-500 transition-colors cursor-pointer flex flex-col justify-between"
      >
        <div>
          <MessageCircle className="h-6 w-6 text-emerald-700 mb-3" />
          <h2 className="text-sm font-bold text-slate-900">WeChat Direct</h2>
          <p className="mt-1 text-base font-extrabold text-emerald-700">{SITE.wechatId}</p>
        </div>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              WeChat ID copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-slate-400" />
              Click to copy WeChat ID
            </>
          )}
        </p>
      </button>
    );
  }

  if (variant === "drawer") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-emerald-400 cursor-pointer"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Copy className="h-4 w-4 text-emerald-600" />
        )}
        <span>{copied ? `Copied WeChat ID: ${SITE.wechatId}` : `WeChat ID: ${SITE.wechatId}`}</span>
      </button>
    );
  }

  if (variant === "list") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
      >
        <span>
          WeChat ID: <strong className="text-white">{SITE.wechatId}</strong>{" "}
          <span className="text-xs text-cyan-400">
            {copied ? "(Copied!)" : "(Copy)"}
          </span>
        </span>
      </button>
    );
  }

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline cursor-pointer"
      >
        <span>{SITE.wechatId}</span>
        {copied && <span className="text-[11px] text-emerald-600">(Copied)</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white hover:border-emerald-500/60 transition-colors cursor-pointer"
    >
      {copied ? (
        <Check className="h-4 w-4 text-emerald-400" />
      ) : (
        <MessageCircle className="h-4 w-4 text-emerald-400" />
      )}
      <span>{copied ? `Copied (${SITE.wechatId})` : `WeChat: ${SITE.wechatId}`}</span>
    </button>
  );
}
