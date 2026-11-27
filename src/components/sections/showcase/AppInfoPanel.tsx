"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ProductItem } from "@/content/apps";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

export const CTA_BUTTON_TIMINGS = {
  shimmerDurationSec: 1.15,
  shimmerRepeatDelaySec: 2.6,
  arrowNudgeDurationSec: 1.5,
  pulseRingDurationSec: 2.6,
  pointerHintInitialDelayMs: 2000,
  pointerHintMaxCycles: 3,
} as const;

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

interface AppInfoPanelProps {
  activeApp: ProductItem;
  apps: ProductItem[];
  activeIndex: number;
  playButtonLabel: string;
  autoSlideIntervalMs: number;
  isAutoPlaying: boolean;
  isVisible: boolean;
  hasEntered: boolean;
  isDesktop: boolean;
  sideCardDelay: number;
  sideCardStagger: number;
  dotsDelay: number;
  onSelectIndex: (index: number) => void;
}

function GooglePlayBadgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#00D2FF"
        d="M3.61 1.814A1.91 1.91 0 0 0 3 3.327v17.346c0 .61.275 1.155.71 1.517l9.72-9.717v-.036L3.61 1.814z"
      />
      <path
        fill="#FFCE00"
        d="M14.74 10.172 12.476 12.436l2.264 2.264 2.668-1.528c.762-.437.762-1.144 0-1.58l-2.668-1.42z"
      />
      <path
        fill="#FF3A44"
        d="m11.063 8.76-6.266-6.267a1.455 1.455 0 0 1 .846-.264c.386 0 .764.12 1.077.34l7.986 4.57-3.643 1.621z"
      />
      <path
        fill="#00E676"
        d="m11.063 15.238 3.643 1.622-7.986 4.569a1.983 1.983 0 0 1-1.077.34 1.455 1.455 0 0 1-.846-.263l6.266-6.268z"
      />
    </svg>
  );
}

function PointerTapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.5 3.5L18.5 11.2L12.7 12.9L10.3 18.8L6.5 3.5Z"
        fill="#fffbeb"
        stroke="#b45309"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function AppInfoPanel({
  activeApp,
  apps,
  activeIndex,
  playButtonLabel,
  autoSlideIntervalMs,
  isAutoPlaying,
  isVisible,
  hasEntered,
  isDesktop,
  sideCardDelay,
  sideCardStagger,
  dotsDelay,
  onSelectIndex,
}: AppInfoPanelProps) {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot
  );
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = mounted && Boolean(prefersReducedMotion);
  const canAnimateLoop = isVisible && hasEntered && !shouldReduceMotion;

  // Track whether initial scroll-entrance stagger has completed so app switches swap in 280ms without re-waiting 1.0s
  const [entranceDone, setEntranceDone] = useState(false);
  useEffect(() => {
    const delayMs = hasEntered ? (sideCardDelay + sideCardStagger * 5 + 0.35) * 1000 : 0;
    const timer = setTimeout(() => setEntranceDone(hasEntered), delayMs);
    return () => clearTimeout(timer);
  }, [hasEntered, sideCardDelay, sideCardStagger]);

  // STEP 3: Pointer hint state (stops permanently on hover, focus, or click)
  const [hintDismissed, setHintDismissed] = useState(false);
  const [hintActive, setHintActive] = useState(false);
  const [hintCyclesDone, setHintCyclesDone] = useState(0);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const rippleIdRef = useRef(0);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  // Trigger subtle pointer tap hint 2s after the button enters viewport
  useEffect(() => {
    if (
      !hasEntered ||
      !isVisible ||
      hintDismissed ||
      shouldReduceMotion ||
      hintCyclesDone >= CTA_BUTTON_TIMINGS.pointerHintMaxCycles
    ) {
      return;
    }

    const waitMs =
      hintCyclesDone === 0
        ? (sideCardDelay + sideCardStagger * 5) * 1000 + CTA_BUTTON_TIMINGS.pointerHintInitialDelayMs
        : 3200;

    const showTimer = setTimeout(() => {
      setHintActive(true);
    }, waitMs);

    return () => clearTimeout(showTimer);
  }, [hasEntered, isVisible, hintDismissed, shouldReduceMotion, hintCyclesDone, sideCardDelay, sideCardStagger]);

  // Hide pointer hint after one tap cycle completes
  useEffect(() => {
    if (!hintActive) return;
    const hideTimer = setTimeout(() => {
      setHintActive(false);
      setHintCyclesDone((c) => c + 1);
    }, 1550);
    return () => clearTimeout(hideTimer);
  }, [hintActive]);

  const dismissHintForever = () => {
    setHintDismissed(true);
    setHintActive(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    dismissHintForever();
    if (shouldReduceMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const id = ++rippleIdRef.current;
    setRipples((prev) => [
      ...prev.slice(-3),
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  const cardEntranceInitial = shouldReduceMotion
    ? { opacity: 0 }
    : isDesktop
      ? { opacity: 0, x: 36, y: 0 }
      : { opacity: 0, x: 0, y: 26 };

  const cardEntranceTarget = hasEntered
    ? { opacity: 1, x: 0, y: 0 }
    : cardEntranceInitial;

  // Stagger helper for card internal children on initial entrance only
  const skipStagger = entranceDone || activeIndex !== 0;
  const itemEntrance = (order: number) =>
    skipStagger
      ? {}
      : {
          initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
          animate: hasEntered
            ? { opacity: 1, y: 0 }
            : shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12 },
          transition: {
            duration: 0.32,
            delay: hasEntered ? sideCardDelay + order * sideCardStagger : 0,
            ease: EASE_OUT_UI,
          },
        };

  return (
    <div className="relative mx-auto w-full max-w-[360px] lg:max-w-[380px]">
      {/* Subtle Layered Glass Backdrop Card for Depth */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          hasEntered
            ? canAnimateLoop
              ? { opacity: 1, rotate: [2.6, 3.6, 2.6] }
              : { opacity: 1, rotate: 3 }
            : { opacity: 0 }
        }
        transition={
          canAnimateLoop
            ? {
                opacity: { duration: 0.4, delay: sideCardDelay },
                rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }
            : { duration: 0.4, delay: sideCardDelay }
        }
        className="pointer-events-none absolute -inset-1.5 rounded-[30px] border border-amber-200/55 bg-white/60 dark:border-white/[0.07] dark:bg-white/[0.02] shadow-[0_20px_50px_-15px_rgba(180,83,9,0.14)] dark:shadow-none"
        aria-hidden="true"
      />

      {/* STEP 2.8: Side Glass Card Entrance */}
      <motion.div
        initial={cardEntranceInitial}
        animate={cardEntranceTarget}
        transition={{
          duration: shouldReduceMotion ? 0.3 : 0.5,
          delay: hasEntered ? sideCardDelay : 0,
          ease: EASE_OUT_UI,
        }}
        className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#14110D]/[0.1] bg-white/97 dark:border-white/[0.1] dark:bg-[#121520]/96 ring-1 ring-inset ring-white/85 dark:ring-white/[0.04] p-4 sm:p-6 shadow-[0_1px_2px_rgba(20,17,13,0.05),0_20px_50px_-14px_rgba(15,23,42,0.12),0_8px_22px_-8px_rgba(217,119,6,0.14)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]"
      >
        {/* Smooth simultaneous crossfade + gentle vertical glide (zero blank-card gap) */}
        <div className="relative min-h-[188px] sm:min-h-[214px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.34, ease: EASE_OUT_UI }}
            >
            {/* App Icon + Category + Name + Tagline */}
            <div className="flex items-center gap-4">
              <motion.div
                {...itemEntrance(0)}
                className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-amber-200/80 dark:border-white/15 bg-white dark:bg-white/5 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.18)]"
              >
                <Image
                  src={activeApp.icon}
                  alt={`${activeApp.name} icon`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </motion.div>

              <div className="min-w-0 flex-1 text-left">
                <motion.span
                  {...itemEntrance(1)}
                  className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-[#b45309] dark:text-[#ff8533]"
                >
                  {activeApp.category}
                </motion.span>
                <motion.h3
                  {...itemEntrance(2)}
                  className="mt-0.5 text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug line-clamp-2"
                >
                  {activeApp.shortName}
                </motion.h3>
                <motion.p
                  {...itemEntrance(3)}
                  className="mt-0.5 text-xs font-medium text-slate-500 dark:text-zinc-400 line-clamp-1"
                >
                  {activeApp.tagline}
                </motion.p>
              </div>
            </div>

            {/* Concise Description */}
            <motion.p
              {...itemEntrance(4)}
              className="mt-4 min-h-[60px] text-sm leading-relaxed text-slate-600 dark:text-zinc-300 line-clamp-3 text-left"
            >
              {activeApp.description}
            </motion.p>

            {/* STEP 3: Inviting "View on Play Store" Button */}
            <motion.div {...itemEntrance(5)} className="relative mt-5">
              {/* Soft Idle Amber Pulse Ring Expanding From Button Edge */}
              {canAnimateLoop && (
                <motion.span
                  animate={{
                    scaleX: [1, 1.045],
                    scaleY: [1, 1.24],
                    opacity: [0.55, 0],
                  }}
                  transition={{
                    duration: CTA_BUTTON_TIMINGS.pulseRingDurationSec,
                    repeat: Infinity,
                    ease: EASE_OUT_UI,
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-amber-400/75 dark:border-[#ff7a00]/45"
                  aria-hidden="true"
                />
              )}

              <a
                ref={buttonRef}
                href={activeApp.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={dismissHintForever}
                onFocus={dismissHintForever}
                onPointerDown={handlePointerDown}
                onClick={dismissHintForever}
                aria-label={`${playButtonLabel} for ${activeApp.name}`}
                className="group relative flex h-11 sm:h-12 w-full items-center justify-between gap-3 overflow-hidden rounded-full bg-gradient-to-r from-black via-[#261c12] to-[#3f2b12] dark:from-[#ff6a00] dark:via-[#ea580c] dark:to-[#ff7a00] px-5 text-sm font-bold shadow-[0_1px_2px_rgba(20,17,13,0.18),0_12px_28px_-8px_rgba(120,53,15,0.5),inset_0_1px_0_rgba(251,191,36,0.3)] dark:shadow-[0_12px_28px_-8px_rgba(255,106,0,0.38)] ring-1 ring-amber-500/35 dark:ring-white/15 transition-[transform,box-shadow,ring-color] duration-200 active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_18px_38px_-6px_rgba(217,119,6,0.6)] dark:hover:shadow-[0_16px_34px_-6px_rgba(255,106,0,0.5)] [@media(hover:hover)_and_(pointer:fine)]:hover:ring-amber-400/80 dark:hover:ring-white/30 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber-500"
                style={{ color: "#ffffff" }}
              >
                {/* Idle Light Shimmer Sweep Every ~3.7s */}
                {canAnimateLoop && (
                  <motion.span
                    animate={{ x: ["-120%", "240%"] }}
                    transition={{
                      duration: CTA_BUTTON_TIMINGS.shimmerDurationSec,
                      repeat: Infinity,
                      repeatDelay: CTA_BUTTON_TIMINGS.shimmerRepeatDelaySec,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-amber-200/25 dark:via-white/25 to-transparent"
                    aria-hidden="true"
                  />
                )}

                {/* Press Ripple Originating at Click Point */}
                {ripples.map((ripple) => (
                  <motion.span
                    key={ripple.id}
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={{ scale: 3.4, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE_OUT_UI }}
                    style={{
                      left: ripple.x - 40,
                      top: ripple.y - 40,
                      width: 80,
                      height: 80,
                    }}
                    className="pointer-events-none absolute rounded-full bg-amber-300/45"
                    aria-hidden="true"
                  />
                ))}

                <span className="relative z-10 flex items-center gap-3">
                  <GooglePlayBadgeIcon className="h-5 w-5 shrink-0 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110" />
                  <span style={{ color: "#ffffff" }}>{playButtonLabel}</span>
                </span>

                {/* Gentle Idle Arrow Nudge + Stronger Hover Slide */}
                <motion.span
                  animate={
                    canAnimateLoop
                      ? { x: [0, 4, 0] }
                      : { x: 0 }
                  }
                  transition={{
                    duration: CTA_BUTTON_TIMINGS.arrowNudgeDurationSec,
                    repeat: Infinity,
                    repeatDelay: 1.4,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 inline-flex items-center"
                >
                  <ChevronRight
                    className="h-4 w-4 text-amber-300 dark:text-white transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </motion.span>
              </a>

              {/* Subtle Animated Pointer / Tap Hint (No text; stops forever on hover/focus/click) */}
              <AnimatePresence>
                {hintActive && !hintDismissed && !shouldReduceMotion && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -4], scale: [0.95, 1, 0.84, 0.95] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.45, times: [0, 0.28, 0.56, 1], ease: EASE_OUT_UI }}
                    className="pointer-events-none absolute -bottom-3 right-6 z-30 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {/* Tap Ripple Ring */}
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: [0.5, 1.8], opacity: [0, 0.65, 0] }}
                      transition={{ duration: 0.85, delay: 0.42, ease: EASE_OUT_UI }}
                      className="absolute -top-1 -left-1 h-7 w-7 rounded-full border border-amber-400 bg-amber-300/20"
                    />
                    <PointerTapIcon className="h-6 w-6 drop-shadow-[0_4px_8px_rgba(120,53,15,0.45)]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        </div>

        {/* Continuous Auto-Advance Progress Line */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-amber-100/70 dark:bg-white/5"
          aria-hidden="true"
        >
          {isAutoPlaying && hasEntered && (
            <motion.div
              key={`progress-${activeApp.id}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: autoSlideIntervalMs / 1000, ease: "linear" }}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 dark:from-[#ff6a00] dark:to-[#ff8c33]"
            />
          )}
        </div>
      </motion.div>

      {/* STEP 2.9: Synchronized Pagination Dots (Fade up last) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={
          hasEntered
            ? { opacity: 1, y: 0 }
            : shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12 }
        }
        transition={{
          duration: 0.4,
          delay: hasEntered ? dotsDelay : 0,
          ease: EASE_OUT_UI,
        }}
        className="mt-4 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Application showcase slides"
      >
        {apps.map((app, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={app.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${app.shortName}`}
              onClick={() => onSelectIndex(index)}
              className={`h-2 rounded-full transition-[width,background-color,box-shadow] duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                isActive
                  ? "w-7 bg-gradient-to-r from-amber-500 to-orange-500 shadow-[0_0_10px_rgba(245,158,11,0.55)]"
                  : "w-2 bg-amber-900/15 dark:bg-white/20 hover:bg-amber-500/45"
              }`}
            />
          );
        })}
      </motion.div>
    </div>
  );
}
