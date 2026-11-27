"use client";

import React from "react";

/**
 * Zero-jank static ambient background layers (pure feathered radial-gradients without
 * expensive fixed full-screen blur-3xl filter repaints).
 */
export function BackgroundBeams() {
  return (
    <div
      className="q9-bg-beams-container pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Subtle Perspective Grid */}
      <div className="absolute inset-0 q9-bg-grid opacity-40" />

      {/* 2. Feather-soft static ambient radial gradients (zero blur-3xl GPU repaint cost) */}
      <div className="hidden md:block">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 h-[620px] w-[960px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,106,0,0.06)_0%,rgba(255,106,0,0.02)_42%,transparent_72%)]" />
        <div className="absolute top-1/3 -right-48 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.035)_0%,transparent_70%)]" />
        <div className="absolute top-2/3 -left-48 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.035)_0%,transparent_70%)]" />
      </div>

      {/* Lightweight static ambient gradient for mobile screens (< md) */}
      <div className="block md:hidden absolute -top-20 left-1/2 -translate-x-1/2 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.05)_0%,transparent_70%)]" />
    </div>
  );
}
