import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Sparkles, Smartphone, TrendingUp } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/layout/PageHero";
import { aboutContent } from "@/content/about";
import { Reveal } from "@/components/ui/Reveal";
import { TeamSection } from "@/components/sections/TeamSection";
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

export default function AboutPage() {
  const { hero, introParagraphs, ongoingProcessCallout, mission, vision, lookingAhead } =
    aboutContent;

  const breadcrumbJsonLd = generateBreadcrumbsJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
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
      />

      {/* 2. Bespoke Story & Purpose Narrative Grid */}
      <Section variant="default">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-400">
              <Reveal delay={0.1}>
                <div className="q9-eyebrow mb-3">
                  <span>Our Foundation</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  Building Products That Serve Real Needs
                </h2>
              </Reveal>

              {introParagraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.12 * (idx + 1)}>
                  <p className="text-slate-700 dark:text-zinc-300 font-normal">{paragraph}</p>
                </Reveal>
              ))}

              {/* Ongoing Process Callout Card */}
              <Reveal delay={0.4}>
                <div className="mt-8 rounded-2xl border border-orange-500/30 bg-orange-500/5 dark:bg-gradient-to-r dark:from-[#181b28]/95 dark:to-[#13151f]/95 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
                  <div className="h-1 w-10 rounded-full bg-[#ff7a00] mb-4" />
                  <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                    &ldquo;{ongoingProcessCallout}&rdquo;
                  </p>
                  <span className="mt-3 inline-block text-xs font-bold uppercase tracking-widest text-[#ea580c] dark:text-[#ff8c1a]">
                    Development Philosophy
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right Architecture Highlights Column */}
            <div className="lg:col-span-5 space-y-4">
              <Reveal delay={0.2}>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] p-6 shadow-sm hover:border-[#ff7a00]/40 transition-all">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#ea580c] dark:text-[#ff8c1a]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Problem Solving First</h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    Every app begins with a problem worth solving. We identify opportunities to make the user experience simpler and more natural.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] p-6 shadow-sm hover:border-[#ff7a00]/40 transition-all">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/20 text-slate-700 dark:text-zinc-200">
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Full App Lifecycle</h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    From finding product opportunities to design, launch, and evaluating performance, we stay involved at every step.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] p-6 shadow-sm hover:border-[#ff7a00]/40 transition-all">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Guided by Feedback</h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    We rely on real feedback, usability testing, and performance insights to continuously evolve our products.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Mission & Vision */}
      <Section variant="alt">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="q9-eyebrow mb-3">
              <span>Core Direction</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Mission & Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] p-8 sm:p-10 flex flex-col justify-between h-full shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#ea580c] dark:text-[#ff8c1a]">
                      <Target className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ea580c] dark:text-[#ff8c1a]">
                      {mission.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {mission.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-zinc-400 font-normal">
                    {mission.statement}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] p-8 sm:p-10 flex flex-col justify-between h-full shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/20 text-slate-700 dark:text-zinc-200">
                      <Eye className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                      {vision.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {vision.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-zinc-400 font-normal">
                    {vision.statement}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 4. Leadership & Engineering Team */}
      <TeamSection />

      {/* 5. Looking Ahead: Executive Statement */}
      <Section variant="default">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 dark:border-[rgba(255,255,255,0.1)] bg-white dark:bg-gradient-to-br dark:from-[#181b28]/80 dark:to-[#13151f]/80 p-8 sm:p-12 shadow-xl dark:shadow-2xl backdrop-blur-xl">
              <div className="q9-eyebrow mb-4">
                <span>{lookingAhead.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                {lookingAhead.title}
              </h2>
              <div className="mt-6 space-y-6 text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed">
                {lookingAhead.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-lg font-black text-[#ea580c] dark:text-[#ff8c1a] tracking-tight">
                  {lookingAhead.signoff}
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white hover:text-[#ff8c1a] dark:hover:text-[#ff8c1a] transition-colors"
                >
                  <span>Connect with us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
