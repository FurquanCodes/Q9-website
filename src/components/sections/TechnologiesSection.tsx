"use client";

import React from "react";
import { Smartphone, Layers, Database } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";

const techStacks = [
  {
    title: "iOS Development",
    description: "Native applications for iPhone and iPad built for smooth performance and fluid user experiences.",
    icon: <Smartphone className="h-6 w-6 text-[#ea580c] dark:text-[#ff8c1a]" />,
    iconBg: "bg-orange-500/10 border-orange-500/20",
    skills: ["Swift", "SwiftUI", "Core Data", "StoreKit", "Metal"],
  },
  {
    title: "Android Development",
    description: "Modern native Android applications optimized for responsive performance across diverse devices.",
    icon: <Layers className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    skills: ["Kotlin", "Jetpack Compose", "Room SQLite", "Coroutines", "CameraX"],
  },
  {
    title: "Web & Backend Systems",
    description: "Fast, reliable web platforms and cloud APIs to power mobile applications and administrative dashboards.",
    icon: <Database className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
    iconBg: "bg-blue-500/10 border-blue-500/20",
    skills: ["TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS"],
  },
];

export function TechnologiesSection() {
  return (
    <Section variant="alt" className="py-20 lg:py-24">
      <Container>
        {/* Simple & Clean Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-14">
            <div className="q9-eyebrow mb-2">
              <span>Technologies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Technologies We Work With
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
              We leverage modern, native, and scalable tools to build dependable software for our users and partners.
            </p>
          </div>
        </Reveal>

        {/* 3 Clean, Focused Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {techStacks.map((stack, idx) => (
            <Reveal key={stack.title} delay={0.1 * (idx + 1)}>
              <div className="flex flex-col justify-between h-full p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-[#ea580c]/50 dark:hover:border-[#ff7a00]/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border mb-5 ${stack.iconBg}`}>
                    {stack.icon}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {stack.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                    {stack.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {stack.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
