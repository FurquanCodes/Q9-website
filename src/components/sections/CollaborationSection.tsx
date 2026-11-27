"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { MessageSquare, ShieldCheck, HeartHandshake, ArrowRight, Handshake } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

const principles = [
  {
    step: "01",
    title: "Direct Collaboration",
    badge: "Direct Founder Access",
    description:
      "We work directly alongside your team with transparent communication, frequent sprint updates, and clear milestones. Zero account managers in between.",
    icon: MessageSquare,
    iconBg: "bg-orange-500/10 border-orange-500/25 text-[#ea580c] dark:text-[#ff8c1a]",
    spotlight: "rgba(234, 88, 12, 0.12)",
    features: ["Weekly builds & demos", "Shared Slack/WhatsApp channel", "Transparent issue tracking"],
  },
  {
    step: "02",
    title: "Full Code Ownership",
    badge: "100% IP Handover",
    description:
      "You retain complete ownership of your intellectual property, Git repositories, native design assets, and backend architecture blueprints from day one.",
    icon: ShieldCheck,
    iconBg: "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400",
    spotlight: "rgba(16, 185, 129, 0.12)",
    features: ["Clean Git commit history", "Zero proprietary lock-in", "Complete documentation"],
  },
  {
    step: "03",
    title: "Ongoing Support",
    badge: "Long-Term Partnership",
    description:
      "We help launch your applications smoothly to the App Store and Google Play, staying available for post-launch OS updates, security patches, and performance tuning.",
    icon: HeartHandshake,
    iconBg: "bg-amber-500/10 border-amber-500/25 text-[#d97706] dark:bg-[#ff6a00]/10 dark:border-[#ff6a00]/25 dark:text-[#ff8533]",
    spotlight: "rgba(255, 106, 0, 0.12)",
    features: ["Annual iOS & Android updates", "Crash monitoring support", "Scalable backend maintenance"],
  },
];

export function CollaborationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const isVisible = useInView(sectionRef, { amount: 0.05 });
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <Section variant="default" className="q9-section-perf dark:bg-[#090a0f] py-10 sm:py-16 lg:py-22 relative overflow-hidden">
      <Container>
        <div ref={sectionRef}>
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-12 lg:mb-14">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, ease: EASE_OUT_UI }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 dark:border-white/10 bg-amber-50/90 dark:bg-white/[0.05] px-3.5 py-1.5 shadow-xs mb-4"
            >
              <Handshake className="h-3.5 w-3.5 text-[#d97706] dark:text-[#ff7a00]" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-slate-700 dark:text-zinc-300 font-mono">
                Partnership & Co-Development
              </span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={isInView ? { opacity: 1, y: "0%" } : undefined}
                transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT_UI }}
              >
                Working{" "}
                <span
                  className="bg-gradient-to-r from-[#b45309] via-[#f59e0b] to-[#ea580c] dark:from-[#ff8c33] dark:via-[#ff6a00] dark:to-[#fb923c] bg-clip-text text-transparent"
                  style={{ WebkitTextFillColor: "transparent" }}
                >
                  Together
                </span>
              </motion.span>
            </h2>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT_UI }}
              className="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed"
            >
              We partner with businesses and founders to turn ideas into reliable, practical mobile software with engineering rigor and complete transparency.
            </motion.p>
          </div>

          {/* Connected 3-Step Pipeline */}
          <div className="relative">
            {/* Animated Golden Connector Line Across Desktop Columns */}
            <div
              className="pointer-events-none hidden md:block absolute top-14 inset-x-16 h-[2px] bg-slate-200/70 dark:bg-white/10 overflow-hidden z-0"
              aria-hidden="true"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT_UI }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 dark:from-white/10 dark:via-[#ff6a00]/70 dark:to-white/10"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {principles.map((item, idx) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -28, scale: 0.97 }
                    }
                    animate={isInView ? { opacity: 1, x: 0, scale: 1 } : undefined}
                    transition={{
                      duration: shouldReduceMotion ? 0.24 : 0.48,
                      delay: shouldReduceMotion ? 0 : 0.14 + idx * 0.1,
                      ease: EASE_OUT_UI,
                    }}
                  >
                    <SpotlightCard spotlightColor={item.spotlight} className="h-full p-4 sm:p-7">
                      {/* Subtle Number Watermark */}
                      <div
                        className="pointer-events-none absolute top-3 right-5 text-6xl sm:text-7xl font-mono font-black text-slate-900/[0.04] dark:text-white/[0.04] select-none transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      >
                        {item.step}
                      </div>

                      <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex items-center justify-between mb-5">
                            <div
                              className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-xs ${item.iconBg} transition-transform duration-300 group-hover:scale-110`}
                            >
                              <Icon className="h-6 w-6" />
                            </div>
                            <span className="rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                              {item.badge}
                            </span>
                          </div>

                          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-[#d97706] dark:group-hover:text-[#ff8533] transition-colors">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-5 space-y-2 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                          {item.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-300"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-[#ff6a00]" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Collaborative Callout Banner */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{
              duration: shouldReduceMotion ? 0.24 : 0.48,
              delay: shouldReduceMotion ? 0 : 0.34,
              ease: EASE_OUT_UI,
            }}
            className="mt-12 sm:mt-16 relative overflow-hidden p-6 sm:p-10 rounded-[28px] border border-amber-200/75 dark:border-white/[0.1] bg-gradient-to-r from-amber-50/40 via-white to-amber-50/40 dark:bg-[#121520] dark:from-[#141826] dark:via-[#121520] dark:to-[#10131d] shadow-[0_18px_45px_-12px_rgba(15,23,42,0.08)] dark:shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
          >
            <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 dark:via-[#ff6a00]/65 to-transparent" />
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#d97706] dark:text-[#ff8533] mb-1">
                Direct Engineering Partnership
              </div>
              <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Have a mobile project or idea?
              </h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400 max-w-xl">
                Reach out directly to discuss your technical requirements, architecture roadmap, and sprint timelines.
              </p>
            </div>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="relative overflow-hidden shrink-0 group shadow-[0_10px_28px_rgba(234,88,12,0.35)] hover:shadow-[0_14px_34px_rgba(234,88,12,0.5)] transition-[transform,box-shadow] duration-200 active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
            >
              {isVisible && !shouldReduceMotion && (
                <motion.span
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 3.4, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">Contact Our Studio</span>
              <ArrowRight className="relative z-10 ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
