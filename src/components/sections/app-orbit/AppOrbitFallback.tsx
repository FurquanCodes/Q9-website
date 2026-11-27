"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import type { EcosystemApp } from "@/data/apps";

interface AppOrbitFallbackProps {
  apps: EcosystemApp[];
  isDark?: boolean;
}

/**
 * Static 2D/SVG ecosystem fallback rendered when WebGL is unsupported or fails.
 */
export function AppOrbitFallback({ apps, isDark = false }: AppOrbitFallbackProps) {
  const innerApps = apps.filter((a) => a.orbit === "inner");
  const outerApps = apps.filter((a) => a.orbit === "outer");

  const placeOnEllipse = (
    list: EcosystemApp[],
    rxPct: number,
    ryPct: number,
    offsetRad: number
  ) =>
    list.map((app, i) => {
      const a = offsetRad + (i / Math.max(1, list.length)) * Math.PI * 2;
      const tilt = (-12 * Math.PI) / 180;
      const x0 = Math.cos(a) * rxPct;
      const y0 = Math.sin(a) * ryPct;
      const x = x0 * Math.cos(tilt) - y0 * Math.sin(tilt);
      const y = x0 * Math.sin(tilt) + y0 * Math.cos(tilt);
      return { app, left: 50 + x, top: 47 + y };
    });

  const placed = [
    ...placeOnEllipse(innerApps, 28, 17, 0.45),
    ...placeOnEllipse(outerApps, 41, 25, 1.05),
  ];

  return (
    <div className="relative mx-auto w-full max-w-5xl h-[400px] sm:h-[490px] lg:h-[540px] flex items-center justify-center select-none">
      {/* Tilted golden elliptical SVG rings */}
      <svg
        viewBox="0 0 1000 560"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="q9OrbitGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isDark ? "#475569" : "#D4A24C"} stopOpacity="0.45" />
            <stop offset="50%" stopColor={isDark ? "#FF6A00" : "#F77F00"} stopOpacity="0.95" />
            <stop offset="100%" stopColor={isDark ? "#94A3B8" : "#FF9F1C"} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <g transform="rotate(-12 500 265)">
          <ellipse
            cx="500"
            cy="265"
            rx="285"
            ry="105"
            fill="none"
            stroke="url(#q9OrbitGold)"
            strokeWidth="2.5"
          />
          <ellipse
            cx="500"
            cy="265"
            rx="410"
            ry="152"
            fill="none"
            stroke={isDark ? "#475569" : "#D4A24C"}
            strokeOpacity={isDark ? "0.35" : "0.5"}
            strokeWidth="1.5"
            strokeDasharray="10 8"
          />
        </g>
      </svg>

      {/* Frosted glass Q9 centerpiece + metallic podium silhouette */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-[28px] border border-[#FF9F1C]/65 dark:border-white/15 bg-white/80 dark:bg-[#141824]/90 shadow-[0_24px_50px_-14px_rgba(247,127,0,0.22),0_0_0_1px_rgba(255,255,255,0.8)_inset] dark:shadow-[0_24px_50px_-14px_rgba(0,0,0,0.75)] backdrop-blur-md">
          <span
            className="text-5xl sm:text-6xl font-black tracking-tight text-[#14110D] dark:text-white"
            style={{ fontFamily: "var(--font-sora), sans-serif" }}
          >
            Q<span className="text-[#F77F00]">9</span>
          </span>
        </div>
        <div className="mt-4 h-7 w-44 sm:w-52 rounded-full bg-gradient-to-r from-[#E6DAC8] via-[#D4962A] to-[#E6DAC8] dark:from-[#161924] dark:via-[#262c3f] dark:to-[#161924] shadow-[0_14px_26px_-8px_rgba(92,54,18,0.4)] dark:shadow-[0_14px_26px_-8px_rgba(0,0,0,0.7)] border-t border-[#FFCA70]/70 dark:border-white/15" />
      </div>

      {/* Evenly positioned published app links */}
      {placed.map(({ app, left, top }) => (
        <a
          key={app.id}
          href={app.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${app.name} — ${app.tagline} (${app.rating} stars, ${app.installs})`}
          style={{ left: `${left}%`, top: `${top}%` }}
          className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white dark:bg-[#181c2a] p-1 shadow-[0_10px_24px_-6px_rgba(20,17,13,0.2)] dark:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.7)] ring-1 ring-[#D4A24C]/30 dark:ring-white/15 transition-transform duration-300 ease-out hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
        >
          <img
            src={app.icon}
            alt={`${app.name} app icon`}
            width={52}
            height={52}
            className="h-11 w-11 sm:h-13 sm:w-13 rounded-xl object-cover"
          />
          <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#D4A24C]/35 dark:border-white/15 bg-[#FBFAF8]/95 dark:bg-[#131622]/95 px-2.5 py-1 text-xs font-semibold text-[#14110D] dark:text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 inline-flex items-center gap-1.5">
            <span>{app.shortName}</span>
            <Star className="h-3 w-3 fill-[#F77F00] text-[#F77F00]" />
            <span>{app.rating}</span>
            <ArrowUpRight className="h-3 w-3 text-[#F77F00]" />
          </span>
        </a>
      ))}
    </div>
  );
}
