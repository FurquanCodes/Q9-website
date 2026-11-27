"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, Smartphone, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { GooglePlayIcon } from "@/components/ui/GooglePlayIcon";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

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
          priority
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
          {/* 1. Studio Badge */}
          <div
            style={{ animationDelay: "100ms" }}
            className="q9-hero-pill inline-flex items-center gap-2 rounded-full border border-[#14110D]/[0.1] bg-white/97 dark:border-amber-500/30 dark:bg-[#13151f]/95 px-4 py-1.5 shadow-[0_1px_2px_rgba(20,17,13,0.05),0_6px_18px_-6px_rgba(20,17,13,0.08)]"
          >
            <span className="relative flex h-2 w-2">
              {isHeroVisible && !shouldReduceMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ea580c] opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ea580c]" />
            </span>
            <span className="text-[11px] font-bold tracking-widest uppercase text-slate-800 dark:text-zinc-200 font-mono">
              {hero.eyebrow}
            </span>
            <span className="h-3 w-px bg-[#14110D]/15 dark:bg-white/20" />
            <span className="text-[11px] font-semibold text-[#b45309] dark:text-[#fbbf24]">
              Simpler Tomorrow
            </span>
          </div>

          {/* 2. Monumental 2-Line Stacked Display Headline */}
          <h1
            className="mt-6 sm:mt-7 text-[36px] sm:text-6xl md:text-7xl lg:text-[80px] font-black tracking-[-0.038em] leading-[1.04] text-[#0f172a] dark:text-white max-w-5xl"
            style={{
              fontFamily: "var(--font-sora), var(--font-dm-sans), sans-serif",
            }}
          >
            <span className="block overflow-hidden pb-1">
              <span
                style={{ animationDelay: "180ms", animationDuration: "560ms" }}
                className="q9-hero-curtain block"
              >
                Great People
              </span>
            </span>
            <span className="block overflow-hidden pb-2 mt-0.5 sm:mt-1">
              <span
                style={{ animationDelay: "290ms", animationDuration: "580ms" }}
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
                aria-label="Explore Q9 Technologies apps on Google Play Store"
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
