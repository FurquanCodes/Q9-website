"use client";

import React, { useState } from "react";
import { Compass, Wrench, MessageSquare, RefreshCw, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { approachContent } from "@/content/approach";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

const stepIcons = [Compass, Wrench, MessageSquare, RefreshCw] as const;

export function ApproachProcess() {
  const { processSection, steps } = approachContent;
  const [activeStep, setActiveStep] = useState<string>(steps[0]?.step || "01");
  const shouldReduceMotion = useHydratedReducedMotion();

  const handleSelectStep = (stepNumber: string) => {
    setActiveStep(stepNumber);
    const el = document.getElementById(`phase-${stepNumber}`);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <section className="relative bg-[#FBFAF8] dark:bg-[#0c0e15] py-14 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  {processSection.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {processSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400">
                {processSection.subtitle}
              </p>
            </Reveal>

            {/* Interactive Step Index */}
            <nav
              aria-label="Development phases"
              className="mt-8 hidden lg:flex flex-col gap-1.5"
            >
              {steps.map((step) => {
                const isActive = activeStep === step.step;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => handleSelectStep(step.step)}
                    className={cn(
                      "flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]",
                      isActive
                        ? "bg-white dark:bg-[#121520] border border-[#14110D]/[0.09] dark:border-white/[0.10] shadow-xs text-slate-900 dark:text-white"
                        : "border border-transparent text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.03]"
                    )}
                  >
                    <span
                      className={cn(
                        "font-display text-xs font-bold tabular-nums",
                        isActive
                          ? "text-[#ea580c] dark:text-[#ff8c1a]"
                          : "text-slate-400 dark:text-zinc-500"
                      )}
                    >
                      {step.step}
                    </span>
                    <span className="text-sm font-semibold">{step.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Progressive Phase Stack */}
          <div className="lg:col-span-8 space-y-5">
            {steps.map((step, idx) => {
              const Icon = stepIcons[idx] || Compass;
              const isSelected = activeStep === step.step;

              return (
                <Reveal key={step.step} delay={0.07 * idx}>
                  <article
                    id={`phase-${step.step}`}
                    onMouseEnter={() => setActiveStep(step.step)}
                    className={cn(
                      "scroll-mt-28 rounded-[22px] border bg-white dark:bg-[#121520] p-6 sm:p-8 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_28px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] transition-[transform,border-color,box-shadow] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5",
                      isSelected
                        ? "border-[#ea580c]/35 dark:border-[#ff7a00]/40"
                        : "border-[#14110D]/[0.09] dark:border-white/[0.09]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#ea580c] dark:text-[#ff8c1a] tabular-nums">
                          {step.step}
                        </span>
                        <span className="h-4 w-px bg-[#14110D]/[0.12] dark:bg-white/[0.12]" />
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-zinc-400">
                          Phase {step.step}
                        </span>
                      </div>

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400">
                      {step.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-[#14110D]/[0.07] dark:border-white/[0.07] flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700 dark:text-zinc-300">
                      <CheckCircle2
                        className="h-4 w-4 text-[#ea580c] dark:text-[#ff8c1a] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{step.deliverable}</span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
