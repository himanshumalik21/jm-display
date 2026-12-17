"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  CheckCircle2,
  Send,
  MessageSquare,
  Clock,
  AlertCircle,
  Loader2,
  ChevronDown,
  FileText,
} from "lucide-react";
import { useRfq } from "./RfqContext";
import { SITE } from "@/data/site";
import { TOP_MARKETS } from "@/data/markets";
import { trackEvent, trackCtaClick } from "./AnalyticsProvider";
import { resolvePageTaxonomy } from "@/lib/analytics";
import { WeChatButton } from "./WeChatButton";

const FIELD_CLASS =
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/15 transition-colors";
const SELECT_CLASS = `${FIELD_CLASS} appearance-none pr-9 cursor-pointer`;
const LABEL_CLASS = "block text-xs font-semibold text-slate-700 mb-1.5";

export function RfqModal() {
  const { isOpen, preset, closeRfq } = useRfq();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("United States");
  const [material, setMaterial] = useState("Cast Acrylic (PMMA)");
  const [thickness, setThickness] = useState("5mm");
  const [finish, setFinish] = useState("Gloss Clear");
  const [quantity, setQuantity] = useState("100");
  const [dimensions, setDimensions] = useState("");
  const [notes, setNotes] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preset.material) setMaterial(preset.material);
    if (preset.thickness) setThickness(preset.thickness);
    if (preset.finish) setFinish(preset.finish);
    if (preset.country) setCountry(preset.country);
    if (preset.productName) {
      setNotes(`Inquiry regarding: ${preset.productName}`);
    }
    setSubmitting(false);
    setErrorMsg("");
    setSubmitted(false);
  }, [preset, isOpen]);

  const buildSummaryText = () =>
    [
      `JM Display 24h RFQ Request`,
      `Name: ${name || "N/A"} | Company: ${company || "N/A"}`,
      `Email: ${email || "N/A"} | Destination: ${country}`,
      `Material: ${material} | Thickness: ${thickness} | Finish: ${finish}`,
      `Quantity: ${quantity} pcs | Dimensions: ${dimensions || "To be confirmed"}`,
      `Notes: ${notes || "N/A"}`,
    ].join("\n");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: SITE.web3formsAccessKey,
          subject: `New RFQ: ${material} (${quantity || "N/A"} pcs) - ${company || name}`,
          from_name: `${SITE.brandName} Website RFQ`,
          replyto: email,
          botcheck,
          name,
          email,
          company: company || "N/A",
          country,
          material,
          thickness,
          finish,
          quantity,
          dimensions: dimensions || "To be confirmed",
          notes: notes || "N/A",
          summary: buildSummaryText(),
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Unable to submit quote request right now.");
      }

      const taxonomy = resolvePageTaxonomy(window.location.pathname || "/");
      const conversionPayload = {
        conversion_type: "rfq_submit",
        material,
        thickness,
        finish,
        quantity,
        destination_country: country,
        attribution_intent: taxonomy.traffic_intent,
        is_organic_or_ai:
          taxonomy.traffic_intent === "organic_search" ||
          taxonomy.traffic_intent === "ai_search_referral",
        ...(preset.productLine ? { product_line: preset.productLine } : {}),
        ...(preset.productId ? { product_id: preset.productId } : {}),
      };

      trackEvent("organic_conversion", conversionPayload);
      trackEvent("generate_lead", conversionPayload);
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Submission failed. Please email ${SITE.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onClick={closeRfq}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rfq-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close quote modal"
              onClick={closeRfq}
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200/70">
              <Clock className="h-3.5 w-3.5 text-cyan-600" />
              {SITE.quoteSla} · MOQ from 20 pcs
            </div>
            <h2 id="rfq-modal-title" className="mt-3 text-2xl font-extrabold text-slate-900 tracking-tight">
              Request Factory Direct OEM / ODM Quote
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {SITE.companyEn} — itemized pricing across material, finish, tooling &amp; freight.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Quote Request Sent to Our Zhaoqing Engineering Team
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      Your specification has been submitted. Our engineering desk will review and reply to <strong>{email}</strong> within 24 hours. Please send any CAD drawings or artwork files (AI, EPS, PDF, DXF, STP, JPG, PNG) to{" "}
                      <a href={SITE.emailHref} className="font-semibold underline text-slate-900">
                        {SITE.email}
                      </a>
                      , WhatsApp (<strong>{SITE.phone}</strong>), or WeChat ID{" "}
                      <WeChatButton
                        variant="inline"
                        location="rfq_modal_submit"
                        productLine={preset.productLine}
                        productId={preset.productId}
                      />.
                    </p>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap rounded-xl bg-white p-4 text-xs text-slate-700 border border-emerald-200/80">
                  {buildSummaryText()}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                      `24h RFQ: ${material} (${quantity} pcs) - ${company || name}`
                    )}&body=${encodeURIComponent(buildSummaryText())}`}
                    onClick={() => {
                      trackCtaClick({
                        cta_type: "contact_sales",
                        cta_label: `Send Files to ${SITE.email}`,
                        cta_location: "rfq_modal_submit",
                        cta_channel: "email",
                        product_line: preset.productLine,
                        product_id: preset.productId,
                      });
                      trackEvent("click_email", { location: "rfq_modal_submit" });
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700"
                  >
                    <Send className="h-4 w-4" />
                    Send Files to {SITE.email}
                  </a>
                  <a
                    href={`https://wa.me/8618818871070?text=${encodeURIComponent(buildSummaryText())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackCtaClick({
                        cta_type: "contact_sales",
                        cta_label: `WhatsApp (${SITE.phone})`,
                        cta_location: "rfq_modal_submit",
                        cta_channel: "whatsapp",
                        product_line: preset.productLine,
                        product_id: preset.productId,
                      });
                      trackEvent("click_whatsapp", { location: "rfq_modal_submit" });
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
                  >
                    <MessageSquare className="h-4 w-4" />
                    WhatsApp ({SITE.phone})
                  </a>
                  <WeChatButton
                    variant="pill"
                    location="rfq_modal_submit"
                    productLine={preset.productLine}
                    productId={preset.productId}
                  />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLASS}>
                      Your Name *
                    </label>
                    <input
                      required
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Chen"
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Work Email *
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyer@company.com"
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Company / Brand
                    </label>
                    <input
                      name="company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Retail Brand Co."
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Destination Country
                    </label>
                    <div className="relative">
                      <select
                        name="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={SELECT_CLASS}
                      >
                        {TOP_MARKETS.map((m) => (
                          <option key={m.slug} value={m.country}>
                            {m.country}
                          </option>
                        ))}
                        <option value="Other / Worldwide">Other / Worldwide</option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={LABEL_CLASS}>
                      Material
                    </label>
                    <div className="relative">
                      <select
                        name="material"
                        value={material}
                        onChange={(e) => setMaterial(e.target.value)}
                        className={SELECT_CLASS}
                      >
                        <option>Cast Acrylic (PMMA)</option>
                        <option>Extruded Acrylic (PMMA)</option>
                        <option>PVC Foam Board</option>
                        <option>Rigid PVC Sheet</option>
                        <option>Acrylic + PVC Hybrid</option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Thickness
                    </label>
                    <div className="relative">
                      <select
                        name="thickness"
                        value={thickness}
                        onChange={(e) => setThickness(e.target.value)}
                        className={SELECT_CLASS}
                      >
                        {["1mm", "2mm", "3mm", "5mm", "8mm", "10mm", "12mm", "15mm", "20mm+"].map(
                          (t) => (
                            <option key={t}>{t}</option>
                          )
                        )}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Finish
                    </label>
                    <div className="relative">
                      <select
                        name="finish"
                        value={finish}
                        onChange={(e) => setFinish(e.target.value)}
                        className={SELECT_CLASS}
                      >
                        <option>Gloss Clear</option>
                        <option>Matte / Satin</option>
                        <option>Frosted</option>
                        <option>Mirror (Silver/Gold)</option>
                        <option>Holographic / Glitter</option>
                        <option>Full-Color UV Printed</option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLASS}>
                      Quantity (MOQ 20 pcs · 1 pc sample)
                    </label>
                    <input
                      name="quantity"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="100"
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Dimensions (L × W × H mm)
                    </label>
                    <input
                      name="dimensions"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="e.g. 300 × 200 × 450 mm"
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>
                    Project Notes / Target Delivery Date
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share shelf load, flat-pack preference, Pantone codes, or event deadline..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/15 transition-colors"
                  />
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs text-slate-600">
                  <FileText className="h-4 w-4 text-cyan-700 shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-slate-900">Have CAD drawings or artwork files?</strong>{" "}
                    Please send AI, EPS, PDF, DXF, STP, or reference photos directly to{" "}
                    <a href={SITE.emailHref} className="font-semibold text-cyan-700 hover:underline">
                      {SITE.email}
                    </a>
                    , WhatsApp (<strong>{SITE.phone}</strong>), or WeChat ID{" "}
                    <WeChatButton variant="inline" location="rfq_modal_form" />.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
                  >
                    <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">{errorMsg}</p>
                      <p className="mt-1">
                        You can also send your inquiry directly to{" "}
                        <a href={SITE.emailHref} className="underline font-semibold">
                          {SITE.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <span className="text-xs text-slate-500">
                    NDA available on request · 100% direct factory pricing
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-cyan-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? "Submitting Quote Request..." : "Submit 24h Quote Request"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
