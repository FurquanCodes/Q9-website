import React from "react";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import { homeContent } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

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

  return (
    <Section id="contact-preview" variant="alt" className="py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={contactPreview.eyebrow}
            title={contactPreview.title}
            subtitle={contactPreview.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Email */}
          <Reveal delay={0.08}>
            <a
              href={`mailto:${site.email}`}
              className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a00] rounded-2xl group"
            >
              <div className="flex flex-col h-full p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-[#ea580c]/50 dark:hover:border-[#ff7a00]/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#ea580c] dark:text-[#ff8c1a] mb-5">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#ea580c] dark:text-[#ff8c1a] font-mono">
                  Email Studio
                </span>
                <span className="mt-2 text-sm font-semibold text-slate-900 dark:text-white break-all transition-colors group-hover:text-[#ea580c] dark:group-hover:text-[#ff8c1a]">
                  {site.email}
                </span>
                <span className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
                  Direct reply from Nadir & team
                </span>
              </div>
            </a>
          </Reveal>

          {/* Phone */}
          <Reveal delay={0.16}>
            <a
              href={`tel:${site.phoneTel}`}
              className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffaa00] rounded-2xl group"
            >
              <div className="flex flex-col h-full p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-amber-500/50 dark:hover:border-[#ffaa00]/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#d97706] dark:text-[#ffaa00] mb-5">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#d97706] dark:text-[#ffaa00] font-mono">
                  Phone & WhatsApp
                </span>
                <span className="mt-2 text-sm font-semibold text-slate-900 dark:text-white transition-colors group-hover:text-[#d97706] dark:group-hover:text-[#ffaa00]">
                  {site.phoneDisplay}
                </span>
                <span className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
                  Monday to Friday, PKT
                </span>
              </div>
            </a>
          </Reveal>

          {/* Location */}
          <Reveal delay={0.24}>
            <a
              href={site.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-2xl group"
            >
              <div className="flex flex-col h-full p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-emerald-500/50 dark:hover:border-emerald-400/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 mb-5">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-mono">
                  Office Location
                </span>
                <span className="mt-2 text-sm font-semibold text-slate-900 dark:text-white leading-snug transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {site.address.line1}, {site.address.city}
                </span>
                <span className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
                  Open in Google Maps
                </span>
              </div>
            </a>
          </Reveal>

          {/* LinkedIn */}
          <Reveal delay={0.32}>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-2xl group"
            >
              <div className="flex flex-col h-full p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1017] shadow-sm hover:border-blue-500/50 dark:hover:border-blue-400/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 mb-5">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 font-mono">
                  LinkedIn
                </span>
                <span className="mt-2 text-sm font-semibold text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  Connect on LinkedIn
                </span>
                <span className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
                  Follow updates & openings
                </span>
              </div>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 text-center">
          <Reveal delay={0.4}>
            <Button href={contactPreview.ctaHref} variant="primary" size="lg" className="group">
              <span>{contactPreview.ctaText}</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
