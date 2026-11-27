"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers, teamContent } from "@/content/team";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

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

interface TeamCardProps {
  member: (typeof teamMembers)[number];
  index: number;
}

function TeamMemberCard({ member, index }: TeamCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasPhoto = Boolean(member.avatarUrl && !imageError);

  return (
    <article className="group flex flex-col h-full overflow-hidden rounded-[20px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] shadow-[0_1px_2px_rgba(20,17,13,0.04),0_12px_30px_-12px_rgba(20,17,13,0.08)] dark:shadow-[0_16px_38px_-12px_rgba(0,0,0,0.65)] transition-[transform,border-color,box-shadow] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 hover:border-[#ea580c]/40 dark:hover:border-[#ff7a00]/45">
      {/* Upper Portrait / Monogram Frame */}
      <div className="relative aspect-[4/4] sm:aspect-[4/4.2] w-full overflow-hidden bg-[#F5F1EB] dark:bg-[#171c2b] border-b border-[#14110D]/[0.07] dark:border-white/[0.07]">
        {hasPhoto ? (
          <Image
            src={member.avatarUrl!}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="(max-width: 640px) 260px, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-[center_18%] transition-transform duration-500 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
            onError={() => setImageError(true)}
            priority={index < 2}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
            <div
              className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(20, 17, 13, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 17, 13, 0.06) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-[#14110D]/[0.10] dark:border-white/[0.12] bg-white dark:bg-[#121520] shadow-[0_6px_20px_-6px_rgba(20,17,13,0.12)] transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#ea580c] dark:text-[#ff8c1a]">
                {member.initials}
              </span>
            </div>
          </div>
        )}

        {/* LinkedIn Action */}
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 dark:bg-[#090a0f]/85 border border-[#14110D]/[0.10] dark:border-white/[0.15] text-slate-800 dark:text-white hover:bg-[#0077b5] hover:border-[#0077b5] hover:!text-white dark:hover:bg-[#0077b5] transition-colors duration-200 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
          aria-label={`View ${member.name}'s LinkedIn profile`}
          title={`Connect with ${member.name} on LinkedIn`}
        >
          <LinkedinIcon className="h-4 w-4" />
          <ArrowUpRight className="sr-only" />
        </a>
      </div>

      {/* Lower Editorial Info Block */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c2410c] dark:text-[#ff8c1a]">
            {member.role}
          </p>
          <h3 className="mt-1 font-display text-base sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            {member.name}
          </h3>
          <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-slate-600 dark:text-zinc-400 line-clamp-3">
            {member.bio}
          </p>
        </div>

        <div className="mt-3.5 sm:mt-4 pt-3 sm:pt-3.5 border-t border-[#14110D]/[0.07] dark:border-white/[0.07] flex flex-wrap gap-1.5">
          {member.specialties.slice(0, 2).map((spec) => (
            <span
              key={spec}
              className="rounded-md border border-[#14110D]/[0.08] dark:border-white/[0.08] bg-[#FAF8F4] dark:bg-white/[0.04] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-medium text-slate-700 dark:text-zinc-300"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function TeamSection() {
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useHydratedReducedMotion();

  const scrollTeam = (direction: -1 | 1) => {
    mobileTrackRef.current?.scrollBy({
      left: direction * 276,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="relative overflow-x-clip bg-[#FBFAF8] dark:bg-[#0c0e15] py-12 sm:py-20">
      <Container>
        <Reveal>
          <div className="mb-8 sm:mb-12 flex items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  {teamContent.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {teamContent.title}
              </h2>
              <p className="mt-3 text-sm sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed">
                {teamContent.subtitle}
              </p>
            </div>

            {/* Mobile Horizontal Scroll Controls */}
            <div className="flex sm:hidden items-center gap-1.5 shrink-0 pb-1">
              <button
                type="button"
                onClick={() => scrollTeam(-1)}
                aria-label="Scroll team left"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] text-slate-700 dark:text-zinc-300 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTeam(1)}
                aria-label="Scroll team right"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] text-slate-700 dark:text-zinc-300 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Mobile (< sm): Horizontal Swipe Carousel */}
        <div
          ref={mobileTrackRef}
          className="sm:hidden -mx-5 px-5 flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-pl-5 q9-no-scrollbar pb-2"
        >
          {teamMembers.map((member, index) => (
            <div key={member.id} className="w-[260px] shrink-0 snap-start">
              <TeamMemberCard member={member} index={index} />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop (sm+): Responsive Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <Reveal key={member.id} delay={0.07 * index} className="h-full">
              <TeamMemberCard member={member} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
