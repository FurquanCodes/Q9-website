"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { productsList } from "@/content/apps";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

export function AppMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const isInView = useInView(containerRef, { amount: 0.05 });
  const hasEntered = useInView(containerRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative z-10 my-4 sm:my-8 py-5 sm:py-6 overflow-hidden border-y border-[#14110D]/[0.08] dark:border-white/[0.07] bg-slate-50 dark:bg-[#090a0f]"
    >
      {/* Edge gradient masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-36 bg-gradient-to-r from-slate-50 dark:from-[#090a0f] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-36 bg-gradient-to-l from-slate-50 dark:from-[#090a0f] to-transparent z-10" />

      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
        animate={hasEntered ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: shouldReduceMotion ? 0.24 : 0.52, ease: EASE_OUT_UI }}
      >
        {/* Live Eyebrow Strip */}
        <div className="flex items-center justify-center gap-2 mb-4 px-4">
          <span className="relative flex h-2 w-2">
            {isInView && !shouldReduceMotion && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 dark:bg-[#ff6a00] opacity-75" />
            )}
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500 dark:bg-[#ff6a00]" />
          </span>
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-zinc-400">
            Featured Mobile Software • Published on Google Play & App Store
          </span>
        </div>

        {/* Zero-CPU GPU Compositor Auto-Scrolling Track (Pixel-Seamless 2-Half Loop) */}
        <div
          className="q9-marquee-track py-1"
          data-paused={(!isInView || isPaused) ? "true" : "false"}
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 flex-nowrap items-center gap-4 sm:gap-5 pr-4 sm:pr-5"
            >
              {productsList.map((app) => (
                <Link
                  key={`${dupIdx}-${app.id}`}
                  href="/products"
                  tabIndex={dupIdx === 1 ? -1 : undefined}
                  className="group flex flex-nowrap items-center gap-3 rounded-2xl border border-slate-200/90 dark:border-white/[0.09] bg-white dark:bg-[#121520] px-4 py-2.5 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.07)] dark:shadow-md hover:border-amber-500/60 dark:hover:border-[#ff7a00]/55 hover:shadow-[0_12px_28px_-6px_rgba(245,158,11,0.22)] dark:hover:shadow-[0_12px_28px_-6px_rgba(255,106,0,0.2)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-250 shrink-0"
                >
                  <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/5 shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <Image
                      src={app.icon}
                      alt={app.name}
                      width={40}
                      height={40}
                      className="object-cover h-full w-full"
                    />
                  </div>

                  <div className="text-left">
                    <div className="text-sm font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-amber-600 dark:group-hover:text-[#ff8533] transition-colors whitespace-nowrap">
                      {app.name}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5 whitespace-nowrap">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 dark:text-[#ff8533] font-semibold">
                        {app.category}
                      </span>
                      <span className="text-[10px] text-slate-400">•</span>
                      <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-medium">
                        Native Android
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-500 group-hover:text-amber-500 transition-colors ml-1 shrink-0" />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
