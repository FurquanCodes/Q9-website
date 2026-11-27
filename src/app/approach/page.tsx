import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApproachProcess } from "@/components/approach/ApproachProcess";
import { Reveal } from "@/components/ui/Reveal";
import { approachContent } from "@/content/approach";
import { constructMetadata, generateBreadcrumbsJsonLd } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Our Approach",
  description:
    "How Q9 Technologies builds apps: understand the need, build with purpose, learn through feedback, improve continuously.",
  path: "/approach",
  keywords: [
    "mobile app development process",
    "iterative mobile engineering",
    "software engineering approach",
    "agile mobile development",
    "user-centered app design",
  ],
});

export default function ApproachPage() {
  const { hero, callout } = approachContent;

  const breadcrumbJsonLd = generateBreadcrumbsJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Approach", path: "/approach" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Page Hero */}
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        align="left"
      />

      {/* 2. Interactive 4-Phase Process */}
      <ApproachProcess />

      {/* 3. Closing Lifecycle Assurance Band */}
      <section className="relative bg-[#FFFDF9] dark:bg-[#090a0f] border-t border-[#14110D]/[0.07] dark:border-white/[0.07] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="rounded-[24px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-7 sm:p-10 lg:p-12 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_14px_36px_-14px_rgba(20,17,13,0.08)] dark:shadow-[0_18px_44px_-14px_rgba(0,0,0,0.65)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                    {callout.eyebrow}
                  </span>
                  <p className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug text-slate-900 dark:text-white">
                    &ldquo;{callout.statement}&rdquo;
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                  <Link
                    href="/contact"
                    className="group q9-inner-on-dark inline-flex items-center justify-center gap-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
                  >
                    <span>{callout.primaryCta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center rounded-xl border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-[#FAF8F4] dark:bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:border-[#ea580c]/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
                  >
                    {callout.secondaryCta}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
