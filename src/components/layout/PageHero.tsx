"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  aside?: React.ReactNode;
  breadcrumb?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  align = "left",
  aside,
  breadcrumb,
  className,
  children,
}: PageHeroProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const isCentered = align === "center" && !aside;

  const getMotionProps = (delay: number) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0.2 : 0.44,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_OUT_UI,
    },
  });

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#FFFDF9] dark:bg-[#090a0f] pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-[72px] border-b border-[#14110D]/[0.08] dark:border-white/[0.08]",
        className
      )}
    >
      {/* Subtle architectural dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.38] dark:opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(20, 17, 13, 0.11) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFFDF9] dark:from-[#090a0f] to-transparent"
        aria-hidden="true"
      />
      {/* Quiet top accent hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ea580c]/30 dark:via-[#ff7a00]/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {aside ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7 xl:col-span-8 text-left">
              {breadcrumb && (
                <motion.p
                  {...getMotionProps(0)}
                  className="mb-3 text-xs font-medium text-slate-500 dark:text-zinc-400"
                >
                  {breadcrumb}
                </motion.p>
              )}
              {eyebrow && (
                <motion.div
                  {...getMotionProps(0)}
                  className="mb-3.5 inline-flex items-center gap-2.5"
                >
                  <span
                    className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                    {eyebrow}
                  </span>
                </motion.div>
              )}
              <motion.h1
                {...getMotionProps(0.06)}
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.032em] leading-[1.08] text-[#0f172a] dark:text-white"
              >
                {title}
              </motion.h1>
              {subtitle && (
                <motion.p
                  {...getMotionProps(0.12)}
                  className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg lg:text-[19px] leading-[1.6] text-slate-600 dark:text-zinc-400"
                >
                  {subtitle}
                </motion.p>
              )}
              {children && (
                <motion.div {...getMotionProps(0.16)} className="mt-7">
                  {children}
                </motion.div>
              )}
            </div>

            <motion.div
              {...getMotionProps(0.16)}
              className="lg:col-span-5 xl:col-span-4 lg:flex lg:justify-end"
            >
              {aside}
            </motion.div>
          </div>
        ) : (
          <div className={cn(isCentered ? "text-center mx-auto max-w-3xl" : "text-left max-w-3xl")}>
            {breadcrumb && (
              <motion.p
                {...getMotionProps(0)}
                className="mb-3 text-xs font-medium text-slate-500 dark:text-zinc-400"
              >
                {breadcrumb}
              </motion.p>
            )}
            {eyebrow && (
              <motion.div
                {...getMotionProps(0)}
                className={cn(
                  "mb-3.5 inline-flex items-center gap-2.5",
                  isCentered ? "justify-center" : "justify-start"
                )}
              >
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  {eyebrow}
                </span>
              </motion.div>
            )}
            <motion.h1
              {...getMotionProps(0.06)}
              className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.032em] leading-[1.08] text-[#0f172a] dark:text-white"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                {...getMotionProps(0.12)}
                className={cn(
                  "mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg lg:text-[19px] leading-[1.6] text-slate-600 dark:text-zinc-400",
                  isCentered && "mx-auto"
                )}
              >
                {subtitle}
              </motion.p>
            )}
            {children && (
              <motion.div {...getMotionProps(0.16)} className="mt-7">
                {children}
              </motion.div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
