"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { features } from "@/config/features";
import { contactContent } from "@/content/contact";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8V10.9M7.86 6.8a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
    </svg>
  );
}

export function ContactInfo() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    }
  };

  return (
    <div className="rounded-[24px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] divide-y divide-[#14110D]/[0.07] dark:divide-white/[0.07] shadow-[0_1px_2px_rgba(20,17,13,0.04),0_12px_32px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.65)] overflow-hidden">
      {/* Email Row */}
      <div className="group flex items-center justify-between gap-3 p-5 sm:px-6 transition-colors duration-200 hover:bg-[#FAF8F4]/80 dark:hover:bg-white/[0.025]">
        <a
          href={`mailto:${site.email}`}
          className="flex items-start gap-4 min-w-0 flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] transition-colors duration-200 group-hover:border-[#ea580c]/30">
            <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-medium text-slate-500 dark:text-zinc-400">
              {contactContent.channels.emailLabel}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-white break-words transition-colors duration-200 group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]">
              {site.email}
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={() => copyToClipboard(site.email, "email")}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] ${
            copiedKey === "email"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-[#14110D]/[0.10] dark:border-white/[0.10] bg-[#FAF8F4] dark:bg-white/[0.04] text-slate-600 dark:text-zinc-300 hover:border-[#ea580c]/40 hover:text-slate-900 dark:hover:text-white"
          }`}
          aria-label={copiedKey === "email" ? "Email address copied" : "Copy email address"}
          title={copiedKey === "email" ? "Copied" : "Copy email"}
        >
          {copiedKey === "email" ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Phone Row */}
      <div className="group flex items-center justify-between gap-3 p-5 sm:px-6 transition-colors duration-200 hover:bg-[#FAF8F4]/80 dark:hover:bg-white/[0.025]">
        <a
          href={`tel:${site.phoneTel}`}
          className="flex items-start gap-4 min-w-0 flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] transition-colors duration-200 group-hover:border-[#ea580c]/30">
            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-medium text-slate-500 dark:text-zinc-400">
              {contactContent.channels.phoneLabel}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-white transition-colors duration-200 group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]">
              {site.phoneDisplay}
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={() => copyToClipboard(site.phoneTel, "phone")}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] ${
            copiedKey === "phone"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-[#14110D]/[0.10] dark:border-white/[0.10] bg-[#FAF8F4] dark:bg-white/[0.04] text-slate-600 dark:text-zinc-300 hover:border-[#ea580c]/40 hover:text-slate-900 dark:hover:text-white"
          }`}
          aria-label={copiedKey === "phone" ? "Phone number copied" : "Copy phone number"}
          title={copiedKey === "phone" ? "Copied" : "Copy phone"}
        >
          {copiedKey === "phone" ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Office Row */}
      <a
        href={site.mapLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 p-5 sm:px-6 transition-colors duration-200 hover:bg-[#FAF8F4]/80 dark:hover:bg-white/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ea580c]"
      >
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] transition-colors duration-200 group-hover:border-[#ea580c]/30">
            <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-medium text-slate-500 dark:text-zinc-400">
              {contactContent.channels.officeLabel}
            </span>
            <span className="mt-0.5 block text-[15px] font-semibold text-slate-900 dark:text-white leading-snug transition-colors duration-200 group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]">
              {site.address.full}
            </span>
          </div>
        </div>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-slate-400 dark:text-zinc-500 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]"
          aria-hidden="true"
        />
      </a>

      {/* LinkedIn Row */}
      <a
        href={site.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 p-5 sm:px-6 transition-colors duration-200 hover:bg-[#FAF8F4]/80 dark:hover:bg-white/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ea580c]"
      >
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] transition-colors duration-200 group-hover:border-[#ea580c]/30">
            <LinkedinIcon className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-medium text-slate-500 dark:text-zinc-400">
              {contactContent.channels.linkedinLabel}
            </span>
            <span className="mt-0.5 block text-[15px] font-semibold text-slate-900 dark:text-white transition-colors duration-200 group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]">
              {contactContent.channels.linkedinValue}
            </span>
          </div>
        </div>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-slate-400 dark:text-zinc-500 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]"
          aria-hidden="true"
        />
      </a>

      {/* WhatsApp Row (Feature Flagged) */}
      {features.whatsapp && (
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 p-5 sm:px-6 transition-colors duration-200 hover:bg-[#FAF8F4]/80 dark:hover:bg-white/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ea580c]"
        >
          <div className="flex items-start gap-4 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="block text-xs font-medium text-slate-500 dark:text-zinc-400">
                {contactContent.channels.whatsappLabel}
              </span>
              <span className="mt-0.5 block text-[15px] font-semibold text-slate-900 dark:text-white">
                {site.phoneDisplay}
              </span>
            </div>
          </div>

          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-slate-400 dark:text-zinc-500 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}
