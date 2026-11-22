import React from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-28 pb-12 sm:pt-40 sm:pb-20 lg:pt-48 lg:pb-24 border-b border-[var(--border)]",
        className
      )}
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,106,0,0.12)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10 text-center">
        {eyebrow && (
          <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 justify-center">
            <span className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff8c1a]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#ea580c] dark:text-[#ff8c1a]">
              {eyebrow}
            </span>
          </div>
        )}
        <h1 className="mx-auto max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-slate-600 dark:text-zinc-400">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
