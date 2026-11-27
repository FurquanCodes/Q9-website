"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * SSR-safe wrapper around Framer Motion's useReducedMotion().
 * Returns false during SSR & initial hydration pass so server and client HTML always match
 * (preventing full-tree React hydration bailouts and first-load jank).
 */
export function useHydratedReducedMotion(): boolean {
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot
  );
  const prefersReducedMotion = useReducedMotion();
  return isClient && Boolean(prefersReducedMotion);
}
