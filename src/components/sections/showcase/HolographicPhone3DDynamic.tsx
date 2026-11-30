"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { HolographicPhone3DProps } from "./HolographicPhone3D";

function PhoneSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading 3D Android phone showcase"
      className="relative flex h-[490px] sm:h-[600px] lg:h-[665px] w-full max-w-[540px] flex-col items-center justify-center"
    >
      <div className="h-[340px] sm:h-[420px] w-[175px] sm:w-[215px] rounded-[24px] bg-gradient-to-b from-amber-200/35 via-white/75 to-orange-200/30 dark:from-[#161926] dark:via-[#11131d] dark:to-[#161926] border border-[#D4A24C]/30 shadow-lg" />
      <div className="mt-5 h-7 w-48 rounded-full bg-amber-300/30 blur-sm" />
    </div>
  );
}

/**
 * Client-side dynamic loader for HolographicPhone3D (ssr: false) so WebGL stays
 * cleanly code-split from initial HTML and eliminates any SSR hydration mismatch.
 */
const HolographicPhone3DClient = dynamic<HolographicPhone3DProps>(
  () => import("./HolographicPhone3D").then((mod) => mod.HolographicPhone3D),
  {
    ssr: false,
    loading: () => <PhoneSkeleton />,
  }
);

export function HolographicPhone3DDynamic(props: HolographicPhone3DProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldLoad) return;

    if (props.isVisible || props.hasEntered) {
      const rafId = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad, props.isVisible, props.hasEntered]);

  return (
    <div ref={wrapperRef} className="w-full flex justify-center">
      {shouldLoad ? <HolographicPhone3DClient {...props} /> : <PhoneSkeleton />}
    </div>
  );
}
