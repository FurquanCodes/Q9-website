"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers, teamContent } from "@/content/team";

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
  const [isExpanded, setIsExpanded] = useState(false);

  // Alternating asymmetrical corner shapes from the reference template:
  // Even index: Top-Left & Bottom-Right large curves
  // Odd index: Top-Right & Bottom-Left large curves
  const isEven = index % 2 === 0;

  const shapeClasses = isEven
    ? "rounded-tl-[44px] sm:rounded-tl-[64px] rounded-br-[44px] sm:rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl"
    : "rounded-tr-[44px] sm:rounded-tr-[64px] rounded-bl-[44px] sm:rounded-bl-[64px] rounded-tl-2xl rounded-br-2xl";

  // Alternating warm peach (even) vs cool periwinkle (odd) pastel backdrops
  const themeClasses = isEven
    ? "bg-gradient-to-b from-[#fef6ed] via-[#fdecd8] to-[#fce2c2] border-orange-200/70 shadow-[0_12px_36px_-12px_rgba(234,88,12,0.12)] dark:bg-gradient-to-b dark:from-[#1e150f] dark:via-[#160f0a] dark:to-[#0c0805] dark:border-[#ff7a00]/30 dark:shadow-[0_12px_36px_-12px_rgba(255,122,0,0.14)]"
    : "bg-gradient-to-b from-[#f0f4fa] via-[#e4ecf7] to-[#d6e3f5] border-blue-200/70 shadow-[0_12px_36px_-12px_rgba(37,99,235,0.12)] dark:bg-gradient-to-b dark:from-[#0f1726] dark:via-[#0b101d] dark:to-[#060a12] dark:border-blue-500/30 dark:shadow-[0_12px_36px_-12px_rgba(59,130,246,0.14)]";

  const hasPhoto = Boolean(member.avatarUrl && !imageError);

  return (
    <div
      onClick={() => setIsExpanded((prev) => !prev)}
      className={`group relative h-[420px] sm:h-[460px] lg:h-[480px] w-full overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-orange-400/80 dark:hover:border-[#ff7a00]/70 cursor-pointer ${shapeClasses} ${themeClasses}`}
    >
      {/* Top Floating Action: LinkedIn Button */}
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white/90 hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white hover:scale-110 transition-all duration-300 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label={`View ${member.name}'s LinkedIn profile`}
        title={`Connect with ${member.name} on LinkedIn`}
      >
        <LinkedinIcon className="h-4 w-4" />
        <ArrowUpRight className="sr-only" />
      </a>

      {/* Main Portrait or Architectural Monogram Avatar */}
      {hasPhoto ? (
        <div className="relative h-full w-full">
          <Image
            src={member.avatarUrl!}
            alt={member.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setImageError(true)}
            priority={index < 2}
          />
        </div>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-6 pb-28">
          {/* Frosted Executive Monogram Avatar */}
          <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-3xl bg-white/75 dark:bg-white/[0.08] backdrop-blur-md border border-white/60 dark:border-white/15 shadow-xl transition-transform duration-500 group-hover:scale-105">
            <span
              className={`text-3xl sm:text-4xl font-black font-mono tracking-wider ${
                isEven
                  ? "bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 bg-clip-text text-transparent dark:from-white dark:via-orange-200 dark:to-[#ffaa00]"
                  : "bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 bg-clip-text text-transparent dark:from-white dark:via-blue-200 dark:to-[#60a5fa]"
              }`}
            >
              {member.initials}
            </span>
          </div>

          <span className="mt-4 inline-flex items-center rounded-full bg-white/60 dark:bg-white/[0.06] backdrop-blur-sm border border-black/5 dark:border-white/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300">
            {member.department.split("&")[0].trim()}
          </span>
        </div>
      )}

      {/* Integrated Bottom Vignette & Typography */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end bg-gradient-to-t from-slate-950/95 via-slate-950/75 via-50% to-transparent p-5 sm:p-6 pt-24 text-left transition-all duration-300">
        {/* Name (Bold White in both themes) */}
        <h3 className="text-xl sm:text-2xl font-extrabold !text-white tracking-tight drop-shadow-md">
          {member.name}
        </h3>

        {/* Role (Readable white subtitle) */}
        <p className="mt-0.5 text-xs sm:text-sm font-medium !text-white/95 drop-shadow-sm">
          {member.role}
        </p>

        {/* Department Eyebrow */}
        <p className="mt-1 text-[11px] font-mono uppercase tracking-wider text-[#ffaa00] font-semibold drop-shadow-sm">
          {member.department}
        </p>

        {/* Narrative Bio & Specialties (Smoothly revealed on hover on desktop, or tap on mobile) */}
        <div
          className={`grid transition-all duration-400 ease-in-out ${
            isExpanded
              ? "grid-rows-[1fr]"
              : "grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]"
          }`}
        >
          <div className="overflow-hidden">
            <p className="mt-2 text-xs !text-white/95 leading-relaxed font-light line-clamp-3">
              {member.bio}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {member.specialties.map((spec) => (
                <span
                  key={spec}
                  className="rounded-full bg-white/20 backdrop-blur-md border border-white/25 px-2.5 py-0.5 text-[10px] font-medium !text-white shadow-sm"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Touch device helper hint */}
        <div className="lg:hidden mt-2 pt-1 border-t border-white/10 flex items-center justify-between text-[11px] font-medium text-white/70">
          <span>{isExpanded ? "Tap to collapse" : "Tap for bio & skills"}</span>
          <span className="text-[#ffaa00] text-xs font-bold">{isExpanded ? "▲" : "▼"}</span>
        </div>
      </div>
    </div>
  );
}

export function TeamSection() {
  return (
    <Section variant="surface">
      <Container>
        {/* Editorial Section Header with Top-Left Ambient Warm Glow */}
        <div className="relative mb-12 sm:mb-16 max-w-2xl text-left">
          {/* Subtle warm ambient aura matching reference screenshot */}
          <div
            className="pointer-events-none absolute -top-16 -left-12 h-64 w-64 rounded-full bg-gradient-to-br from-orange-400/20 via-amber-300/10 to-transparent blur-3xl dark:from-orange-500/10 dark:via-transparent"
            aria-hidden="true"
          />

          <Reveal>
            <div className="q9-eyebrow mb-2">
              <span>{teamContent.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {teamContent.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed">
              {teamContent.subtitle}
            </p>
          </Reveal>
        </div>

        {/* 4-Column Responsive Grid with Alternating Shapes & Pastels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {teamMembers.map((member, index) => (
            <Reveal key={member.id} delay={0.1 * (index + 1)}>
              <TeamMemberCard member={member} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
