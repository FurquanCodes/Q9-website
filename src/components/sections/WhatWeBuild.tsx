"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import {
  Camera,
  CheckSquare,
  Wrench,
  Sparkles,
  ArrowRight,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

const areas = [
  {
    id: "photography",
    title: "Photography Apps",
    category: "Visual",
    description:
      "Creative camera & photo editors like SLDR and Cam Trace AR built for instant mobile expression.",
    icon: Camera,
    color: "text-[#ea580c] dark:text-[#ff8c1a]",
    iconBg: "bg-orange-500/10 border-orange-500/25",
    accentBar: "from-orange-500 to-amber-500",
    spotlight: "rgba(234, 88, 12, 0.14)",
    tags: ["CameraX", "Metal Shaders", "RAW"],
    previewApps: [
      { name: "SLDR", icon: "/images/apps/sldr.png" },
      { name: "Cam Trace", icon: "/images/apps/cam-trace.png" },
    ],
  },
  {
    id: "productivity",
    title: "Productivity Tools",
    category: "Workflow",
    description:
      "Fast assistants like AI Translator, Docket, and Expense Manager engineered without digital bloat.",
    icon: CheckSquare,
    color: "text-[#d97706] dark:text-[#ff8533]",
    iconBg: "bg-amber-500/10 border-amber-500/25 dark:bg-[#ff6a00]/10 dark:border-[#ff6a00]/25",
    accentBar: "from-[#ff6a00] to-orange-400",
    spotlight: "rgba(255, 106, 0, 0.14)",
    tags: ["Offline SQLite", "OCR Vision", "Private"],
    previewApps: [
      { name: "AI Translator", icon: "/images/apps/ai-translator.png" },
      { name: "Docket", icon: "/images/apps/docket.png" },
    ],
  },
  {
    id: "utilities",
    title: "Daily Utilities",
    category: "Media",
    description:
      "Essential tools like Recoverit, MiPlay 4K, GPS GO, and Files built for genuine native speed.",
    icon: Wrench,
    color: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-500/10 border-emerald-500/25",
    accentBar: "from-emerald-400 to-teal-400",
    spotlight: "rgba(16, 185, 129, 0.14)",
    tags: ["4K Decode", "Deep Scan", "Zero Lag"],
    previewApps: [
      { name: "Recoverit", icon: "/images/apps/recoverit.png" },
      { name: "MiPlay", icon: "/images/apps/miplay.png" },
    ],
  },
  {
    id: "custom",
    title: "Custom Solutions",
    category: "Partner",
    description:
      "Dedicated native mobile apps co-engineered for partners with direct founder access.",
    icon: Sparkles,
    color: "text-sky-600 dark:text-sky-400",
    iconBg: "bg-sky-500/10 border-sky-500/25",
    accentBar: "from-sky-400 to-cyan-300",
    spotlight: "rgba(14, 165, 233, 0.14)",
    tags: ["SwiftUI", "Compose", "Full IP"],
    previewApps: [
      { name: "Flybot", icon: "/images/apps/flybot.png" },
      { name: "Flik Screen", icon: "/images/apps/flik-screen.png" },
    ],
  },
];

const AMBIENT_DOTS = [
  { id: "wd1", left: "8%", top: "22%", size: 5, delay: 0, duration: 5.4 },
  { id: "wd2", left: "92%", top: "26%", size: 6, delay: 0.9, duration: 6.1 },
  { id: "wd3", left: "14%", top: "78%", size: 4, delay: 1.5, duration: 5.8 },
  { id: "wd4", left: "86%", top: "74%", size: 5, delay: 0.4, duration: 6.3 },
];

export function WhatWeBuild() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const isVisible = useInView(sectionRef, { amount: 0.08 });
  const shouldReduceMotion = useHydratedReducedMotion();

  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Gentle automatic spotlight rotation across the 4 compact cards
  useEffect(() => {
    if (!isVisible || isPaused) return;
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % areas.length);
    }, shouldReduceMotion ? 4500 : 3200);
    return () => clearInterval(interval);
  }, [isVisible, isPaused, shouldReduceMotion]);

  return (
    <Section id="what-we-build" variant="default" className="q9-section-perf dark:bg-[#090a0f] py-10 sm:py-16 lg:py-20 relative overflow-hidden">
      {/* Subtle Golden Ambient Glows (Light Mode only) */}
      <div
        className="dark:hidden pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.1)_0%,transparent_70%)] -z-10"
        aria-hidden="true"
      />
      <div
        className="dark:hidden pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.1)_0%,transparent_70%)] -z-10"
        aria-hidden="true"
      />

      {/* Ambient Floating Golden Particles (Light Mode only) */}
      <div className="dark:hidden pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {AMBIENT_DOTS.map((d) => (
          <span
            key={d.id}
            style={
              {
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                "--p-drift-x": "0px",
                "--p-drift-y": "-20px",
                "--p-duration": `${d.duration}s`,
                "--p-delay": `${d.delay}s`,
                animationPlayState:
                  isVisible && !shouldReduceMotion ? "running" : "paused",
              } as React.CSSProperties
            }
            className="q9-particle-float absolute rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-orange-400 shadow-[0_0_10px_rgba(245,158,11,0.65)]"
          />
        ))}
      </div>

      <Container>
        <div
          ref={sectionRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Compact Editorial Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-10">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -22 }}
              animate={isInView ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: shouldReduceMotion ? 0.24 : 0.46, ease: EASE_OUT_UI }}
              className="max-w-2xl text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 dark:border-white/10 bg-amber-50/95 dark:bg-white/[0.05] px-3.5 py-1.5 shadow-xs mb-3.5">
                <Layers className="h-3.5 w-3.5 text-[#d97706] dark:text-[#ff7a00]" />
                <span className="text-[11px] font-bold tracking-widest uppercase text-slate-700 dark:text-zinc-300 font-mono">
                  What We Build
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Practical{" "}
                <span
                  className="bg-gradient-to-r from-[#b45309] via-[#f59e0b] to-[#ea580c] dark:from-[#ff8c33] dark:via-[#ff6a00] dark:to-[#fb923c] bg-clip-text text-transparent"
                  style={{ WebkitTextFillColor: "transparent" }}
                >
                  Mobile Applications
                </span>
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
                Clean, reliable native apps across practical categories — engineered to make everyday life simpler and distraction-free.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 22 }}
              animate={isInView ? { opacity: 1, x: 0 } : undefined}
              transition={{
                duration: shouldReduceMotion ? 0.24 : 0.46,
                delay: shouldReduceMotion ? 0 : 0.14,
                ease: EASE_OUT_UI,
              }}
              className="shrink-0"
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full border border-amber-300/70 dark:border-white/[0.12] bg-white dark:bg-[#121520] px-4 py-2 text-xs font-bold text-slate-800 dark:text-white hover:border-amber-500 dark:hover:border-[#ff7a00]/60 hover:text-[#d97706] dark:hover:text-[#ff8533] shadow-xs transition-[border-color,color,transform] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
              >
                <span>View All 12 Applications</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* 4 Compact, Jewel-Box Animated Cards (Scale-Settle Staggered Fan) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {areas.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeCard === idx;

              return (
                <motion.div
                  key={item.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 20, scale: 0.94 }
                  }
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          scale: 1,
                          y: isActive && !shouldReduceMotion ? -5 : 0,
                        }
                      : undefined
                  }
                  transition={{
                    opacity: {
                      duration: shouldReduceMotion ? 0.24 : 0.44,
                      delay: shouldReduceMotion ? 0 : 0.12 + idx * 0.075,
                      ease: EASE_OUT_UI,
                    },
                    scale: {
                      duration: shouldReduceMotion ? 0.24 : 0.46,
                      delay: shouldReduceMotion ? 0 : 0.12 + idx * 0.075,
                      ease: EASE_OUT_UI,
                    },
                    y: { duration: 0.38, ease: EASE_OUT_UI },
                  }}
                  onMouseEnter={() => setActiveCard(idx)}
                >
                  <SpotlightCard
                    spotlightColor={item.spotlight}
                    className={`h-full rounded-[20px] p-4 sm:p-5 transition-[border-color,box-shadow] duration-300 ${
                      isActive
                        ? "border-amber-400/90 dark:border-[#ff7a00]/55 shadow-[0_14px_34px_-8px_rgba(245,158,11,0.22),0_4px_14px_-4px_rgba(15,23,42,0.08)] dark:shadow-[0_16px_38px_-10px_rgba(0,0,0,0.75),0_0_24px_-8px_rgba(255,106,0,0.2)]"
                        : "border-slate-200/85 dark:border-white/[0.09]"
                    }`}
                  >
                    {/* Animated Top Gradient Bar When Card is Spotlighted */}
                    <motion.div
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scaleX: isActive ? 1 : 0.35,
                      }}
                      transition={{ duration: 0.35, ease: EASE_OUT_UI }}
                      style={{ transformOrigin: "left center" }}
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r ${item.accentBar}`}
                      aria-hidden="true"
                    />

                    {/* Subtle Light Sheen Sweep on Active Card */}
                    {isActive && isVisible && !shouldReduceMotion && (
                      <motion.div
                        key={`sheen-${item.id}`}
                        initial={{ x: "-120%" }}
                        animate={{ x: "220%" }}
                        transition={{ duration: 1.1, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-amber-200/20 dark:via-white/[0.07] to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <div>
                        {/* Compact Top Row: Animated Icon + Category Chip */}
                        <div className="flex items-center justify-between gap-1.5 mb-2.5 sm:mb-3.5">
                          <motion.div
                            animate={
                              isActive && !shouldReduceMotion
                                ? { y: [0, -3, 0], rotate: [0, -4, 0] }
                                : { y: 0, rotate: 0 }
                            }
                            transition={{
                              duration: 2.2,
                              repeat: isActive ? Infinity : 0,
                              ease: "easeInOut",
                            }}
                            className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border shadow-xs ${item.iconBg} ${item.color} transition-transform duration-200 group-hover:scale-110`}
                          >
                            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                          </motion.div>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider truncate transition-colors ${
                              isActive
                                ? "border-amber-300/80 bg-amber-50 text-[#b45309] dark:border-[#ff7a00]/40 dark:bg-[#ff6a00]/12 dark:text-[#ff944d]"
                                : "border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-500 dark:text-zinc-400"
                            }`}
                          >
                            {isActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-[#ff6a00]" />
                            )}
                            <span>{item.category}</span>
                          </span>
                        </div>

                        {/* Compact Title & 3-line Description */}
                        <h3 className="text-sm sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-[#d97706] dark:group-hover:text-[#ff8533] transition-colors">
                          {item.title}
                        </h3>

                        <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>

                        {/* Compact Overlapping App Icons + Names Strip (No Giant Box) */}
                        <div className="mt-3.5 flex items-center gap-2.5">
                          <div className="flex items-center">
                            {item.previewApps.map((app, aIdx) => (
                              <div
                                key={app.name}
                                style={{ zIndex: 10 - aIdx }}
                                className={`relative h-7 w-7 overflow-hidden rounded-lg border-2 border-white dark:border-[#11131d] shadow-xs transition-transform duration-200 group-hover:scale-105 ${
                                  aIdx > 0 ? "-ml-2 group-hover:ml-0.5" : ""
                                }`}
                              >
                                <Image
                                  src={app.icon}
                                  alt={app.name}
                                  width={28}
                                  height={28}
                                  className="object-cover h-full w-full"
                                />
                              </div>
                            ))}
                          </div>
                          <span className="text-[11px] font-semibold text-slate-700 dark:text-zinc-300 truncate">
                            {item.previewApps.map((a) => a.name).join(" • ")}
                          </span>
                        </div>

                        {/* Slim Micro-Tags */}
                        <div className="mt-3 flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200/75 dark:border-white/[0.07] bg-slate-50/80 dark:bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Compact Footer Link */}
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
                        <Link
                          href="/products"
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#d97706] dark:text-[#ff8533] group-hover:gap-2 transition-all"
                        >
                          <span>Explore apps</span>
                          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                        <CheckCircle2
                          className={`h-3.5 w-3.5 transition-colors duration-200 ${
                            isActive ? "text-amber-500 dark:text-[#ff7a00]" : "text-slate-300 dark:text-zinc-700"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Sync Progress Indicator Dots Under Compact Cards */}
          <div className="mt-6 flex items-center justify-center gap-1.5" aria-hidden="true">
            {areas.map((item, idx) => (
              <button
                key={`dot-${item.id}`}
                type="button"
                tabIndex={-1}
                onClick={() => setActiveCard(idx)}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
                  activeCard === idx
                    ? "w-6 bg-gradient-to-r from-amber-500 to-orange-500"
                    : "w-1.5 bg-slate-300 dark:bg-white/20 hover:bg-amber-400/60"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
