"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { Quote, ArrowUpRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { homeContent } from "@/content/home";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

const FOUNDER_PARTICLES = [
  { id: "fp1", left: "10%", top: "24%", size: 5, delay: 0, duration: 5.6 },
  { id: "fp2", left: "88%", top: "22%", size: 6, delay: 0.8, duration: 6.2 },
  { id: "fp3", left: "16%", top: "76%", size: 4, delay: 1.4, duration: 5.8 },
  { id: "fp4", left: "84%", top: "78%", size: 5, delay: 0.4, duration: 6.4 },
];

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

export function FoundersNote() {
  const { founderNote } = homeContent;
  const [imageError, setImageError] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [spotOpacity, setSpotOpacity] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.14 });
  const isVisible = useInView(cardRef, { amount: 0.08 });
  const shouldReduceMotion = useHydratedReducedMotion();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  // Split quote into the signature rule sentence + follow-up sentences for richer editorial hierarchy
  const quoteParts = founderNote.quote.split(". ");
  const leadSentence = quoteParts[0] ? `${quoteParts[0]}.` : founderNote.quote;
  const bodyRest = quoteParts.slice(1).join(". ");

  return (
    <Section id="founders-note" variant="alt" className="q9-section-perf dark:bg-[#0c0e15] dark:border-white/[0.07] py-10 sm:py-16 lg:py-22 relative overflow-hidden">
      {/* Ambient Breathing Golden Glow (Light Mode only) */}
      <motion.div
        animate={
          isVisible
            ? {
                scale: shouldReduceMotion ? 1 : [0.96, 1.06, 0.96],
                opacity: [0.65, 1, 0.65],
              }
            : { opacity: 0.65 }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="dark:hidden pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.14)_0%,rgba(245,158,11,0.06)_45%,transparent_72%)] -z-10"
        aria-hidden="true"
      />

      {/* Ambient Floating Golden Particles (Light Mode only) */}
      <div className="dark:hidden pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FOUNDER_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={
              isVisible
                ? {
                    y: shouldReduceMotion ? 0 : [0, -18, 0],
                    opacity: [0.25, 0.85, 0.25],
                  }
                : { opacity: 0.25 }
            }
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            className="absolute rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-orange-400 shadow-[0_0_10px_rgba(245,158,11,0.7)]"
          />
        ))}
      </div>

      <Container>
        <div className="relative mx-auto max-w-4xl">
          {/* Decorative Layered Glass Backdrop Frame (Animated on Scroll) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 0, scale: 0.96 }}
            animate={
              isInView
                ? { opacity: 1, rotate: shouldReduceMotion ? 0 : -1.4, scale: 1 }
                : undefined
            }
            transition={{
              duration: shouldReduceMotion ? 0.24 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.16,
              ease: EASE_OUT_UI,
            }}
            className="pointer-events-none absolute -inset-2 rounded-[36px] sm:rounded-[40px] border border-amber-300/45 dark:border-white/[0.06] bg-gradient-to-br from-amber-50/75 via-white/60 to-orange-50/55 dark:from-white/[0.025] dark:via-transparent dark:to-transparent -z-0"
            aria-hidden="true"
          />

          {/* Main Executive Card */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setSpotOpacity(1)}
            onMouseLeave={() => setSpotOpacity(0)}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.965 }}
            animate={isInView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: shouldReduceMotion ? 0.24 : 0.48, ease: EASE_OUT_UI }}
            className="relative z-10 overflow-hidden rounded-[32px] sm:rounded-[36px] border border-amber-200/80 dark:border-white/[0.1] bg-white dark:bg-[#121520] p-5 sm:p-10 lg:p-12 shadow-[0_24px_65px_-15px_rgba(15,23,42,0.12),0_6px_24px_-6px_rgba(245,158,11,0.12)] dark:shadow-[0_30px_70px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-amber-400/75 dark:hover:border-[#ff7a00]/45 group"
          >
            {/* Cursor Spotlight Radial Glow */}
            <div
              className="pointer-events-none absolute -inset-px transition-opacity duration-300"
              style={{
                opacity: spotOpacity,
                background: `radial-gradient(460px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 106, 0, 0.08), transparent 72%)`,
              }}
              aria-hidden="true"
            />

            {/* Top Laser Hairline (Expands from Center + Sweeps) */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isInView ? { scaleX: 1, opacity: 1 } : undefined}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_UI }}
              style={{ transformOrigin: "center" }}
              className="pointer-events-none absolute inset-x-10 top-0 h-[3px] dark:h-[2px] overflow-hidden rounded-t-full bg-gradient-to-r from-transparent via-amber-500 dark:via-[#ff6a00]/75 to-transparent"
            >
              {isVisible && (
                <motion.div
                  animate={{ x: ["-100%", "220%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-yellow-100 dark:via-white/35 to-transparent"
                />
              )}
            </motion.div>

            {/* Decorative Watermark Quote (Slides gently on scroll) */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={isInView ? { opacity: 0.055, y: 0, scale: 1 } : undefined}
              transition={{ duration: 0.65, delay: 0.35, ease: EASE_OUT_UI }}
              className="pointer-events-none absolute bottom-5 right-7 text-amber-900 dark:text-white"
              aria-hidden="true"
            >
              <Quote className="h-40 w-40 sm:h-44 sm:w-44" />
            </motion.div>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
              {/* Left Pillar: Founder Portrait & Credentials */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -30, scale: 0.96 }
                }
                animate={isInView ? { opacity: 1, x: 0, scale: 1 } : undefined}
                transition={{
                  duration: shouldReduceMotion ? 0.24 : 0.5,
                  delay: shouldReduceMotion ? 0 : 0.14,
                  ease: EASE_OUT_UI,
                }}
                className="shrink-0 flex flex-col items-center text-center"
              >
                <div className="relative">
                  {/* Soft Glowing Halo Behind Portrait (Light Mode only) */}
                  <motion.div
                    animate={
                      isVisible
                        ? { scale: [0.95, 1.06, 0.95], opacity: [0.45, 0.8, 0.45] }
                        : { opacity: 0.45 }
                    }
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="dark:hidden pointer-events-none absolute -inset-2 rounded-[28px] bg-gradient-to-br from-amber-300/45 via-yellow-300/25 to-orange-400/35 blur-md"
                    aria-hidden="true"
                  />

                  <div className="relative p-1.5 rounded-[26px] bg-gradient-to-b from-amber-400 via-yellow-400/70 to-orange-400/40 dark:from-white/20 dark:via-white/10 dark:to-[#ff6a00]/35 shadow-[0_12px_30px_-8px_rgba(217,119,6,0.35)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.8)]">
                    <div className="relative h-20 w-20 sm:h-32 sm:w-32 rounded-[20px] overflow-hidden bg-slate-100 dark:bg-white/[0.04] border border-white dark:border-white/20">
                      {!imageError ? (
                        <Image
                          src={founderNote.avatarUrl}
                          alt={founderNote.author}
                          fill
                          sizes="144px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={() => setImageError(true)}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-bold text-3xl text-[#d97706] dark:text-[#fbbf24]">
                          NA
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.42, delay: 0.34, ease: EASE_OUT_UI }}
                  className="mt-4"
                >
                  <h4 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {founderNote.author}
                  </h4>
                  <p className="mt-0.5 text-xs font-bold text-[#d97706] dark:text-[#ff8533]">
                    {founderNote.role}
                  </p>

                  <a
                    href={founderNote.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:text-[#0077b5] dark:hover:text-[#38bdf8] hover:border-[#0077b5]/50 hover:shadow-xs transition-[color,border-color,box-shadow,transform] duration-200 active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5 text-[#0077b5]" />
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </motion.div>
              </motion.div>

              {/* Right Column: Editorial Quote Choreography */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 26 }}
                animate={isInView ? { opacity: 1, x: 0 } : undefined}
                transition={{
                  duration: shouldReduceMotion ? 0.24 : 0.5,
                  delay: shouldReduceMotion ? 0 : 0.2,
                  ease: EASE_OUT_UI,
                }}
                className="flex-1 space-y-4 text-left"
              >
                {/* Eyebrow Badge */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  animate={isInView ? { opacity: 1, x: 0 } : undefined}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.4,
                    delay: shouldReduceMotion ? 0 : 0.26,
                    ease: EASE_OUT_UI,
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 dark:border-white/12 bg-amber-50/75 dark:bg-white/[0.04] px-3 py-1"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#d97706] dark:text-[#ff8533]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#b45309] dark:text-[#ff8533] font-mono">
                    Founder&apos;s Engineering Perspective
                  </span>
                </motion.div>

                {/* Masked Headline-Style Lead Quote */}
                <blockquote className="space-y-2.5">
                  <div className="overflow-hidden">
                    <motion.p
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                      animate={isInView ? { opacity: 1, y: "0%" } : undefined}
                      transition={{
                        duration: shouldReduceMotion ? 0.22 : 0.5,
                        delay: shouldReduceMotion ? 0 : 0.34,
                        ease: EASE_OUT_UI,
                      }}
                      className="text-lg sm:text-xl lg:text-[23px] font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight"
                    >
                      &ldquo;{leadSentence}
                    </motion.p>
                  </div>

                  {bodyRest && (
                    <motion.p
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      animate={isInView ? { opacity: 1, y: 0 } : undefined}
                      transition={{
                        duration: shouldReduceMotion ? 0.22 : 0.46,
                        delay: shouldReduceMotion ? 0 : 0.44,
                        ease: EASE_OUT_UI,
                      }}
                      className="text-base sm:text-lg lg:text-[19px] font-medium text-slate-600 dark:text-zinc-300 leading-relaxed"
                    >
                      {bodyRest}&rdquo;
                    </motion.p>
                  )}
                </blockquote>

                {/* Studio Credibility Strip */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: shouldReduceMotion ? 0.22 : 0.42,
                    delay: shouldReduceMotion ? 0 : 0.56,
                    ease: EASE_OUT_UI,
                  }}
                  className="pt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-zinc-400 border-t border-slate-100 dark:border-white/[0.06]"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-[#ff6a00]" />
                    Rawalpindi Studio HQ
                  </span>
                  <span>•</span>
                  <span>100% In-House Team</span>
                  <span>•</span>
                  <span>Zero Bloatware</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
