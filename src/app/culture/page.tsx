import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Award, Users, GraduationCap, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { cultureContent } from "@/content/culture";
import { valuesContent } from "@/content/values";
import { Reveal } from "@/components/ui/Reveal";
import { constructMetadata, generateBreadcrumbsJsonLd } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Our Culture & Values",
  description:
    "Explore the values guiding Q9 Technologies: trust, ownership, growth through merit, respect, and continuous learning.",
  path: "/culture",
  keywords: [
    "Q9 Technologies culture",
    "software house values",
    "engineering ownership",
    "growth through merit",
    "tech workplace culture Pakistan",
  ],
});

const cultureIcons = {
  ShieldCheck,
  Award,
  Users,
  GraduationCap,
} as const;

export default function CulturePage() {
  const { hero, pillarsSection, items, closing } = cultureContent;
  const { section: valuesSection, values } = valuesContent;

  const breadcrumbJsonLd = generateBreadcrumbsJsonLd([
    { name: "Home", path: "/" },
    { name: "Culture & Values", path: "/culture" },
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

      {/* 2. Four Culture Pillars (2x2 Architectural Grid) */}
      <section className="relative bg-[#FBFAF8] dark:bg-[#0c0e15] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  {pillarsSection.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {pillarsSection.title}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {items.map((item, idx) => {
              const Icon = cultureIcons[item.iconName] || ShieldCheck;

              return (
                <Reveal key={item.id} delay={0.07 * idx} className="h-full">
                  <article className="group flex flex-col justify-between h-full rounded-[22px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-7 sm:p-8 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_28px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] transition-[transform,border-color] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 hover:border-[#ea580c]/40 dark:hover:border-[#ff7a00]/45">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-display text-sm font-bold text-slate-400 dark:text-zinc-500 tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Six Core Values (Unified Hairline Matrix) */}
      <section className="relative bg-[#FFFDF9] dark:bg-[#090a0f] py-14 sm:py-20 border-y border-[#14110D]/[0.07] dark:border-white/[0.07]">
        <Container>
          <Reveal>
            <div className="mb-10 sm:mb-12 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  {valuesSection.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {valuesSection.title}
              </h2>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-400">
                {valuesSection.subtitle}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[24px] border border-[#14110D]/[0.10] dark:border-white/[0.10] bg-[#14110D]/[0.08] dark:bg-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px shadow-[0_1px_2px_rgba(20,17,13,0.04),0_14px_34px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.65)]">
              {values.map((val) => (
                <div
                  key={val.id}
                  className="bg-white dark:bg-[#121520] hover:bg-[#FAF8F4] dark:hover:bg-[#161a28] p-7 sm:p-8 transition-colors duration-200"
                >
                  <span className="font-display text-xs font-bold tracking-wider text-[#c2410c] dark:text-[#ff8c1a] tabular-nums">
                    {val.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 4. Minimal Closing Band */}
      <section className="relative bg-[#FBFAF8] dark:bg-[#0c0e15] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="rounded-[24px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_12px_32px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)]">
              <div className="max-w-xl">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {closing.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {closing.description}
                </p>
              </div>

              <Link
                href={closing.buttonHref}
                className="group q9-inner-on-dark inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
              >
                <span>{closing.buttonText}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
