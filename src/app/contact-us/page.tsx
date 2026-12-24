import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageSquare } from "lucide-react";
import { SITE } from "@/data/site";
import { RfqButton } from "@/components/RfqButton";
import { WeChatButton } from "@/components/WeChatButton";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Contact Us & 24-Hour Factory Quote Desk",
  description:
    "Contact Zhaoqing Jimei Screen Printing Co., Ltd. at +86 18818871070, WeChat 150170818, or orders@jm-display.com for custom display manufacturing.",
  canonicalPath: "/contact-us",
});

export default function ContactUsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
            Direct Factory Desk
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Contact {SITE.companyEn}
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Work directly with the Zhaoqing workshop that cuts, prints, and polishes your displays—not a trading middleman. {SITE.quoteSla}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <a
            href={SITE.phoneHref}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-cyan-500 transition-colors"
          >
            <Phone className="h-6 w-6 text-cyan-700 mb-3" />
            <h2 className="text-sm font-bold text-slate-900">Phone</h2>
            <p className="mt-1 text-base font-extrabold text-cyan-700">{SITE.phone}</p>
            <p className="mt-1 text-xs text-slate-500">Mon–Sat · 08:30–18:30 CST</p>
          </a>

          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 shadow-sm hover:border-emerald-500 transition-colors"
          >
            <MessageSquare className="h-6 w-6 text-emerald-700 mb-3" />
            <h2 className="text-sm font-bold text-slate-900">WhatsApp Direct</h2>
            <p className="mt-1 text-base font-extrabold text-emerald-700">{SITE.phone}</p>
            <p className="mt-1 text-xs text-slate-600">Instant sample photos &amp; CAD chat</p>
          </a>

          <WeChatButton variant="card" location="contact_us_card" />

          <a
            href={SITE.emailHref}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-cyan-500 transition-colors"
          >
            <Mail className="h-6 w-6 text-cyan-700 mb-3" />
            <h2 className="text-sm font-bold text-slate-900">RFQ Email</h2>
            <p className="mt-1 text-base font-extrabold text-cyan-700">{SITE.email}</p>
            <p className="mt-1 text-xs text-slate-500">{SITE.quoteSla}</p>
          </a>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <Clock className="h-6 w-6 text-cyan-700 mb-3" />
            <h2 className="text-sm font-bold text-slate-900">Quote SLA</h2>
            <p className="mt-1 text-base font-extrabold text-slate-950">Within 24 Hours</p>
            <p className="mt-1 text-xs text-slate-500">Written itemized quotation</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
              <MapPin className="h-4 w-4" />
              Factory Address ({SITE.companyCn})
            </div>
            <p className="text-base font-bold text-slate-900">{SITE.address}</p>
            <p className="text-sm text-slate-600">
              Located in Guangdong&apos;s Pearl River Delta manufacturing corridor with fast sea/air dispatch via Guangzhou, Nansha, and Shenzhen ports.
            </p>
          </div>
          <RfqButton label="Open 24h RFQ Builder" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={SITE.social.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-pink-400 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-50 text-pink-600">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Instagram</h2>
                <p className="text-base font-extrabold text-pink-600">{SITE.social.instagramHandle}</p>
                <p className="text-xs text-slate-500">Display product showcases &amp; production updates</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-500">Follow →</span>
          </a>

          <a
            href={SITE.social.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-sky-400 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Facebook Page</h2>
                <p className="text-base font-extrabold text-sky-700">{SITE.brandName} Official</p>
                <p className="text-xs text-slate-500">Factory announcements, OEM racks &amp; sample builds</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-500">Visit →</span>
          </a>
        </div>
      </div>
    </div>
  );
}
