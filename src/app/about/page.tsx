import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Compass, Layers, TrendingUp, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { TeamSection } from "@/components/sections/TeamSection";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/content/about";
import { constructMetadata, generateBreadcrumbsJsonLd } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "About Us",
  description:
    "Learn about Q9 Technologies, our mission, vision, and how we build mobile applications that solve real needs for everyday users.",
  path: "/about",
  keywords: [
    "about Q9 Technologies",
    "mobile app company mission",
    "Rawalpindi app developers",
    "software house culture",
    "mobile engineering team",
  ],
});

const principleIcons = [Compass, Layers, TrendingUp] as const;

export default function AboutPage() {
  const {
    hero,
    story,
    introParagraphs,
    principles,
    ongoingProcessCallout,
    mission,
    vision,
    lookingAhead,
  } = aboutContent;

  const breadcrumbJsonLd = generateBreadcrumbsJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  const heroAside = (
    <div className="w-full lg:w-auto rounded-2xl border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] px-5 py-4 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_26px_-10px_rgba(20,17,13,0.08)] dark:shadow-none">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
          <MapPin className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
            {hero.studioBadge.focusValue}
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {hero.studioBadge.locationValue}
          </p>
        </div>
      </div>
    </div>
  );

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
        aside={heroAside}
      />

      {/* 2. Story & Studio Principles Split */}
      <section className="relative bg-[#FBFAF8] dark:bg-[#0c0e15] py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Narrative + Pull Quote */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span
                    className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                    {story.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {story.title}
                </h2>
              </Reveal>

              <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] text-slate-600 dark:text-zinc-300">
                {introParagraphs.map((paragraph, idx) => (
                  <Reveal key={idx} delay={0.07 * (idx + 1)}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.22}>
                <blockquote className="mt-8 border-l-2 border-[#ea580c] dark:border-[#ff7a00] pl-5 sm:pl-6 py-1">
                  <p className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    &ldquo;{ongoingProcessCallout}&rdquo;
                  </p>
                </blockquote>
              </Reveal>
            </div>

            {/* Right: Studio Principles Ledger */}
            <div className="lg:col-span-5">
              <Reveal delay={0.14}>
                <div className="rounded-[22px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] divide-y divide-[#14110D]/[0.07] dark:divide-white/[0.07] shadow-[0_1px_2px_rgba(20,17,13,0.04),0_12px_32px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)]">
                  {principles.map((item, idx) => {
                    const Icon = principleIcons[idx] || Compass;
                    return (
                      <div key={item.id} className="p-6 flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Mission & Vision Contrast Duo */}
      <section className="relative bg-[#FFFDF9] dark:bg-[#090a0f] py-14 sm:py-20 border-y border-[#14110D]/[0.07] dark:border-white/[0.07]">
        <Container>
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  Direction
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Mission &amp; Vision
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delay={0.05}>
              <div className="relative h-full overflow-hidden rounded-[22px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-7 sm:p-9 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_12px_32px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)]">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#ea580c] to-amber-400/50"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#c2410c] dark:text-[#ff8c1a]">
                    {mission.eyebrow}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {mission.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400">
                  {mission.statement}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="h-full rounded-[22px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-[#F5F1EB] dark:bg-[#141824] p-7 sm:p-9">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white dark:bg-white/[0.06] border border-[#14110D]/[0.08] dark:border-white/[0.10] text-slate-800 dark:text-zinc-200">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-zinc-400">
                    {vision.eyebrow}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {vision.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-zinc-300">
                  {vision.statement}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. Leadership & Engineering Team */}
      <TeamSection />

      {/* 5. Looking Ahead Closing Band */}
      <section className="relative bg-[#FFFDF9] dark:bg-[#090a0f] border-t border-[#14110D]/[0.07] dark:border-white/[0.07] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="rounded-[24px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-7 sm:p-10 lg:p-12 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_14px_36px_-14px_rgba(20,17,13,0.08)] dark:shadow-[0_18px_44px_-14px_rgba(0,0,0,0.65)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                    {lookingAhead.eyebrow}
                  </span>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {lookingAhead.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400 max-w-2xl">
                    {lookingAhead.paragraphs[0]}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
                  <span className="font-display text-sm font-bold tracking-tight text-[#c2410c] dark:text-[#ff8c1a]">
                    {lookingAhead.signoff}
                  </span>
                  <Link
                    href="/contact"
                    className="group q9-inner-on-dark inline-flex items-center gap-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
                  >
                    <span>{lookingAhead.ctaText}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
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
