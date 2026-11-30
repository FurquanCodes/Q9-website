"use client";

import React, { memo, useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Smartphone, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { GooglePlayIcon } from "@/components/ui/GooglePlayIcon";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

interface PinnedStudioNoteProps {
  eyebrow: string;
  isHeroVisible: boolean;
  shouldReduceMotion: boolean;
}

/**
 * Tactile pinned studio sticky note with continuous harmonic breeze physics,
 * physics-linked wall shadows, seated pushpin, folded paper corner, and
 * underdamped spring hover/tap response.
 */
const PinnedStudioNote = memo(function PinnedStudioNote({
  eyebrow,
  isHeroVisible,
  shouldReduceMotion,
}: PinnedStudioNoteProps) {
  const noteRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const pointerRef = useRef({ nx: 0, ny: 0 });
  const impulseRef = useRef(0);
  const clockRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  const targetZ = useMotionValue(shouldReduceMotion ? 0 : -1.2);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const targetScale = useMotionValue(1);

  const springZ = useSpring(targetZ, { stiffness: 130, damping: 9.5, mass: 0.9 });
  const springX = useSpring(targetX, { stiffness: 150, damping: 12, mass: 0.85 });
  const springY = useSpring(targetY, { stiffness: 160, damping: 14, mass: 0.8 });
  const springScale = useSpring(targetScale, { stiffness: 220, damping: 16, mass: 0.7 });

  const shadowY = useTransform(springX, [0, 22], [9, 28]);
  const shadowX = useTransform(springZ, [-7, 7], [9, -3]);
  const shadowScaleX = useTransform(springX, [0, 22], [0.99, 1.09]);
  const shadowScaleY = useTransform(springX, [0, 22], [0.98, 1.14]);
  const shadowOpacity = useTransform(springX, [0, 22], [0.62, 0.9]);

  useAnimationFrame((_, delta) => {
    if (!isHeroVisible || shouldReduceMotion) return;

    const dtSec = Math.min(delta, 50) / 1000;
    clockRef.current += dtSec;

    if (Math.abs(impulseRef.current) > 0.01) {
      impulseRef.current *= Math.pow(0.08, dtSec);
    } else {
      impulseRef.current = 0;
    }

    const t = clockRef.current;

    if (isHoveredRef.current) {
      const { nx, ny } = pointerRef.current;
      targetScale.set(1.055);
      targetZ.set(-nx * 5.2 + 1.3 + Math.sin(t * 1.1) * 0.35 + impulseRef.current);
      targetX.set(14 + ny * 7.5 + Math.sin(t * 1.5) * 0.6);
      targetY.set(nx * 7.5);
      return;
    }

    targetScale.set(1);
    const idleZ =
      Math.sin(t * 0.9) * 1.35 + Math.sin(t * 1.48 + 1.2) * 0.55 - 0.85;
    const idleX =
      (Math.sin(t * 1.15 + 0.4) * 0.5 + 0.5) * 4.5 +
      (Math.sin(t * 2.05) * 0.5 + 0.5) * 1.6;
    const idleY = Math.sin(t * 0.75 + 0.6) * 0.9;

    targetZ.set(idleZ + impulseRef.current);
    targetX.set(idleX);
    targetY.set(idleY);
  });

  const handlePointerEnter = useCallback(() => {
    isHoveredRef.current = true;
    setIsHovered(true);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !noteRef.current) return;
      const rect = noteRef.current.getBoundingClientRect();
      const rawNx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const rawNy = (e.clientY - rect.top) / Math.max(1, rect.height);
      pointerRef.current = {
        nx: Math.max(-1, Math.min(1, rawNx)),
        ny: Math.max(0, Math.min(1, rawNy)),
      };
      noteRef.current.style.setProperty("--note-gx", `${e.clientX - rect.left}px`);
      noteRef.current.style.setProperty("--note-gy", `${e.clientY - rect.top}px`);
    },
    [shouldReduceMotion]
  );

  const handlePointerLeave = useCallback(() => {
    isHoveredRef.current = false;
    setIsHovered(false);
    pointerRef.current = { nx: 0, ny: 0 };
  }, []);

  const handlePointerDown = useCallback(() => {
    if (shouldReduceMotion) return;
    impulseRef.current = pointerRef.current.nx >= 0 ? -7 : 7;
  }, [shouldReduceMotion]);

  return (
    <div
      style={{ animationDelay: "100ms", perspective: "580px" }}
      className="q9-hero-pill relative inline-block pt-1.5 select-none"
    >
      {/* Dynamic Wall Shadow Layer Linked to Paper Physics */}
      <motion.div
        aria-hidden="true"
        style={{
          transformOrigin: "50% 15px",
          x: shouldReduceMotion ? 3 : shadowX,
          y: shouldReduceMotion ? 9 : shadowY,
          rotateZ: shouldReduceMotion ? 0 : springZ,
          scaleX: shouldReduceMotion ? 0.99 : shadowScaleX,
          scaleY: shouldReduceMotion ? 0.98 : shadowScaleY,
          opacity: shouldReduceMotion ? 0.62 : shadowOpacity,
        }}
        className="pointer-events-none absolute inset-x-1 top-3 bottom-0 z-0"
      >
        <div className="h-full w-full rounded-bl-[4px] rounded-br-[20px] bg-[linear-gradient(168deg,rgba(20,14,8,0.06)_0%,rgba(44,28,12,0.34)_48%,rgba(28,17,6,0.56)_100%)] dark:bg-[linear-gradient(168deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.68)_50%,rgba(0,0,0,0.92)_100%)] blur-[10px]" />
        <div className="absolute -bottom-2 -right-0.5 h-7 w-28 rotate-[4deg] rounded-full bg-[#2b1808]/45 dark:bg-black/85 blur-[8px]" />
        <div className="absolute -bottom-1 left-2 h-4 w-24 -rotate-[1.5deg] rounded-full bg-[#2b1808]/26 dark:bg-black/65 blur-[6px]" />
      </motion.div>

      {/* Fixed Wall-Anchored Pushpin ("Keel") Seated Inside Top Paper Margin */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[11px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
      >
        {/* Pinhole Dimple */}
        <span className="absolute top-[10px] left-1/2 -translate-x-1/2 h-[3.5px] w-[3.5px] rounded-full bg-[#3f1d0b]/75 dark:bg-black/90" />
        {/* Tiny Brushed-Steel Needle Collar */}
        <span className="absolute top-[9px] left-1/2 -translate-x-1/2 h-[3px] w-[2px] bg-gradient-to-b from-zinc-300 to-zinc-600" />
        {/* Tight Contact Shadow Under Pinhead */}
        <span className="absolute top-[7px] left-[3px] h-[7px] w-[9px] rotate-[24deg] rounded-full bg-[#2b1506]/40 dark:bg-black/80 blur-[1px]" />
        {/* Angled Directional Pin Cast Shadow onto Paper */}
        <span className="absolute top-[5px] left-[6px] h-[11px] w-[17px] rotate-[30deg] rounded-full bg-[#3d2109]/38 dark:bg-black/75 blur-[2.5px]" />
        {/* 3D Glossy Burnt-Orange Enamel Pinhead */}
        <span
          className={`relative h-[14px] w-[14px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fed7aa_0%,#f97316_38%,#c2410c_78%,#7c2d12_100%)] ring-1 ring-[#7c2d12]/45 transition-shadow duration-300 ${
            isHovered
              ? "shadow-[0_3px_7px_rgba(234,88,12,0.45),inset_0_1px_1.5px_rgba(255,255,255,0.75)]"
              : "shadow-[0_2px_4px_rgba(0,0,0,0.38),inset_0_1px_1px_rgba(255,255,255,0.55)]"
          }`}
        >
          <span className="absolute top-[2px] left-[3px] h-[3.5px] w-[3.5px] rounded-full bg-white/85" />
        </span>
      </span>

      {/* Interactive Swinging Paper Body */}
      <motion.div
        ref={noteRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        style={{
          transformOrigin: "50% 17px",
          transformStyle: "preserve-3d",
          rotateZ: shouldReduceMotion ? 0 : springZ,
          rotateX: shouldReduceMotion ? 0 : springX,
          rotateY: shouldReduceMotion ? 0 : springY,
          scale: shouldReduceMotion ? 1 : springScale,
        }}
        className="group relative z-10 cursor-pointer [filter:drop-shadow(0_2px_3px_rgba(38,24,10,0.18))_drop-shadow(3px_7px_9px_rgba(38,24,10,0.20))] dark:[filter:drop-shadow(0_3px_5px_rgba(0,0,0,0.55))_drop-shadow(4px_10px_14px_rgba(0,0,0,0.75))]"
      >
        {/* Main Paper Sheet (Clipped Bottom-Right Corner for True Curl) */}
        <div
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%)",
          }}
          className="relative inline-flex flex-col items-start text-left bg-[linear-gradient(155deg,#FFFBE9_0%,#FEF0CA_52%,#FCE3A6_86%,#F6D487_100%)] dark:bg-[linear-gradient(155deg,#232736_0%,#1A1E2B_58%,#131620_100%)] px-5 pt-7 pb-4 sm:px-6 sm:pt-7.5 sm:pb-4.5 ring-1 ring-inset ring-[#C9963B]/45 dark:ring-amber-400/20 group-hover:ring-[#ea580c]/55 dark:group-hover:ring-amber-400/45 transition-[box-shadow,ring-color] duration-300 shadow-[0_1px_2px_rgba(20,17,13,0.12)]"
        >
          {/* Matte Paper-Fiber Grain Texture */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] dark:opacity-[0.07] mix-blend-multiply dark:mix-blend-overlay"
          >
            <filter id="q9PaperGrain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#q9PaperGrain)" />
          </svg>

          {/* Delicate Top-Edge Paper Thickness Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/80 dark:bg-white/15"
          />

          {/* Subtle Top Adhesive-Strip Tint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#b45309]/[0.055] dark:from-white/[0.04] to-transparent"
          />

          {/* Cursor-Following Warm Studio Paper Illumination */}
          <span
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(150px circle at var(--note-gx, 50%) var(--note-gy, 40%), rgba(255, 255, 255, 0.72), rgba(251, 191, 36, 0.14) 55%, transparent 78%)",
            }}
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 dark:opacity-0 dark:group-hover:opacity-25"
          />

          {/* Handwritten Note Copy */}
          <span
            className="relative z-10 text-[19px] sm:text-[21px] font-bold leading-none tracking-[0.01em] text-[#1e293b] dark:text-[#f8fafc]"
            style={{ fontFamily: "var(--font-caveat), cursive" }}
          >
            {eyebrow}
          </span>

          <span className="relative z-10 mt-1.5 pl-3 sm:pl-4 inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-3 group-hover:w-5 transition-[width,background-color] duration-300 ease-out rounded-full bg-[#ea580c] group-hover:bg-[#f97316] dark:bg-[#fbbf24]"
            />
            <span
              className="text-[16px] sm:text-[17px] font-semibold leading-none text-[#c2410c] group-hover:text-[#ea580c] dark:text-[#fbbf24] dark:group-hover:text-[#fde047] transition-colors duration-250"
              style={{ fontFamily: "var(--font-caveat), cursive" }}
            >
              Simpler Tomorrow
            </span>
          </span>
        </div>

        {/* Seamless SVG Curled Bottom-Right Paper Corner Flap */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 right-0 origin-top-left transition-transform duration-300 ease-out ${
            isHovered && !shouldReduceMotion
              ? "scale-[1.28] -translate-x-[1px] -translate-y-[1px]"
              : "scale-100"
          }`}
        >
          <defs>
            <linearGradient id="q9CornerCurlLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D7A144" />
              <stop offset="48%" stopColor="#FFFDF4" />
              <stop offset="100%" stopColor="#F5D38A" />
            </linearGradient>
            <linearGradient id="q9CornerCurlDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E111A" />
              <stop offset="50%" stopColor="#353C54" />
              <stop offset="100%" stopColor="#202536" />
            </linearGradient>
          </defs>
          {/* Soft Inward Crease Shadow */}
          <path
            d="M 3 22 C 4.5 14 4.5 9 5 4.5 C 9 4.5 14 4.5 22 3 L 22 4 C 15 5.5 10 5.5 6 5.5 C 5.5 10 5.5 15 4 22 Z"
            className="fill-[#5C3612]/20 dark:fill-black/55"
          />
          {/* Curled-Back Paper Flap (Light) */}
          <path
            d="M 4 22 L 22 4 C 15 5.5 10 5.5 6 5.5 C 5.5 10 5.5 15 4 22 Z"
            fill="url(#q9CornerCurlLight)"
            className="dark:hidden"
          />
          {/* Curled-Back Paper Flap (Dark) */}
          <path
            d="M 4 22 L 22 4 C 15 5.5 10 5.5 6 5.5 C 5.5 10 5.5 15 4 22 Z"
            fill="url(#q9CornerCurlDark)"
            className="hidden dark:block"
          />
        </svg>
      </motion.div>
    </div>
  );
});

export function Hero() {
  const { hero } = homeContent;
  const heroRef = useRef<HTMLElement>(null);
  const isHeroVisible = useInView(heroRef, { amount: 0.05 });
  const shouldReduceMotion = useHydratedReducedMotion();

  const studioStats = [
    {
      value: "12+",
      label: "Published Apps",
      sublabel: "Android & iOS",
      icon: Smartphone,
    },
    {
      value: "100%",
      label: "In-House Team",
      sublabel: "Zero Outsourcing",
      icon: Users,
    },
  ];

  return (
    <section ref={heroRef} className="relative z-10 overflow-hidden bg-[#FFFDF9] dark:bg-[#090a0f] pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20">
      {/* Studio Backdrop: Top-Down Light Studio (Light) / Hardware Studio (Dark) */}
      <div
        style={{ animationDelay: "0ms" }}
        className="q9-hero-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        {/* Light Mode Studio Hardware & Veils */}
        <Image
          src={hero.backgroundLight}
          alt=""
          fill
          priority
          sizes="100vw"
          className="block dark:hidden object-cover object-center select-none"
        />
        <div
          className="dark:hidden absolute inset-0"
          style={{
            background:
              "radial-gradient(48% 60% at 50% 48%, rgba(255, 253, 249, 0.58) 0%, rgba(255, 253, 249, 0.22) 62%, rgba(255, 253, 249, 0) 100%)",
          }}
        />
        <div className="dark:hidden absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-[#FFFDF9]/90 via-[#FFFDF9]/42 to-transparent" />
        <div className="dark:hidden absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-[#FBFAF8] via-[#FBFAF8]/82 to-transparent" />

        {/* Dark Mode Studio Hardware & Veil (Preserved 100%) */}
        <Image
          src={hero.backgroundDark}
          alt=""
          fill
          loading="eager"
          fetchPriority="low"
          sizes="100vw"
          className="hidden dark:block object-cover object-center select-none"
        />
        <div
          className="hidden dark:block absolute inset-0"
          style={{
            background:
              "radial-gradient(56% 64% at 50% 48%, rgba(9, 10, 15, 0.42) 0%, rgba(9, 10, 15, 0.14) 58%, rgba(9, 10, 15, 0) 100%)",
          }}
        />
        <div className="hidden dark:block absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-[#090a0f]/90 via-[#090a0f]/45 to-transparent" />
        <div className="hidden dark:block absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/70 to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* 1. Pinned Studio Sticky Note */}
          <PinnedStudioNote
            eyebrow={hero.eyebrow}
            isHeroVisible={isHeroVisible}
            shouldReduceMotion={shouldReduceMotion}
          />

          {/* 2. Monumental 2-Line Stacked Display Headline */}
          <h1
            className="mt-6 sm:mt-7 text-[36px] sm:text-6xl md:text-7xl lg:text-[80px] font-black tracking-[-0.038em] leading-[1.04] text-[#0f172a] dark:text-white max-w-5xl"
            style={{
              fontFamily: "var(--font-sora), var(--font-dm-sans), sans-serif",
            }}
          >
            <span className="block overflow-hidden pb-1">
              <span
                style={{ animationDelay: "60ms", animationDuration: "480ms" }}
                className="q9-hero-curtain block"
              >
                Great People
              </span>
            </span>
            <span className="block overflow-hidden pb-2 mt-0.5 sm:mt-1">
              <span
                style={{ animationDelay: "140ms", animationDuration: "500ms" }}
                className="q9-hero-curtain block"
              >
                Building{" "}
                <span className="relative inline-block">
                  <span
                    className="bg-gradient-to-r from-[#b45309] via-[#f59e0b] to-[#ea580c] bg-clip-text text-transparent"
                    style={{ WebkitTextFillColor: "transparent" }}
                  >
                    Useful Apps
                  </span>
                  <svg
                    viewBox="0 0 220 12"
                    fill="none"
                    className="mt-1 h-2.5 sm:h-3 w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="heroUnderlineGrad" x1="0" y1="0" x2="220" y2="0">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#ea580c" stopOpacity="0.25" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M3 9C65 2 145 2 217 8"
                      stroke="url(#heroUnderlineGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        pathLength: {
                          duration: shouldReduceMotion ? 0.4 : 0.56,
                          delay: shouldReduceMotion ? 0.46 : 0.54,
                          ease: EASE_OUT_UI,
                        },
                        opacity: {
                          duration: 0.2,
                          delay: shouldReduceMotion ? 0.46 : 0.54,
                        },
                      }}
                    />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          {/* 3. Editorial Intro Copy */}
          <p
            style={{ animationDelay: "410ms", animationDuration: "480ms" }}
            className="q9-hero-rise mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg lg:text-[20px] leading-[1.6] text-slate-600 dark:text-zinc-300 font-normal"
          >
            {hero.introParagraph}
          </p>

          {/* 4. Action Buttons with Two-Step Cascade & Subtle Shimmer Sweep */}
          <div className="mt-8 sm:mt-9 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
            <div style={{ animationDelay: "490ms" }} className="q9-hero-cta inline-flex">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="group justify-center px-4 sm:px-7 text-[13px] sm:text-base transition-[transform,box-shadow] duration-200 active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
              >
                {isHeroVisible && !shouldReduceMotion && (
                  <motion.span
                    animate={{ x: ["-130%", "230%"] }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 3.2, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{hero.primaryCta}</span>
                <ArrowRight className="relative z-10 ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </div>
            <div style={{ animationDelay: "550ms" }} className="q9-hero-cta inline-flex">
              <Button
                href={site.playStore}
                isExternal
                aria-label="Explore our apps on Google Play Store"
                variant="secondary"
                size="lg"
                className="group justify-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-6 text-[13px] sm:text-base bg-white dark:bg-[#151720] text-[#0f172a] dark:text-white border border-[#14110D]/[0.13] dark:border-white/[0.15] hover:bg-[#FAF8F4] dark:hover:bg-white/[0.08] hover:border-[#14110D]/[0.26] dark:hover:border-amber-400/55 hover:text-[#0f172a] dark:hover:text-white shadow-[0_1px_2px_rgba(20,17,13,0.06),0_8px_20px_-8px_rgba(20,17,13,0.12)] dark:shadow-none transition-[transform,background-color,border-color,box-shadow] duration-200 active:scale-[0.98] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
              >
                <GooglePlayIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110" />
                <span>{hero.secondaryCta}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-zinc-400 transition-transform duration-200 group-hover:text-[#ea580c] dark:group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          {/* 5. Wide Studio Metric Dock with Animated Top Hairline */}
          <div
            style={{ animationDelay: "620ms", animationDuration: "520ms" }}
            className="q9-hero-rise mt-10 sm:mt-12 w-full max-w-xl"
          >
            <div className="relative overflow-hidden grid grid-cols-2 divide-x divide-[#14110D]/[0.08] dark:divide-white/10 p-2.5 sm:p-3.5 rounded-2xl border border-[#14110D]/[0.1] dark:border-white/[0.12] ring-1 ring-inset ring-white/85 dark:ring-white/[0.04] bg-white/98 dark:bg-[#12141c]/95 shadow-[0_1px_2px_rgba(20,17,13,0.05),0_14px_34px_-10px_rgba(20,17,13,0.1),0_4px_14px_-4px_rgba(245,158,11,0.1)]">
              <div
                style={{ animationDelay: "740ms" }}
                className="q9-hero-hairline pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent"
                aria-hidden="true"
              />
              {studioStats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    style={{ animationDelay: `${680 + idx * 70}ms`, animationDuration: "420ms" }}
                    className="q9-hero-rise group flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3.5 p-2 sm:p-2.5 text-center sm:text-left"
                  >
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/25 text-[#d97706] dark:text-[#fbbf24] shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </div>
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline items-center justify-center sm:justify-start gap-0.5 sm:gap-1.5">
                        <span className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white font-mono leading-none">
                          {stat.value}
                        </span>
                        <span className="text-xs sm:text-[15px] font-bold text-slate-800 dark:text-zinc-200 leading-tight">
                          {stat.label}
                        </span>
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400 font-medium hidden sm:block mt-0.5">
                        {stat.sublabel}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
