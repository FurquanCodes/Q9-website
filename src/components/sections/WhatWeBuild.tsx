"use client";

import React from "react";
import Link from "next/link";
import { Camera, CheckSquare, Wrench, Sparkles, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";

const areas = [
  {
    title: "Photography Apps",
    description: "Creative visual tools like SLDR Photo Collage and Cam Trace AR designed for everyday creators.",
    icon: <Camera className="h-6 w-6 text-[#ea580c] dark:text-[#ff8c1a]" />,
    iconBg: "bg-orange-500/10 border-orange-500/20",
  },
  {
    title: "Productivity Tools",
    description: "Task and language assistants like AI Translator, Docket To-Do, and Expense Manager to keep life organized.",
    icon: <CheckSquare className="h-6 w-6 text-[#d97706] dark:text-[#ffaa00]" />,
    iconBg: "bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "Daily Utilities",
    description: "Essential mobile tools like Recoverit, MiPlay 4K, GPS GO, Flik Screen, and Files Manager built for speed.",
    icon: <Wrench className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Custom Solutions",
    description: "Purpose-built native mobile applications developed collaboratively for partners worldwide.",
    icon: <Sparkles className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
    iconBg: "bg-blue-500/10 border-blue-500/20",
  },
];

export function WhatWeBuild() {
  return (
    <Section id="what-we-build" variant="default" className="py-20 lg:py-24">
      <Container>
        {/* Simple & Clean Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-14">
            <div className="q9-eyebrow mb-2">
              <span>What We Build</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Practical Mobile Applications
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
              We engineer clean, reliable native apps across practical categories to make everyday life simpler.
            </p>
          </div>
        </Reveal>

        {/* 4 Clean, Balanced Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((item, idx) => (
            <Reveal key={item.title} delay={0.08 * (idx + 1)}>
              <div className="flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-[#ea580c]/50 dark:hover:border-[#ff7a00]/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border mb-5 ${item.iconBg}`}>
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-[#ea580c] dark:group-hover:text-[#ffaa00] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ea580c] dark:text-[#ffaa00] group-hover:gap-2 transition-all"
                  >
                    <span>View applications</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
