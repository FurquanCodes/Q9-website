"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Check, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { productsList, productsContent, ProductItem } from "@/content/apps";

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="m3.609 1.814.004-.002A1.91 1.91 0 0 0 3 3.327v17.346c0 .61.275 1.155.71 1.517l.003.002 9.718-9.717v-.036L3.609 1.814zm11.13 8.358-2.264 2.264 2.264 2.264 2.668-1.528c.762-.437.762-1.144 0-1.58l-2.668-1.42zm-3.676-1.412L4.797 2.493a1.455 1.455 0 0 1 .846-.264c.386 0 .764.12 1.077.34l7.986 4.57-3.643 1.621zm0 6.478 3.643 1.622-7.986 4.569a1.983 1.983 0 0 1-1.077.34 1.455 1.455 0 0 1-.846-.263l6.266-6.268z" />
    </svg>
  );
}

export function ProductsShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Photography", "Productivity", "Utilities"];

  const filteredProducts = productsList.filter((p: ProductItem) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });

  return (
    <Section variant="default" className="py-14 sm:py-20">
      <Container>
        {/* Google Play Store Developer Profile Banner */}
        <Reveal>
          <div className="mb-10 sm:mb-12 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#12141c] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#ea580c] dark:text-[#ff8c1a]">
                <GooglePlayIcon className="h-5 w-5 fill-current" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Live on Google Play Store as{" "}
                  <span className="text-[#ea580c] dark:text-[#ff8c1a]">ZYRO APPS</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  12 published Android applications across photography, daily productivity, and utility tools
                </p>
              </div>
            </div>

            <a
              href={productsContent.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/15 bg-white dark:bg-white/[0.04] text-slate-800 dark:text-white hover:border-[#ff7a00] hover:text-[#ea580c] dark:hover:text-[#ff8c1a] transition-all shrink-0 shadow-sm"
            >
              <span>View Developer Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        {/* Segmented Category Filter */}
        <Reveal>
          <div className="flex justify-center mb-10 sm:mb-14">
            <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-slate-100 dark:bg-[#12141c] border border-slate-200/80 dark:border-white/10 gap-1 shadow-sm">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                const count =
                  cat === "All"
                    ? productsList.length
                    : productsList.filter((p) => p.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-xl px-3.5 sm:px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-[#ea580c] dark:bg-[#ff7a00] !text-white shadow-sm font-bold"
                        : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-zinc-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Real Applications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product: ProductItem, idx: number) => (
            <Reveal key={product.id} delay={0.05 * ((idx % 6) + 1)}>
              <div className="flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-[#ea580c]/50 dark:hover:border-[#ff7a00]/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
                <div>
                  {/* Top Bar: Real Icon + Category + Badge */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm bg-slate-100 dark:bg-white/[0.04]">
                      <Image
                        src={product.icon}
                        alt={`${product.name} App Icon`}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-mono">
                        {product.category}
                      </span>
                      {product.badge && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 text-[10px] font-bold text-[#ea580c] dark:text-[#ff8c1a]">
                          <Sparkles className="h-2.5 w-2.5" />
                          <span>{product.badge}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* App Title */}
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-[#ea580c] dark:group-hover:text-[#ffaa00] transition-colors">
                    {product.name}
                  </h3>

                  {/* Tagline */}
                  <p className="mt-1 text-xs font-semibold text-[#ea580c] dark:text-[#ffaa00]">
                    {product.tagline}
                  </p>

                  {/* Description */}
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    {product.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-4 space-y-1.5 pt-3.5 border-t border-slate-100 dark:border-white/[0.06]">
                    {product.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-zinc-300"
                      >
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar: Platform + Direct Google Play Button */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>Android</span>
                  </div>

                  <a
                    href={product.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#ea580c] dark:bg-[#ff7a00] !text-white hover:bg-[#c2410c] dark:hover:bg-[#ea580c] shadow-sm transition-all duration-200"
                    aria-label={`Install ${product.name} on Google Play Store`}
                  >
                    <GooglePlayIcon className="h-3.5 w-3.5 fill-current" />
                    <span>Google Play</span>
                    <ExternalLink className="h-3 w-3 opacity-80" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
