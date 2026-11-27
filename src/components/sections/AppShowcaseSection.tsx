"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { productsList, type ProductItem } from "@/content/apps";
import { showcaseContent } from "@/content/showcase";
import { HolographicPhone3DDynamic } from "@/components/sections/showcase/HolographicPhone3DDynamic";
import { AppInfoPanel } from "@/components/sections/showcase/AppInfoPanel";
import { AppSelectorBar } from "@/components/sections/showcase/AppSelectorBar";

/**
 * Tunable Showcase Animation & Behavior Config
 */
export const SHOWCASE_ANIMATION_CONFIG = {
  /** Play scroll entrance timeline once (true) or replay every time it enters viewport (false) */
  animateOnce: true,
  /** Viewport threshold (0..1) before scroll entrance sequence starts */
  viewportThreshold: 0.28,
  /** Enable automatic app cycling */
  autoplay: true,
  /** Autoplay interval in milliseconds (9 seconds per app) */
  autoplayIntervalMs: 9000,
  /** Pause duration after manual click/interaction before resuming autoplay */
  interactionCooldownMs: 2500,
  /** Overall holographic projection & beam intensity (0.4 - 1.4) */
  hologramIntensity: 1,
  /** Scroll-triggered entrance delays (seconds) */
  timeline: {
    badgeDelay: 0,
    headingLine1Delay: 0.06,
    headingLine2Delay: 0.18,
    headingGradientSweepDelay: 0.34,
    headingUnderlineDelay: 0.46,
    taglineDelay: 0.33,
    podiumDelay: 0.3,
    phoneDelay: 0.5,
    beamAndParticlesDelay: 0.8,
    orbitIconsStartDelay: 0.85,
    orbitIconsStagger: 0.1,
    sideCardDelay: 1.0,
    sideCardContentStagger: 0.055,
    controlsAndSliderDelay: 1.4,
  },
} as const;

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

const STAGE_YELLOW_PARTICLES = [
  { id: "sy1", left: "8%", top: "24%", size: 6, delay: 0, duration: 6.2, driftX: 10 },
  { id: "sy2", left: "16%", top: "64%", size: 8, delay: 1.1, duration: 7.0, driftX: -8 },
  { id: "sy3", left: "26%", top: "18%", size: 5, delay: 0.5, duration: 5.8, driftX: 7 },
  { id: "sy4", left: "34%", top: "74%", size: 7, delay: 1.8, duration: 6.6, driftX: -10 },
  { id: "sy5", left: "66%", top: "20%", size: 6, delay: 0.7, duration: 6.4, driftX: 9 },
  { id: "sy6", left: "74%", top: "70%", size: 8, delay: 1.4, duration: 7.2, driftX: -9 },
  { id: "sy7", left: "84%", top: "28%", size: 5, delay: 2.1, duration: 5.9, driftX: 8 },
  { id: "sy8", left: "91%", top: "58%", size: 7, delay: 0.3, duration: 6.8, driftX: -7 },
  { id: "sy9", left: "12%", top: "44%", size: 4, delay: 2.5, duration: 5.5, driftX: 6 },
  { id: "sy10", left: "88%", top: "42%", size: 4, delay: 1.6, duration: 6.0, driftX: -6 },
  { id: "sy11", left: "44%", top: "14%", size: 5, delay: 0.9, duration: 6.3, driftX: 8 },
  { id: "sy12", left: "56%", top: "82%", size: 6, delay: 2.0, duration: 6.7, driftX: -8 },
];

function AndroidVectorIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.523 15.341a.75.75 0 1 1-.001-1.5.75.75 0 0 1 .001 1.5m-11.046 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5m11.404-6.02 1.997-3.46a.416.416 0 1 0-.72-.416l-2.022 3.503a11.9 11.9 0 0 0-10.272 0L4.842 5.445a.416.416 0 1 0-.72.416l1.997 3.46C2.688 11.187.344 14.659 0 18.762h24c-.344-4.103-2.688-7.575-6.119-9.441" />
    </svg>
  );
}

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function AppShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isSectionInView = useInView(sectionRef, {
    once: SHOWCASE_ANIMATION_CONFIG.animateOnce,
    amount: SHOWCASE_ANIMATION_CONFIG.viewportThreshold,
  });
  const isCurrentlyVisible = useInView(sectionRef, { amount: 0.08 });
  const hasEntered = isSectionInView;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot
  );
  const cooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = mounted && Boolean(prefersReducedMotion);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Curated 5 apps: SLDR, Recoverit, MiPlay, Flybot, AI Translator
  const showcaseApps = useMemo<ProductItem[]>(() => {
    const byId = new Map(productsList.map((app) => [app.id, app]));
    return showcaseContent.featuredAppIds
      .map((id) => byId.get(id))
      .filter((app): app is ProductItem => Boolean(app));
  }, []);

  const totalApps = showcaseApps.length;
  const activeApp = showcaseApps[activeIndex] ?? showcaseApps[0];

  const orbitApps = useMemo(() => {
    return [1, 2, 3, 4].map(
      (offset) => showcaseApps[(activeIndex + offset) % totalApps]
    );
  }, [activeIndex, showcaseApps, totalApps]);

  const triggerManualCooldown = useCallback(() => {
    setIsInteracting(true);
    if (cooldownRef.current) clearTimeout(cooldownRef.current);
    cooldownRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, SHOWCASE_ANIMATION_CONFIG.interactionCooldownMs);
  }, []);

  useEffect(() => {
    return () => {
      if (cooldownRef.current) clearTimeout(cooldownRef.current);
    };
  }, []);

  useEffect(() => {
    const handleVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handleSelectIndex = useCallback(
    (index: number) => {
      const normalized = ((index % totalApps) + totalApps) % totalApps;
      setActiveIndex(normalized);
      triggerManualCooldown();
    },
    [totalApps, triggerManualCooldown]
  );

  const handleSelectById = useCallback(
    (id: string) => {
      const foundIdx = showcaseApps.findIndex((app) => app.id === id);
      if (foundIdx !== -1) {
        handleSelectIndex(foundIdx);
      }
    },
    [showcaseApps, handleSelectIndex]
  );

  const handlePrev = useCallback(() => {
    handleSelectIndex(activeIndex - 1);
  }, [activeIndex, handleSelectIndex]);

  const handleNext = useCallback(() => {
    handleSelectIndex(activeIndex + 1);
  }, [activeIndex, handleSelectIndex]);

  const isAutoPlaying =
    SHOWCASE_ANIMATION_CONFIG.autoplay &&
    isCurrentlyVisible &&
    hasEntered &&
    !isInteracting &&
    isTabVisible;

  // Automatic 9-second infinite app & OLED screen cycle (resets cleanly on manual selection)
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % totalApps);
    }, SHOWCASE_ANIMATION_CONFIG.autoplayIntervalMs);

    return () => clearTimeout(timer);
  }, [isAutoPlaying, activeIndex, totalApps]);

  const T = SHOWCASE_ANIMATION_CONFIG.timeline;
  const slideUpDist = isDesktop ? 22 : 16;

  return (
    <section
      ref={sectionRef}
      id="app-showcase"
      aria-label="Q9T Holographic App Showcase"
      className="relative z-10 overflow-hidden border-y border-[#14110D]/[0.08] dark:border-white/[0.07] bg-[#ffffff] dark:bg-[#0c0e15] pt-10 pb-10 sm:pt-15 sm:pb-16 lg:pt-20 lg:pb-22"
    >
      {/* Subtle Pure Golden-Yellow Radial Lighting on Crisp White (Light Mode only) */}
      <div
        className="dark:hidden pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-[520px] w-[960px] bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.14)_0%,rgba(254,240,138,0.06)_45%,transparent_74%)]"
        aria-hidden="true"
      />
      {/* Architectural Cool-Slate + Subtle Brand Orange Stage Vignette (Dark Mode only) */}
      <div
        className="hidden dark:block pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-[520px] w-[960px] bg-[radial-gradient(ellipse_at_center,rgba(30,41,68,0.28)_0%,rgba(255,106,0,0.04)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      {/* Ambient Floating Yellowish Particles Across Showcase Stage (Light Mode only) */}
      <div className="dark:hidden pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {STAGE_YELLOW_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={
              isCurrentlyVisible && !shouldReduceMotion
                ? {
                    y: [0, -28, 0],
                    x: [0, p.driftX, 0],
                    opacity: [0.25, 0.85, 0.25],
                    scale: [0.85, 1.15, 0.85],
                  }
                : { opacity: 0.4 }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-gradient-to-br from-yellow-200 via-yellow-400 to-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.75)]"
          />
        ))}
      </div>

      {/* Sweeping Golden-Yellow Silk Light Waves (Light Mode only) */}
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className="dark:hidden pointer-events-none absolute bottom-0 left-0 right-0 h-32 sm:h-44 w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="q9WaveLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.42" />
            <stop offset="50%" stopColor="#fde047" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="q9WaveRight" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.38" />
            <stop offset="50%" stopColor="#facc15" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 160 C 160 70, 320 220, 560 190 L 560 240 L -40 240 Z"
          fill="url(#q9WaveLeft)"
        />
        <path
          d="M1480 120 C 1280 40, 1080 215, 860 195 L 860 240 L 1480 240 Z"
          fill="url(#q9WaveRight)"
        />
        <path
          d="M-40 130 C 170 48, 350 205, 620 185"
          stroke="#facc15"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        <path
          d="M1480 95 C 1260 25, 1040 195, 800 185"
          stroke="#facc15"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
      </svg>

      {/* STEP 2.9: Outer Desktop Prev/Next Edge Buttons (Fade up last at 1.4s) */}
      <motion.button
        type="button"
        onClick={handlePrev}
        aria-label="Previous featured app"
        initial={{ opacity: 0 }}
        animate={hasEntered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: hasEntered ? T.controlsAndSliderDelay : 0, ease: EASE_OUT_UI }}
        className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 h-11 w-11 items-center justify-center rounded-full border border-amber-200/75 bg-white/95 text-slate-700 hover:border-amber-400 hover:text-[#b45309] dark:border-white/[0.1] dark:bg-[#131622]/95 dark:text-zinc-200 dark:hover:border-[#ff7a00]/60 shadow-[0_8px_24px_-6px_rgba(15,23,42,0.12)] transition-[transform,border-color,color] duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </motion.button>

      <motion.button
        type="button"
        onClick={handleNext}
        aria-label="Next featured app"
        initial={{ opacity: 0 }}
        animate={hasEntered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: hasEntered ? T.controlsAndSliderDelay : 0, ease: EASE_OUT_UI }}
        className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 h-11 w-11 items-center justify-center rounded-full border border-amber-200/75 bg-white/95 text-slate-700 hover:border-amber-400 hover:text-[#b45309] dark:border-white/[0.1] dark:bg-[#131622]/95 dark:text-zinc-200 dark:hover:border-[#ff7a00]/60 shadow-[0_8px_24px_-6px_rgba(15,23,42,0.12)] transition-[transform,border-color,color] duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </motion.button>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* STEP 2.1 - 2.3: Left Editorial Column */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* 1. Badge "Q9T Android Apps": fade + slide up (0s) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: slideUpDist }}
              animate={
                hasEntered
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: slideUpDist }
              }
              transition={{ duration: 0.4, delay: hasEntered ? T.badgeDelay : 0, ease: EASE_OUT_UI }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-white/96 dark:border-white/[0.1] dark:bg-[#131622] px-3.5 py-1.5 shadow-[0_4px_14px_-4px_rgba(180,83,9,0.14)]"
            >
              <AndroidVectorIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-bold tracking-wide text-slate-700 dark:text-zinc-200">
                {showcaseContent.badgeLabel}
              </span>
            </motion.div>

            {/* 2. Masked Two-Line Heading ("Explore Our" then "Apps") */}
            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.08] text-slate-900 dark:text-white">
              {/* Line 1 inside overflow-hidden mask */}
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: "105%" }}
                  animate={
                    hasEntered
                      ? { opacity: 1, y: "0%" }
                      : shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: "105%" }
                  }
                  transition={{
                    duration: 0.48,
                    delay: hasEntered ? T.headingLine1Delay : 0,
                    ease: EASE_OUT_UI,
                  }}
                >
                  {showcaseContent.headingLead}
                </motion.span>
              </span>

              {/* Line 2 inside overflow-hidden mask + sweeping gradient fill + self-drawing underline */}
              <span className="relative inline-block mt-0.5">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="relative inline-block"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: "105%" }}
                    animate={
                      hasEntered
                        ? { opacity: 1, y: "0%" }
                        : shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: "105%" }
                    }
                    transition={{
                      duration: 0.48,
                      delay: hasEntered ? T.headingLine2Delay : 0,
                      ease: EASE_OUT_UI,
                    }}
                  >
                    {/* Base text */}
                    <span className="text-slate-900 dark:text-white">
                      {showcaseContent.headingAccent}
                    </span>
                    {/* Sweeping Golden-Amber Gradient Overlay */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ clipPath: "inset(0 100% 0 0)" }}
                      animate={
                        hasEntered
                          ? { clipPath: "inset(0 0% 0 0)" }
                          : { clipPath: "inset(0 100% 0 0)" }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.2 : 0.55,
                        delay: hasEntered ? T.headingGradientSweepDelay : 0,
                        ease: EASE_OUT_UI,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-[#b45309] via-[#f59e0b] to-[#ea580c] dark:from-[#ff8c33] dark:via-[#ff6a00] dark:to-[#fb923c] bg-clip-text text-transparent"
                      style={{ WebkitTextFillColor: "transparent" }}
                    >
                      {showcaseContent.headingAccent}
                    </motion.span>
                  </motion.span>
                </span>

                {/* Self-Drawing Underline Stroke Left-to-Right */}
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  className="mt-0.5 h-2.5 w-36 sm:w-44 mx-auto lg:mx-0"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="appsUnderline" x1="0" y1="0" x2="180" y2="0">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#ea580c" stopOpacity="0.35" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M3 10C48 3 118 2 177 8"
                    stroke="url(#appsUnderline)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      hasEntered
                        ? { pathLength: 1, opacity: 1 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={{
                      pathLength: {
                        duration: shouldReduceMotion ? 0.2 : 0.55,
                        delay: hasEntered ? T.headingUnderlineDelay : 0,
                        ease: EASE_OUT_UI,
                      },
                      opacity: {
                        duration: 0.15,
                        delay: hasEntered ? T.headingUnderlineDelay : 0,
                      },
                    }}
                  />
                </svg>
              </span>
            </h2>

            {/* 3. Tagline "Innovative. Useful. Made for You.": fade + slide up, 0.15s after heading */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: slideUpDist }}
              animate={
                hasEntered
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: slideUpDist }
              }
              transition={{
                duration: 0.45,
                delay: hasEntered ? T.taglineDelay : 0,
                ease: EASE_OUT_UI,
              }}
              className="mt-3 text-base sm:text-lg font-medium text-slate-600 dark:text-zinc-300 max-w-xs"
            >
              {showcaseContent.subtitle}
            </motion.p>
          </div>

          {/* STEP 2.4 - 2.7: Center Interactive 360° 3D Flagship Android Phone, Hologram Podium & Orbiting Icons */}
          <div className="lg:col-span-5 mt-3 sm:mt-4 lg:mt-0 flex justify-center">
            <HolographicPhone3DDynamic
              apps={showcaseApps}
              activeApp={activeApp}
              orbitApps={orbitApps}
              isVisible={isCurrentlyVisible}
              hasEntered={hasEntered}
              onSelectAppById={handleSelectById}
              onDragChange={(dragging) => {
                setIsInteracting(dragging);
                if (!dragging) triggerManualCooldown();
              }}
            />
          </div>

          {/* STEP 2.8 & STEP 3: Right Frosted Glass Info Card + Play Store Button */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <AppInfoPanel
              activeApp={activeApp}
              apps={showcaseApps}
              activeIndex={activeIndex}
              playButtonLabel={showcaseContent.playButtonLabel}
              autoSlideIntervalMs={SHOWCASE_ANIMATION_CONFIG.autoplayIntervalMs}
              isAutoPlaying={isAutoPlaying}
              isVisible={isCurrentlyVisible}
              hasEntered={hasEntered}
              isDesktop={isDesktop}
              sideCardDelay={T.sideCardDelay}
              sideCardStagger={T.sideCardContentStagger}
              dotsDelay={T.controlsAndSliderDelay}
              onSelectIndex={handleSelectIndex}
            />
          </div>
        </div>

        {/* STEP 2.9 & STEP 4: Bottom Horizontal Gliding App Selector */}
        <div className="mt-6 sm:mt-10">
          <AppSelectorBar
            apps={showcaseApps}
            activeIndex={activeIndex}
            hasEntered={hasEntered}
            isVisible={isCurrentlyVisible}
            entranceDelay={T.controlsAndSliderDelay}
            onSelectIndex={handleSelectIndex}
            onPrev={handlePrev}
            onNext={handleNext}
            onInteractionStart={() => setIsInteracting(true)}
            onInteractionEnd={triggerManualCooldown}
          />
        </div>
      </Container>
    </section>
  );
}
