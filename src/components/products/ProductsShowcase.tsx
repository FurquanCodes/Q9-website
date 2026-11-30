"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  ExternalLink,
  Check,
  X,
  ArrowUpRight,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { GooglePlayIcon } from "@/components/ui/GooglePlayIcon";
import { productsList, ProductItem } from "@/content/apps";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { cn } from "@/lib/utils";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

interface MobileCategoryShelfProps {
  category: string;
  items: ProductItem[];
  shouldReduceMotion: boolean;
  onSelectProduct: (product: ProductItem) => void;
}

function MobileCategoryShelf({
  category,
  items,
  shouldReduceMotion,
  onSelectProduct,
}: MobileCategoryShelfProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollShelf = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({
      left: direction * 240,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div>
      {/* Shelf Header */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white tracking-tight">
            {category}
          </h2>
          <span className="rounded-md border border-orange-200/80 bg-orange-100 px-1.5 py-0.5 text-[11px] font-semibold text-orange-900 dark:border-orange-500/25 dark:bg-orange-500/15 dark:text-amber-300 tabular-nums">
            {items.length}
          </span>
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollShelf(-1)}
              aria-label={`Scroll ${category} apps left`}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] text-slate-700 dark:text-zinc-300 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollShelf(1)}
              aria-label={`Scroll ${category} apps right`}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] text-slate-700 dark:text-zinc-300 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Horizontal Snap Track */}
      <div
        ref={trackRef}
        className="-mx-5 px-5 flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-pl-5 q9-no-scrollbar pb-1"
      >
        {items.map((product) => (
          <article
            key={product.id}
            className="w-[228px] shrink-0 snap-start flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] shadow-[0_1px_2px_rgba(20,17,13,0.04),0_8px_22px_-10px_rgba(20,17,13,0.08)] dark:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.65)]"
          >
            <div>
              {/* Tappable Preview Stage */}
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                aria-label={`Inspect ${product.name} details`}
                className="relative block h-[118px] w-full overflow-hidden bg-[#F5F1EB] dark:bg-[#090a0f] border-b border-[#14110D]/[0.06] dark:border-white/[0.06] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ea580c]"
              >
                <Image
                  src={product.screenshot}
                  alt={`${product.name} preview`}
                  fill
                  sizes="228px"
                  style={{
                    objectPosition: product.screenshotObjectPosition || "center 22%",
                  }}
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"
                  aria-hidden="true"
                />

                {product.badge && (
                  <span className="q9-inner-on-dark absolute top-2 right-2 inline-flex items-center rounded-md bg-[#ea580c] px-2 py-0.5 text-[10px] font-semibold shadow-xs">
                    {product.badge}
                  </span>
                )}
              </button>

              {/* Compact Body */}
              <div className="p-3 pb-0">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[#14110D]/[0.09] dark:border-white/[0.10] bg-[#FAF8F4] dark:bg-white/[0.04]">
                    <Image
                      src={product.icon}
                      alt={`${product.name} icon`}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[14px] font-bold text-slate-900 dark:text-white leading-snug truncate">
                      {product.shortName}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[#c2410c] dark:text-[#ff944d] line-clamp-1">
                      {product.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Footer */}
            <div className="p-3 pt-2.5 mt-3 border-t border-[#14110D]/[0.07] dark:border-white/[0.07] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-zinc-300 hover:text-[#ea580c] dark:hover:text-[#ff8c1a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] rounded-md py-0.5"
              >
                <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Details</span>
              </button>

              <a
                href={product.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="q9-inner-on-dark inline-flex items-center gap-1.5 rounded-lg bg-[#090a0f] hover:bg-[#ea580c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-2.5 py-1.5 text-[11px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] shrink-0"
                aria-label={`Get ${product.name} on Google Play`}
              >
                <GooglePlayIcon className="h-3 w-3 shrink-0" />
                <span>Get</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ProductsShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const shouldReduceMotion = useHydratedReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const categories = ["All", "Photography", "Productivity", "Utilities"];

  const filteredProducts = useMemo(
    () =>
      productsList.filter((p: ProductItem) => {
        if (activeCategory === "All") return true;
        return p.category === activeCategory;
      }),
    [activeCategory]
  );

  const shelfCategories = useMemo(
    () =>
      activeCategory === "All"
        ? ["Photography", "Productivity", "Utilities"]
        : [activeCategory],
    [activeCategory]
  );

  useEffect(() => {
    if (!selectedProduct) return;

    previousFocusRef.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    modalRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedProduct]);

  return (
    <section className="relative overflow-x-clip bg-[#FBFAF8] dark:bg-[#0c0e15] py-6 sm:py-12 lg:py-20">
      <Container>
        {/* Segmented Category Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-10 lg:mb-12">
          <LayoutGroup id="products-category-filter">
            <div
              role="tablist"
              aria-label="Filter applications by category"
              className="inline-flex items-center gap-1 max-w-full overflow-x-auto flex-nowrap sm:flex-wrap rounded-xl sm:rounded-2xl border border-[#14110D]/[0.08] dark:border-white/[0.09] bg-[#F3EFE8] dark:bg-[#121520] p-1 sm:p-1.5 q9-no-scrollbar"
            >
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
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl px-2.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-semibold shrink-0 whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]",
                      isActive
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="products-category-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.15 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-lg sm:rounded-xl bg-white dark:bg-[#1c2132] border border-[#14110D]/[0.08] dark:border-white/[0.12] shadow-[0_1px_3px_rgba(20,17,13,0.08)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                    <span
                      className={cn(
                        "relative z-10 text-[10px] sm:text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-md transition-colors",
                        isActive
                          ? "bg-orange-100 text-orange-900 dark:bg-orange-500/20 dark:text-amber-300"
                          : "bg-black/[0.05] dark:bg-white/[0.07] text-slate-600 dark:text-zinc-400"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <p className="hidden md:block text-xs sm:text-sm text-slate-500 dark:text-zinc-400 tabular-nums">
            Showing {filteredProducts.length} of {productsList.length} applications
          </p>
        </div>

        {/* Mobile View (< md): Category-Wise Horizontal Swipe Shelves */}
        <div className="md:hidden space-y-7">
          {shelfCategories.map((cat) => {
            const items = productsList.filter((p) => p.category === cat);
            if (items.length === 0) return null;
            return (
              <MobileCategoryShelf
                key={cat}
                category={cat}
                items={items}
                shouldReduceMotion={shouldReduceMotion}
                onSelectProduct={setSelectedProduct}
              />
            );
          })}
        </div>

        {/* Desktop View (md+): 3-Column Visual-First Applications Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product: ProductItem, idx: number) => (
              <motion.article
                key={product.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: shouldReduceMotion ? 0.18 : 0.34,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.035, 0.2),
                  ease: EASE_OUT_UI,
                }}
                className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_28px_-10px_rgba(20,17,13,0.08)] dark:shadow-[0_14px_36px_-12px_rgba(0,0,0,0.65)] transition-[transform,border-color,box-shadow] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 hover:border-[#ea580c]/40 dark:hover:border-[#ff7a00]/45"
              >
                <div>
                  {/* Screenshot Preview Stage (Tappable to open Details) */}
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    aria-label={`Inspect ${product.name} details`}
                    className="relative block h-44 lg:h-48 w-full overflow-hidden bg-[#F5F1EB] dark:bg-[#090a0f] border-b border-[#14110D]/[0.06] dark:border-white/[0.06] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ea580c]"
                  >
                    <Image
                      src={product.screenshot}
                      alt={`${product.name} preview`}
                      fill
                      sizes="(max-width: 1200px) 50vw, 33vw"
                      style={{
                        objectPosition: product.screenshotObjectPosition || "center 22%",
                      }}
                      className="object-cover transition-transform duration-500 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
                      aria-hidden="true"
                    />

                    {/* Top Chips */}
                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-lg bg-white/95 dark:bg-[#090a0f]/90 border border-[#14110D]/[0.08] dark:border-white/[0.12] px-2.5 py-1 text-[11px] font-semibold text-slate-800 dark:text-zinc-200 shadow-xs">
                        {product.category}
                      </span>

                      {product.badge && (
                        <span className="q9-inner-on-dark inline-flex items-center rounded-lg bg-[#ea580c] px-2.5 py-1 text-[11px] font-semibold shadow-xs">
                          {product.badge}
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Card Content */}
                  <div className="p-5 lg:p-6 pb-0">
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#14110D]/[0.09] dark:border-white/[0.10] bg-[#FAF8F4] dark:bg-white/[0.04] shadow-xs">
                        <Image
                          src={product.icon}
                          alt={`${product.name} icon`}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-[17px] font-bold text-slate-900 dark:text-white leading-snug truncate transition-colors group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#c2410c] dark:text-[#ff944d] truncate">
                          {product.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-[13.5px] leading-relaxed text-slate-600 dark:text-zinc-400 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-5 lg:p-6 pt-4 mt-5 border-t border-[#14110D]/[0.07] dark:border-white/[0.07] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-zinc-300 hover:text-[#ea580c] dark:hover:text-[#ff8c1a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] rounded-lg py-1"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </button>

                  <a
                    href={product.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="q9-inner-on-dark inline-flex items-center gap-2 rounded-xl bg-[#090a0f] hover:bg-[#ea580c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
                    aria-label={`Get ${product.name} on Google Play`}
                  >
                    <GooglePlayIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>Google Play</span>
                    <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      {/* Product Quick-Preview Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            key="product-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedProduct(null);
              }
            }}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              tabIndex={-1}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }
              }
              transition={{ duration: shouldReduceMotion ? 0.18 : 0.24, ease: EASE_OUT_UI }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[24px] border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] shadow-2xl focus:outline-none"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#14110D]/[0.12] dark:border-white/[0.14] bg-white/95 dark:bg-[#121520]/95 text-slate-800 dark:text-white hover:border-[#ea580c] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
                aria-label="Close application details"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
                {/* Modal Screenshot Stage */}
                <div className="relative h-44 md:h-auto md:min-h-[420px] w-full bg-[#F5F1EB] dark:bg-[#090a0f] border-b md:border-b-0 md:border-r border-[#14110D]/[0.08] dark:border-white/[0.08] flex items-center justify-center p-4">
                  <div className="relative h-full w-full">
                    <Image
                      src={selectedProduct.screenshot}
                      alt={`${selectedProduct.name} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 260px"
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-5 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-4 pr-10">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#14110D]/[0.10] dark:border-white/[0.10]">
                        <Image
                          src={selectedProduct.icon}
                          alt={`${selectedProduct.name} icon`}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#c2410c] dark:text-[#ff8c1a]">
                            {selectedProduct.category}
                          </span>
                          {selectedProduct.badge && (
                            <span className="rounded-md bg-[#ea580c]/10 px-2 py-0.5 text-[11px] font-semibold text-[#c2410c] dark:text-[#ffaa00]">
                              {selectedProduct.badge}
                            </span>
                          )}
                        </div>
                        <h3
                          id="product-modal-title"
                          className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight"
                        >
                          {selectedProduct.name}
                        </h3>
                        <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">
                          {selectedProduct.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                      {selectedProduct.description}
                    </p>

                    <div className="mt-5 pt-5 border-t border-[#14110D]/[0.08] dark:border-white/[0.08]">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3">
                        Key capabilities
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedProduct.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#14110D]/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                      Available on {selectedProduct.platforms.join(" · ")}
                    </span>

                    <a
                      href={selectedProduct.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="q9-inner-on-dark inline-flex items-center gap-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
                    >
                      <GooglePlayIcon className="h-4 w-4 shrink-0" />
                      <span>Get on Google Play</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
