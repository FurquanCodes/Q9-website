import React from "react";
import Link from "next/link";
import { Info, Mail, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { site } from "@/config/site";

interface LegalSection {
  readonly heading: string;
  readonly body: string;
}

interface LegalDocumentLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  notice: string;
  sections: readonly LegalSection[];
}

export function LegalDocumentLayout({
  eyebrow,
  title,
  lastUpdated,
  notice,
  sections,
}: LegalDocumentLayoutProps) {
  const statusAside = (
    <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] px-4 py-2.5 text-xs font-medium text-slate-600 dark:text-zinc-300">
      <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
      <span>Updated {lastUpdated}</span>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={`Last updated: ${lastUpdated}`}
        align="left"
        aside={statusAside}
      />

      <section className="relative bg-[#FBFAF8] dark:bg-[#0c0e15] py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl rounded-[24px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-6 sm:p-10 lg:p-12 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_14px_34px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.65)]">
            {/* Notice Banner */}
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50 p-4 sm:p-5 text-sm text-amber-950 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-100">
              <Info
                className="h-5 w-5 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong className="font-semibold">Notice: </strong>
                {notice}
              </p>
            </div>

            {/* Numbered Sections */}
            <div className="mt-8 divide-y divide-[#14110D]/[0.08] dark:divide-white/[0.08]">
              {sections.map((sec, idx) => (
                <div key={sec.heading} className="py-7 first:pt-2 last:pb-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xs font-bold text-[#c2410c] dark:text-[#ff8c1a] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {sec.heading}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-300">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Contact Bar */}
            <div className="mt-8 pt-6 border-t border-[#14110D]/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-zinc-200 hover:text-[#ea580c] dark:hover:text-[#ff8c1a] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#ea580c] dark:text-[#ff8c1a]" aria-hidden="true" />
                <span>{site.email}</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c2410c] dark:text-[#ff8c1a] hover:text-[#9a3412] dark:hover:text-[#ffaa00] transition-colors"
              >
                <span>Contact page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
