"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { homeContent } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-36">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Clean Editorial Overline */}
            <Reveal delay={0.1}>
              <div className="q9-eyebrow">
                <span>{hero.eyebrow}</span>
              </div>
            </Reveal>

            {/* Bold Confident H1 Headline */}
            <Reveal delay={0.2}>
              <h1 className="mt-4 sm:mt-5 text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-white">
                Great People Building{" "}
                <span className="text-[#ea580c] dark:text-[#ff8c1a]">
                  Useful Apps
                </span>
              </h1>
            </Reveal>

            {/* Intro paragraph */}
            <Reveal delay={0.3}>
              <p className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-300">
                {hero.introParagraph}
              </p>
            </Reveal>

            {/* Clean Professional CTA Buttons */}
            <Reveal delay={0.4}>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5 w-full sm:w-auto">
                <Button href="/contact" variant="primary" size="lg" className="group justify-center">
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Button href="/products" variant="secondary" size="lg" className="justify-center">
                  <span>{hero.secondaryCta}</span>
                </Button>
              </div>
            </Reveal>

            {/* Bottom Proof Tagline */}
            <Reveal delay={0.5}>
              <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
                <span>Swift & Kotlin Native</span>
                <span>•</span>
                <span>Fast & Lightweight</span>
                <span>•</span>
                <span>Privacy First</span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: High-Resolution Auto-Sliding Studio Photography Carousel */}
          <div className="lg:col-span-6 xl:col-span-5 flex justify-center w-full">
            <Reveal delay={0.3}>
              <HeroSlider />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
