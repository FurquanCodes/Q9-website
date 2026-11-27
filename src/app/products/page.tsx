import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProductsShowcase } from "@/components/products/ProductsShowcase";
import { CTABanner } from "@/components/sections/CTABanner";
import { GooglePlayIcon } from "@/components/ui/GooglePlayIcon";
import { productsContent, productsList } from "@/content/apps";
import { constructMetadata, generateBreadcrumbsJsonLd } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Applications & Products",
  description:
    "Explore mobile applications and digital products engineered by Q9 Technologies across photography, productivity, and utilities.",
  path: "/products",
  keywords: [
    "Q9 Technologies products",
    "mobile apps portfolio",
    "iOS applications Rawalpindi",
    "Android apps Pakistan",
    "photography software",
    "productivity apps",
    "mobile utilities",
  ],
});

export default function ProductsPage() {
  const breadcrumbJsonLd = generateBreadcrumbsJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  const heroAside = (
    <a
      href={productsContent.developerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex w-auto items-center justify-between gap-2.5 sm:gap-4 rounded-full sm:rounded-2xl border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] px-3.5 py-2 sm:px-5 sm:py-4 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_26px_-10px_rgba(20,17,13,0.08)] dark:shadow-none transition-[border-color,transform] duration-200 hover:border-[#ea580c]/50 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="flex h-6 w-6 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08]">
          <GooglePlayIcon className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
        </div>
        <div>
          <p className="hidden sm:block text-[11px] font-medium text-slate-500 dark:text-zinc-400">
            {productsList.length} Published Android Apps
          </p>
          <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a] transition-colors">
            <span className="sm:hidden">Google Play · {productsList.length} Apps</span>
            <span className="hidden sm:inline">Google Play Portfolio</span>
          </p>
        </div>
      </div>

      <ArrowUpRight
        className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 dark:text-zinc-500 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 group-hover:text-[#ea580c]"
        aria-hidden="true"
      />
    </a>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Page Hero */}
      <PageHero
        eyebrow={productsContent.hero.eyebrow}
        title={productsContent.hero.title}
        subtitle={productsContent.hero.subtitle}
        align="left"
        aside={heroAside}
        className="pt-24 pb-6 sm:pt-36 sm:pb-14 lg:pt-40 lg:pb-[72px]"
      />

      {/* 2. Products Showcase Section */}
      <ProductsShowcase />

      {/* 3. Product Roadmap & Custom Development CTA */}
      <CTABanner />
    </>
  );
}
