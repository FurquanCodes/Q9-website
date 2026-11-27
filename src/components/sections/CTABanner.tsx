"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { ArrowRight, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { homeContent } from "@/content/home";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

interface CTABannerProps {
  headline?: string;
  paragraph?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CTABanner({
  headline = homeContent.ctaBanner.headline,
  paragraph = homeContent.ctaBanner.paragraph,
  buttonText = homeContent.ctaBanner.buttonText,
  buttonHref = homeContent.ctaBanner.buttonHref,
}: CTABannerProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(bannerRef, { once: true, amount: 0.16 });
  const shouldReduceMotion = useHydratedReducedMotion();

  const words = headline.trim().split(/\s+/);
  const hasMultipleWords = words.length > 1;
  const lastWord = hasMultipleWords ? words.pop() : "";
  const leadingText = words.join(" ");

  return (
    <section className="q9-section-perf dark:bg-[#090a0f] relative overflow-hidden py-8 sm:py-12">
      <Container>
        <motion.div
          ref={bannerRef}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: shouldReduceMotion ? 0.24 : 0.44, ease: EASE_OUT_UI }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#14110D]/[0.11] dark:border-white/[0.1] ring-1 ring-inset ring-white dark:ring-white/[0.04] bg-white dark:bg-[#121520] shadow-[0_1px_2px_rgba(20,17,13,0.06),0_18px_40px_-16px_rgba(20,17,13,0.12)] dark:shadow-[0_20px_50px_-16px_rgba(0,0,0,0.72)]"
        >
          {/* Two-Panel Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr]">
            {/* Left Content Panel */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : undefined}
              transition={{
                duration: shouldReduceMotion ? 0.24 : 0.46,
                delay: shouldReduceMotion ? 0 : 0.1,
                ease: EASE_OUT_UI,
              }}
              className="px-5 py-6 sm:px-8 sm:py-7 lg:px-9 lg:py-8 text-left"
            >
              <div className="inline-flex items-center gap-2 mb-3">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff6a00]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-mono font-semibold tracking-[0.14em] uppercase text-[#b45309] dark:text-[#ff8533]">
                  {homeContent.ctaBanner.eyebrow}
                </span>
              </div>

              <h2
                className="text-2xl sm:text-[30px] lg:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0f172a] dark:text-white"
                style={{
                  fontFamily: "var(--font-sora), var(--font-dm-sans), sans-serif",
                }}
              >
                {hasMultipleWords ? (
                  <>
                    <span>{leadingText} </span>
                    <span className="text-[#d97706] dark:text-[#ff7a00]">{lastWord}</span>
                  </>
                ) : (
                  headline
                )}
              </h2>

              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400 max-w-md">
                {paragraph}
              </p>
            </motion.div>

            {/* Right Action Panel */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : undefined}
              transition={{
                duration: shouldReduceMotion ? 0.24 : 0.46,
                delay: shouldReduceMotion ? 0 : 0.16,
                ease: EASE_OUT_UI,
              }}
              className="px-5 pb-6 pt-0 sm:px-8 sm:pb-7 lg:py-8 lg:px-8 lg:border-l lg:border-[#14110D]/[0.08] lg:dark:border-white/[0.08] lg:bg-[#FAF8F4] lg:dark:bg-[#0e1019] flex flex-col sm:flex-row lg:flex-col justify-center gap-2.5"
            >
              <Button
                href={buttonHref}
                variant="primary"
                size="lg"
                className="q9-btn-primary group w-full sm:flex-1 lg:flex-none justify-center text-white transition-[transform,box-shadow] duration-200 active:scale-[0.98] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
              >
                <Send className="mr-2 h-4 w-4 text-white" aria-hidden="true" />
                <span className="text-white">{buttonText}</span>
                <ArrowRight
                  className="ml-2 h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              <Button
                href={homeContent.ctaBanner.secondaryButtonHref}
                variant="secondary"
                size="lg"
                className="w-full sm:flex-1 lg:flex-none justify-center transition-[transform,border-color,box-shadow] duration-200 active:scale-[0.98] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
              >
                <span>{homeContent.ctaBanner.secondaryButtonText}</span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
