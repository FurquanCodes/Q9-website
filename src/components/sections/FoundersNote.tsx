"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Quote, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { homeContent } from "@/content/home";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8V10.9M7.86 6.8a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
    </svg>
  );
}

export function FoundersNote() {
  const { founderNote } = homeContent;
  const [imageError, setImageError] = useState(false);

  return (
    <Section id="founders-note" variant="alt" className="py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="relative mx-auto max-w-4xl rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] p-8 sm:p-12 lg:p-14 shadow-sm hover:border-[#ea580c]/40 dark:hover:border-[#ff7a00]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
              {/* Founder Avatar & Credentials */}
              <div className="shrink-0 flex flex-col items-center sm:items-start lg:items-center text-center">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-2xl overflow-hidden border-2 border-[#ff7a00]/30 shadow-md bg-slate-100 dark:bg-white/[0.04]">
                  {!imageError ? (
                    <Image
                      src={founderNote.avatarUrl}
                      alt={founderNote.author}
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-bold text-2xl text-[#ea580c] dark:text-[#ff8c1a]">
                      NA
                    </div>
                  )}
                </div>

                <h4 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">
                  {founderNote.author}
                </h4>
                <p className="text-xs font-semibold text-[#ea580c] dark:text-[#ffaa00]">
                  {founderNote.role}
                </p>

                <a
                  href={founderNote.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:text-[#0077b5] dark:hover:text-[#0077b5] hover:border-[#0077b5]/40 transition-colors"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-[#0077b5]" />
                  <span>Connect</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              {/* Founder Quote */}
              <div className="flex-1 space-y-4 text-left">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10 text-[#ea580c] dark:text-[#ff8c1a]">
                    <Quote className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-mono">
                    Founder&apos;s Perspective
                  </span>
                </div>

                <blockquote className="text-lg sm:text-xl lg:text-2xl font-semibold text-slate-900 dark:text-white leading-relaxed">
                  &ldquo;{founderNote.quote}&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
