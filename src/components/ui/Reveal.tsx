"use client";

import React, { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
  amount?: number;
}

const emptySubscribe = () => () => {};
const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

export function Reveal({
  children,
  delay = 0,
  duration = 0.52,
  yOffset = 22,
  className,
  amount = 0.12,
}: RevealProps) {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useHydratedReducedMotion();

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount }}
        transition={{ duration: 0.25, delay: Math.min(delay, 0.15) }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -24px 0px" }}
      transition={{
        duration,
        delay,
        ease: EASE_OUT_UI,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
