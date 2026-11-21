"use client";

import React from "react";
import { MapPin, Code2, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { homeContent } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

export function FactsStrip() {
  const credentials = homeContent.credentials;

  const credentialIcons = [
    <MapPin key="map" className="h-4 w-4 text-[#ea580c] dark:text-[#ff8c1a]" />,
    <Code2 key="code" className="h-4 w-4 text-[#d97706] dark:text-[#ffaa00]" />,
    <ShieldCheck key="shield" className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
    <Users key="users" className="h-4 w-4 text-blue-600 dark:text-blue-400" />,
  ];

  return (
    <section className="relative z-20 -mt-6 sm:-mt-10 mb-10 sm:mb-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0f111a] p-3 sm:p-5 shadow-lg dark:shadow-2xl">
            <div className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-white/[0.08] sm:grid-cols-2 lg:grid-cols-4 sm:divide-y-0 sm:divide-x sm:divide-slate-200 dark:sm:divide-white/[0.08]">
              {credentials.map((cred, idx) => (
                <div
                  key={cred.id}
                  className="p-4 sm:p-5 flex flex-col justify-between transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
                      {credentialIcons[idx] || credentialIcons[0]}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-mono">
                      {cred.label}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {cred.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
