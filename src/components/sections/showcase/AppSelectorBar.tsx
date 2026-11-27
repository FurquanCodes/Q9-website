"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LayoutGroup, motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import type { ProductItem } from "@/content/apps";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

interface AppSelectorBarProps {
  apps: ProductItem[];
  activeIndex: number;
  hasEntered: boolean;
  isVisible?: boolean;
  entranceDelay: number;
  onSelectIndex: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onInteractionStart: () => void;
  onInteractionEnd: () => void;
}

export function AppSelectorBar({
  apps,
  activeIndex,
  hasEntered,
  isVisible = true,
  entranceDelay,
  onSelectIndex,
  onPrev,
  onNext,
  onInteractionStart,
  onInteractionEnd,
}: AppSelectorBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useHydratedReducedMotion();

  // Keep active app visible inside the horizontal selector without scrolling the page vertically
  useEffect(() => {
    const track = trackRef.current;
    const activeEl = itemRefs.current[activeIndex];
    if (!track || !activeEl) return;

    const targetLeft =
      activeEl.offsetLeft - track.clientWidth / 2 + activeEl.clientWidth / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, shouldReduceMotion]);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={
        hasEntered
          ? { opacity: 1, y: 0 }
          : shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 24 }
      }
      transition={{
        duration: 0.45,
        delay: hasEntered ? entranceDelay : 0,
        ease: EASE_OUT_UI,
      }}
      className="relative mx-auto w-full max-w-[820px]"
      onMouseEnter={onInteractionStart}
      onMouseLeave={onInteractionEnd}
      onTouchStart={onInteractionStart}
      onTouchEnd={onInteractionEnd}
      onFocusCapture={onInteractionStart}
      onBlurCapture={onInteractionEnd}
    >
      <div className="relative flex items-center gap-1.5 sm:gap-2.5 rounded-[22px] sm:rounded-[30px] border border-[#14110D]/[0.1] bg-white/97 dark:border-white/[0.09] dark:bg-[#11141f]/96 ring-1 ring-inset ring-white/80 dark:ring-white/[0.04] px-2 sm:px-3.5 py-1.5 sm:py-2.5 shadow-[0_1px_2px_rgba(20,17,13,0.05),0_14px_34px_-12px_rgba(180,83,9,0.16)] dark:shadow-[0_18px_45px_-14px_rgba(0,0,0,0.6)]">
        {/* Previous Arrow */}
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous application"
          className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#14110D]/[0.1] bg-white text-slate-700 hover:border-amber-400 hover:text-[#b45309] dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/60 dark:hover:text-amber-300 shadow-[0_1px_2px_rgba(20,17,13,0.06)] transition-[transform,border-color,color] duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
        >
          <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        </button>

        {/* STEP 4: Gliding Highlight Across Touch-Swipeable App Items */}
        <LayoutGroup id="q9-showcase-selector">
          <div
            ref={trackRef}
            className="flex flex-1 items-center justify-between gap-1 sm:gap-2.5 py-0.5 px-0.5"
            role="listbox"
            aria-label="Select an application"
          >
            {apps.map((app, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={app.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => onSelectIndex(index)}
                  className="group relative flex flex-1 min-w-0 flex-col items-center justify-center gap-1 sm:gap-1.5 rounded-xl sm:rounded-2xl px-1 sm:px-3 py-1 sm:py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
                >
                  {/* Gliding Active Highlight Pill */}
                  {isActive && (
                    <motion.span
                      layoutId="showcase-active-tile-bg"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.15 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                      className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl bg-white dark:bg-[#191d2d] border border-amber-400 dark:border-[#ff7a00]/65 shadow-[0_6px_18px_-6px_rgba(245,158,11,0.36),0_0_0_1px_rgba(251,191,36,0.2)] dark:shadow-[0_6px_18px_-6px_rgba(255,106,0,0.26)]"
                      aria-hidden="true"
                    />
                  )}

                  {/* App Icon */}
                  <motion.div
                    animate={
                      isActive && hasEntered && isVisible && !shouldReduceMotion
                        ? { y: [0, -3, 0] }
                        : { y: 0 }
                    }
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className={`relative z-10 h-7 w-7 sm:h-11 sm:w-11 overflow-hidden rounded-lg sm:rounded-2xl border transition-transform duration-200 ${
                      isActive
                        ? "border-amber-300/90 scale-105 shadow-[0_4px_12px_-4px_rgba(217,119,6,0.32)]"
                        : "border-slate-200/80 dark:border-white/10 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
                    }`}
                  >
                    <Image
                      src={app.icon}
                      alt={app.shortName}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </motion.div>

                  {/* App Name */}
                  <span
                    className={`relative z-10 w-full max-w-[54px] sm:max-w-[96px] truncate text-center text-[9px] sm:text-xs font-bold tracking-tight transition-colors duration-200 ${
                      isActive
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-600 dark:text-zinc-400 group-hover:text-slate-900 dark:group-hover:text-white"
                    }`}
                  >
                    {app.shortName}
                  </span>

                  {/* Gliding Bottom Amber Glow Bar */}
                  {isActive && (
                    <motion.span
                      layoutId="showcase-active-tile-bar"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.15 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="pointer-events-none absolute -bottom-0.5 left-1/2 -translate-x-1/2 z-10 h-0.5 sm:h-1 w-5 sm:w-8 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 dark:from-[#ff6a00] dark:to-[#ff8c33] shadow-[0_0_8px_rgba(245,158,11,0.75)] dark:shadow-[0_0_8px_rgba(255,106,0,0.55)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={onNext}
          aria-label="Next application"
          className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#14110D]/[0.1] bg-white text-slate-700 hover:border-amber-400 hover:text-[#b45309] dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/60 dark:hover:text-amber-300 shadow-[0_1px_2px_rgba(20,17,13,0.06)] transition-[transform,border-color,color] duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
        >
          <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}
