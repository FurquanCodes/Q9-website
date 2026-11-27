"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks active scroll bursts with zero per-frame React re-renders: sets `true`
 * once when a scroll burst starts, then resets `idleDelayMs` after scrolling stops.
 */
export function useIsScrolling(idleDelayMs = 120): boolean {
  const [isScrolling, setIsScrolling] = useState(false);
  const activeRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!activeRef.current) {
        activeRef.current = true;
        setIsScrolling(true);
      }

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        activeRef.current = false;
        setIsScrolling(false);
      }, idleDelayMs);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [idleDelayMs]);

  return isScrolling;
}
