"use client";

import React from "react";
import { MessageSquare, ShieldCheck, HeartHandshake, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    title: "Direct Collaboration",
    description: "We work directly alongside your team with transparent communication, frequent sprint updates, and clear milestones.",
    icon: <MessageSquare className="h-6 w-6 text-[#ea580c] dark:text-[#ff8c1a]" />,
    iconBg: "bg-orange-500/10 border-orange-500/20",
  },
  {
    title: "Full Code Ownership",
    description: "You retain 100% ownership of your intellectual property, repositories, design assets, and architecture blueprints.",
    icon: <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Ongoing Support",
    description: "We help launch your applications smoothly and stay available for post-launch maintenance, OS updates, and improvements.",
    icon: <HeartHandshake className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
    iconBg: "bg-blue-500/10 border-blue-500/20",
  },
];

export function CollaborationSection() {
  return (
    <Section variant="surface" className="py-20 lg:py-24">
      <Container>
        {/* Simple & Clean Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-14">
            <div className="q9-eyebrow mb-2">
              <span>Collaboration</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Working Together
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
              We partner with businesses and founders to turn ideas into reliable, practical mobile software.
            </p>
          </div>
        </Reveal>

        {/* 3 Clean Principle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {principles.map((item, idx) => (
            <Reveal key={item.title} delay={0.1 * (idx + 1)}>
              <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-[#ea580c]/50 dark:hover:border-[#ff7a00]/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl border mb-5 ${item.iconBg}`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Simple Bottom CTA Banner */}
        <Reveal delay={0.3}>
          <div className="mt-12 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Have a mobile project or idea?
              </h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                Reach out to discuss your requirements and how we can work together.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0 group">
              <span>Contact Us</span>
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
