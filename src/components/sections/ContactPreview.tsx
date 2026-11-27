"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { Mail, Phone, MapPin, ArrowRight, MessageSquareCode } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { site } from "@/config/site";
import { homeContent } from "@/content/home";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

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

export function ContactPreview() {
  const { contactPreview } = homeContent;
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const isVisible = useInView(sectionRef, { amount: 0.05 });
  const shouldReduceMotion = useHydratedReducedMotion();

  const contactTiles = [
    {
      key: "email",
      href: `mailto:${site.email}`,
      external: false,
      label: "Email Studio",
      value: site.email,
      sublabel: "Direct founder reply",
      icon: Mail,
      iconClass: "bg-orange-500/10 border-orange-500/25 text-[#ea580c] dark:text-[#ff8c1a]",
      labelClass: "text-[#ea580c] dark:text-[#ff8c1a]",
      hoverTextClass: "group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]",
      ringClass: "focus-visible:ring-[#ff7a00]",
      spotlight: "rgba(234, 88, 12, 0.12)",
      breakAll: true,
    },
    {
      key: "phone",
      href: `tel:${site.phoneTel}`,
      external: false,
      label: "Phone & WhatsApp",
      value: site.phoneDisplay,
      sublabel: "Monday - Friday PKT",
      icon: Phone,
      iconClass: "bg-amber-500/10 border-amber-500/25 text-[#d97706] dark:bg-[#ff6a00]/10 dark:border-[#ff6a00]/25 dark:text-[#ff8533]",
      labelClass: "text-[#d97706] dark:text-[#ff8533]",
      hoverTextClass: "group-hover:text-[#d97706] dark:group-hover:text-[#ff8533]",
      ringClass: "focus-visible:ring-[#ff7a00]",
      spotlight: "rgba(255, 106, 0, 0.10)",
      breakAll: false,
    },
    {
      key: "location",
      href: site.mapLinkUrl,
      external: true,
      label: "Studio Location",
      value: `${site.address.line1}, ${site.address.city}`,
      sublabel: "Google Maps Pin",
      icon: MapPin,
      iconClass: "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400",
      labelClass: "text-emerald-600 dark:text-emerald-400",
      hoverTextClass: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
      ringClass: "focus-visible:ring-emerald-400",
      spotlight: "rgba(16, 185, 129, 0.12)",
      breakAll: false,
    },
    {
      key: "linkedin",
      href: site.linkedin,
      external: true,
      label: "LinkedIn Official",
      value: "Connect on LinkedIn",
      sublabel: "Follow studio updates",
      icon: LinkedinIcon,
      iconClass: "bg-sky-500/10 border-sky-500/25 text-sky-600 dark:text-sky-400",
      labelClass: "text-sky-600 dark:text-sky-400",
      hoverTextClass: "group-hover:text-sky-600 dark:group-hover:text-sky-400",
      ringClass: "focus-visible:ring-sky-400",
      spotlight: "rgba(14, 165, 233, 0.12)",
      breakAll: false,
    },
  ];

  return (
    <Section id="contact-preview" variant="alt" className="q9-section-perf dark:bg-[#0c0e15] dark:border-white/[0.07] py-10 sm:py-16 lg:py-22 relative overflow-hidden">
      <Container>
        <div ref={sectionRef}>
          <div className="mx-auto max-w-2xl text-center mb-14 lg:mb-16">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, ease: EASE_OUT_UI }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 dark:border-white/10 bg-white dark:bg-white/[0.05] px-3.5 py-1.5 shadow-xs mb-4"
            >
              <MessageSquareCode className="h-3.5 w-3.5 text-[#d97706] dark:text-[#ff7a00]" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-slate-700 dark:text-zinc-300 font-mono">
                {contactPreview.eyebrow}
              </span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={isInView ? { opacity: 1, y: "0%" } : undefined}
                transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT_UI }}
              >
                {contactPreview.title}
              </motion.span>
            </h2>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT_UI }}
              className="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed"
            >
              {contactPreview.subtitle}
            </motion.p>
          </div>

          {/* 4 Cursor-Spotlight Communication Tiles (Center-Outward Symmetrical Wave) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {contactTiles.map((tile, idx) => {
              const Icon = tile.icon;
              const isInner = idx === 1 || idx === 2;
              const initialPose = shouldReduceMotion
                ? { opacity: 0 }
                : isInner
                  ? { opacity: 0, y: 16, scale: 0.95 }
                  : { opacity: 0, x: idx === 0 ? 18 : -18, scale: 0.95 };

              return (
                <motion.div
                  key={tile.key}
                  initial={initialPose}
                  animate={isInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
                  transition={{
                    duration: shouldReduceMotion ? 0.24 : 0.46,
                    delay: shouldReduceMotion ? 0 : isInner ? 0.08 : 0.18,
                    ease: EASE_OUT_UI,
                  }}
                >
                  <a
                    href={tile.href}
                    target={tile.external ? "_blank" : undefined}
                    rel={tile.external ? "noopener noreferrer" : undefined}
                    className={`block h-full focus-visible:outline-none focus-visible:ring-2 ${tile.ringClass} rounded-[24px] group`}
                  >
                    <SpotlightCard spotlightColor={tile.spotlight} className="h-full p-6 sm:p-7">
                      <div className="flex flex-col justify-between h-full">
                        <div>
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-xs mb-5 ${tile.iconClass} transition-transform duration-300 group-hover:scale-110`}
                          >
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </div>
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider font-mono ${tile.labelClass}`}
                          >
                            {tile.label}
                          </span>
                          <div
                            className={`mt-2 text-sm font-bold text-slate-900 dark:text-white leading-snug transition-colors ${tile.hoverTextClass} ${
                              tile.breakAll ? "break-all" : ""
                            }`}
                          >
                            {tile.value}
                          </div>
                        </div>

                        <div
                          className={`mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 transition-colors ${tile.hoverTextClass}`}
                        >
                          <span>{tile.sublabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </SpotlightCard>
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Big Action CTA */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: 0.4, ease: EASE_OUT_UI }}
            className="mt-14 text-center"
          >
            <Button
              href={contactPreview.ctaHref}
              variant="primary"
              size="lg"
              className="relative overflow-hidden group shadow-[0_10px_30px_rgba(234,88,12,0.35)] hover:shadow-[0_14px_38px_rgba(234,88,12,0.5)] transition-[transform,box-shadow] duration-200 active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              {isVisible && !shouldReduceMotion && (
                <motion.span
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 3.4, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{contactPreview.ctaText}</span>
              <ArrowRight className="relative z-10 ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
