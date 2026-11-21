"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Camera, CheckSquare, Wrench, Activity, ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";

interface SimpleProduct {
  id: string;
  name: string;
  category: "Photography" | "Productivity" | "Utilities";
  tagline: string;
  description: string;
  platforms: string[];
  features: string[];
}

const products: SimpleProduct[] = [
  {
    id: "lumina-raw",
    name: "Lumina RAW Studio",
    category: "Photography",
    tagline: "Pro Mobile Camera & Photo Editing",
    description:
      "A mobile camera application designed for photographers, offering manual exposure controls, RAW photo capture, and clean image editing tools.",
    platforms: ["iOS", "Android"],
    features: ["Manual ISO & shutter controls", "Lossless RAW image capture", "Clean, tactile interface"],
  },
  {
    id: "flowstate-tasks",
    name: "FlowState Workspace",
    category: "Productivity",
    tagline: "Distraction-Free Task Management",
    description:
      "A lightweight personal productivity app built to help individuals plan daily tasks, track progress, and stay focused without digital clutter.",
    platforms: ["iOS", "Android"],
    features: ["Fast local task capture", "Distraction-free sprint timer", "Seamless offline functionality"],
  },
  {
    id: "omnitool-utility",
    name: "OmniTool Suite",
    category: "Utilities",
    tagline: "Everyday Pocket Utilities",
    description:
      "An all-in-one suite of essential tools including quick unit converters, simple calculators, and diagnostic utilities in a compact, fast app.",
    platforms: ["iOS", "Android"],
    features: ["Under 20MB lightweight footprint", "100% offline functionality", "Zero tracking or telemetry"],
  },
  {
    id: "cleanpulse-monitor",
    name: "CleanPulse Monitor",
    category: "Utilities",
    tagline: "Device Health & Storage Telemetry",
    description:
      "A straightforward mobile utility that helps users monitor storage space, battery health trends, and memory usage with complete privacy.",
    platforms: ["Android", "iOS"],
    features: ["Storage and cache overview", "Battery cycle tracking", "Completely private on-device processing"],
  },
];

export function ProductsShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Photography", "Productivity", "Utilities"];

  const filteredProducts = products.filter((p) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Photography":
        return <Camera className="h-5 w-5 text-[#ea580c] dark:text-[#ff8c1a]" />;
      case "Productivity":
        return <CheckSquare className="h-5 w-5 text-[#d97706] dark:text-[#ffaa00]" />;
      case "Utilities":
        return <Wrench className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <Section variant="default" className="py-16 sm:py-20">
      <Container>
        {/* Segmented Category Filter */}
        <Reveal>
          <div className="flex justify-center mb-12 sm:mb-16">
            <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-slate-100 dark:bg-[#12141c] border border-slate-200/80 dark:border-white/10 gap-1 shadow-sm">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-xl px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${isActive
                      ? "bg-[#ea580c] dark:bg-[#ff7a00] !text-white shadow-sm font-bold"
                      : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/[0.04]"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Clean, Simple 2-Column Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProducts.map((product, idx) => (
            <Reveal key={product.id} delay={0.08 * (idx + 1)}>
              <div className="flex flex-col justify-between h-full p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-[#ea580c]/50 dark:hover:border-[#ff7a00]/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div>
                  {/* Top Bar: Icon + Category + Platforms */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04]">
                        {getCategoryIcon(product.category)}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        {product.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-zinc-400">
                      {product.platforms.join(" & ")}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-[#ea580c] dark:text-[#ffaa00]">
                    {product.tagline}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    {product.description}
                  </p>

                  {/* Clean 3 Feature Bullets */}
                  <div className="mt-5 space-y-2 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                    {product.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-zinc-300">
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-zinc-500">
                    {product.category}
                  </span>
                  <Link
                    href={`/contact?subject=Product+Inquiry:+${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ea580c] dark:text-[#ffaa00] hover:text-[#c2410c] dark:hover:text-white transition-colors"
                  >
                    <span>Inquire about app</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
