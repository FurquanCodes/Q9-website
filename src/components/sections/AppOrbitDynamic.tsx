"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { AppOrbitProps } from "./AppOrbit";

function AppOrbitPlaceholder() {
  return (
    <section
      aria-label="Our Published App Ecosystem"
      className="relative z-10 overflow-hidden border-t border-[#14110D]/[0.07] dark:border-white/[0.06] bg-[#FBFAF8] dark:bg-[#090a0f] py-9 sm:py-13 lg:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <div className="mx-auto h-4 w-44 rounded-full bg-amber-500/15" />
        <div className="mx-auto mt-4 h-10 w-80 max-w-full rounded-xl bg-[#14110D]/10 dark:bg-white/10" />
        <div className="mx-auto mt-3 h-5 w-96 max-w-full rounded-lg bg-[#14110D]/5 dark:bg-white/5" />
      </div>
      <div className="mx-auto mt-1 sm:mt-3 h-[395px] sm:h-[480px] lg:h-[540px] w-full flex items-center justify-center">
        <div className="h-52 w-52 rounded-[34px] bg-gradient-to-br from-amber-200/30 via-white/70 to-orange-200/25 dark:from-[#161926] dark:via-[#11131d] dark:to-[#161926] border border-[#D4A24C]/25 dark:border-white/10" />
      </div>
    </section>
  );
}

/**
 * Client-side dynamic loader for AppOrbit with SSR disabled so Three.js / WebGL
 * never runs on the server and stays cleanly code-split from initial HTML.
 */
const AppOrbitClient = dynamic<AppOrbitProps>(
  () => import("./AppOrbit").then((mod) => mod.AppOrbit),
  {
    ssr: false,
    loading: () => <AppOrbitPlaceholder />,
  }
);

/**
 * Defers downloading & initializing the Three.js WebGL bundle until after the Hero
 * finishes initial paint (browser idle) or the user scrolls toward Section 2.
 */
export function AppOrbitDynamic(props: AppOrbitProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sentinelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (shouldLoad) return;

    let idleId: number | null = null;
    let delayTimer: ReturnType<typeof setTimeout> | null = null;

    const triggerLoad = () => setShouldLoad(true);

    const el = sentinelRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            triggerLoad();
          }
        },
        { rootMargin: "350px 0px" }
      );
      observer.observe(el);
    }

    delayTimer = setTimeout(() => {
      if (typeof window !== "undefined" && "requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(triggerLoad, { timeout: 2500 });
      } else {
        triggerLoad();
      }
    }, 2200);

    return () => {
      observer?.disconnect();
      if (delayTimer) clearTimeout(delayTimer);
      if (idleId !== null && typeof window !== "undefined" && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [shouldLoad]);

  if (!shouldLoad) {
    return (
      <section
        ref={sentinelRef}
        id="app-ecosystem"
        aria-label="Our Published App Ecosystem"
        className="relative z-10 scroll-mt-24 overflow-hidden border-t border-[#14110D]/[0.07] dark:border-white/[0.06] bg-[#FBFAF8] dark:bg-[#090a0f] py-9 sm:py-13 lg:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <div className="mx-auto h-4 w-44 rounded-full bg-amber-500/15" />
          <div className="mx-auto mt-4 h-10 w-80 max-w-full rounded-xl bg-[#14110D]/10 dark:bg-white/10" />
          <div className="mx-auto mt-3 h-5 w-96 max-w-full rounded-lg bg-[#14110D]/5 dark:bg-white/5" />
        </div>
        <div className="mx-auto mt-1 sm:mt-3 h-[395px] sm:h-[480px] lg:h-[540px] w-full flex items-center justify-center">
          <div className="h-52 w-52 rounded-[34px] bg-gradient-to-br from-amber-200/30 via-white/70 to-orange-200/25 dark:from-[#161926] dark:via-[#11131d] dark:to-[#161926] border border-[#D4A24C]/25 dark:border-white/10" />
        </div>
      </section>
    );
  }

  return <AppOrbitClient {...props} />;
}
