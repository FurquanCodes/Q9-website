"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  badge: string;
  title: string;
  description: string;
}

const slides: HeroSlide[] = [
  {
    id: "photography",
    image: "/images/hero/hero-slide-1.jpg",
    alt: "Mobile photography and camera application interface",
    badge: "Photography Suite",
    title: "Intuitive Camera & Photo Tools",
    description: "Tactile, responsive mobile tools built for capturing real everyday moments.",
  },
  {
    id: "productivity",
    image: "/images/hero/hero-slide-2.jpg",
    alt: "Clean mobile productivity and task interface design",
    badge: "Everyday Productivity",
    title: "Distraction-Free Workflows",
    description: "Lightweight task management designed to reduce digital clutter and keep you focused.",
  },
  {
    id: "native-engineering",
    image: "/images/hero/hero-slide-3.jpg",
    alt: "Handcrafted native iOS and Android software development",
    badge: "Native Craftsmanship",
    title: "Swift & Kotlin Engineering",
    description: "Handcrafted directly on native mobile platforms for real device speed and battery efficiency.",
  },
  {
    id: "studio-culture",
    image: "/images/hero/hero-slide-4.jpg",
    alt: "Q9 Technologies studio team engineering software collaboratively",
    badge: "Studio Focus",
    title: "Great People Building Useful Apps",
    description: "In-house engineering team with direct founder communication and zero outsourcing.",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [nextSlide, shouldReduceMotion]);

  const activeSlide = slides[current];

  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      {/* 1. Pure, Clean Photo Showcase — Zero Pills, Zero Overlaid Cards */}
      <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-lg dark:shadow-2xl bg-slate-100 dark:bg-[#0e1017]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.alt}
              fill
              sizes="(max-width: 640px) 100vw, 500px"
              priority={current === 0}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Clean Typography Below the Picture — Transitions Alongside the Active Slide */}
      <div className="mt-5 px-1 min-h-[92px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-[#ea580c] dark:text-[#ff8c1a] tracking-wide">
                {activeSlide.badge}
              </span>

              {/* Minimal Line Indicators */}
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    role="tab"
                    aria-selected={idx === current}
                    aria-label={`Jump to slide ${idx + 1}`}
                    className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === current
                        ? "w-7 bg-[#ff7a00]"
                        : "w-2 bg-slate-300 dark:bg-zinc-700 hover:bg-slate-400 dark:hover:bg-zinc-500"
                    }`}
                  />
                ))}
              </div>
            </div>

            <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              {activeSlide.title}
            </h3>

            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
              {activeSlide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
