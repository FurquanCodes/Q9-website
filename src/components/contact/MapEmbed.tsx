"use client";

import React from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { contactContent } from "@/content/contact";

export function MapEmbed() {
  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#14110D]/[0.10] dark:border-white/[0.10] bg-white dark:bg-[#121520] shadow-[0_1px_2px_rgba(20,17,13,0.04),0_16px_38px_-14px_rgba(20,17,13,0.10)] dark:shadow-[0_20px_50px_-16px_rgba(0,0,0,0.7)]">
      {/* Map Viewport */}
      <div className="relative h-[320px] sm:h-[420px] lg:h-[460px] w-full bg-[#F5F1EB] dark:bg-[#0d1018]">
        <iframe
          src={site.mapEmbedUrl}
          title="Q9 Technologies Rawalpindi Studio Location"
          className="absolute inset-0 h-full w-full border-0 filter contrast-[0.98] brightness-[0.97] dark:brightness-[0.88] dark:contrast-[0.96]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Clean Bottom Address Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#14110D]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#121520] px-5 py-4 sm:px-6">
        <div className="flex items-start sm:items-center gap-2.5 text-sm text-slate-700 dark:text-zinc-300">
          <MapPin
            className="h-4 w-4 text-[#ea580c] dark:text-[#ff8c1a] shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <span className="font-medium text-slate-900 dark:text-white">
            {site.address.full}
          </span>
        </div>

        <a
          href={site.mapLinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#c2410c] dark:text-[#ff8c1a] hover:text-[#9a3412] dark:hover:text-[#ffaa00] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] rounded-lg"
        >
          <span>{contactContent.location.actionLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}
