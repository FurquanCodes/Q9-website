"use client";

import React, { useRef, useCallback, useEffect } from "react";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(255, 106, 0, 0.10)",
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const isFocusedRef = useRef(false);
  const rafIdRef = useRef<number>(0);
  const latestCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const shouldReduceMotion = useHydratedReducedMotion();

  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const setSpotlightOpacity = useCallback((val: string) => {
    divRef.current?.style.setProperty("--spot-opacity", val);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!divRef.current || isFocusedRef.current || shouldReduceMotion) return;
      const rect = divRef.current.getBoundingClientRect();
      latestCoordsRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      if (rafIdRef.current) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = 0;
        const el = divRef.current;
        if (!el) return;
        el.style.setProperty("--spot-x", `${latestCoordsRef.current.x}px`);
        el.style.setProperty("--spot-y", `${latestCoordsRef.current.y}px`);
      });
    },
    [shouldReduceMotion]
  );

  const handleFocus = useCallback(() => {
    isFocusedRef.current = true;
    setSpotlightOpacity("1");
  }, [setSpotlightOpacity]);

  const handleBlur = useCallback(() => {
    isFocusedRef.current = false;
    setSpotlightOpacity("0");
  }, [setSpotlightOpacity]);

  const handleMouseEnter = useCallback(() => {
    if (!shouldReduceMotion) setSpotlightOpacity("1");
  }, [shouldReduceMotion, setSpotlightOpacity]);

  const handleMouseLeave = useCallback(() => {
    setSpotlightOpacity("0");
  }, [setSpotlightOpacity]);

  const resolvedSpotlight = spotlightColor.includes("255, 255, 255")
    ? "rgba(255, 106, 0, 0.10)"
    : spotlightColor;

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "q9-card-pro group relative overflow-hidden rounded-[22px] sm:rounded-[24px] border border-[#14110D]/[0.1] dark:border-white/[0.09] ring-1 ring-inset ring-white/80 dark:ring-white/[0.04] bg-white dark:bg-[#121520] p-4 sm:p-6 shadow-[0_1px_2px_rgba(20,17,13,0.05),0_8px_24px_-8px_rgba(20,17,13,0.09)] dark:shadow-[0_12px_36px_-10px_rgba(0,0,0,0.65)] transition-[transform,border-color,box-shadow] duration-300 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 hover:border-amber-500/45 dark:hover:border-[#ff7a00]/45 hover:shadow-[0_2px_4px_rgba(20,17,13,0.06),0_16px_36px_-10px_rgba(180,83,9,0.14)]",
        className
      )}
      {...props}
    >
      {/* Dynamic Cursor-following Radial Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background: `radial-gradient(380px circle at var(--spot-x, 0px) var(--spot-y, 0px), ${resolvedSpotlight}, transparent 74%)`,
        }}
        aria-hidden="true"
      />

      {/* Crisp Border Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[24px] border border-transparent transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background:
            "radial-gradient(280px circle at var(--spot-x, 0px) var(--spot-y, 0px), rgba(255, 115, 22, 0.42), transparent 70%) border-box",
          WebkitMask:
            "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        aria-hidden="true"
      />

      {/* Card Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
