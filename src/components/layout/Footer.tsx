"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/config/site";
import { footerCompanyLinks, legalLinks } from "@/config/nav";
import { features } from "@/config/features";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8V10.9M7.86 6.8a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
    </svg>
  );
}

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="m3.609 1.814.004-.002A1.91 1.91 0 0 0 3 3.327v17.346c0 .61.275 1.155.71 1.517l.003.002 9.718-9.717v-.036L3.609 1.814zm11.13 8.358-2.264 2.264 2.264 2.264 2.668-1.528c.762-.437.762-1.144 0-1.58l-2.668-1.42zm-3.676-1.412L4.797 2.493a1.455 1.455 0 0 1 .846-.264c.386 0 .764.12 1.077.34l7.986 4.57-3.643 1.621zm0 6.478 3.643 1.622-7.986 4.569a1.983 1.983 0 0 1-1.077.34 1.455 1.455 0 0 1-.846-.263l6.266-6.268z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.582 7.186a2.506 2.506 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 7.186C2 8.746 2 12 2 12s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814ZM10 15V9l5.196 3L10 15Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  );
}

const socialItems = [
  {
    key: "playStore",
    href: site.playStore,
    label: "Q9 Technologies on Google Play",
    title: "Google Play",
    icon: GooglePlayIcon,
    hoverClass:
      "hover:bg-[#ea580c] hover:border-[#ea580c] dark:hover:bg-[#ff6a00] dark:hover:border-[#ff6a00] hover:shadow-[0_8px_20px_-6px_rgba(234,88,12,0.45)]",
  },
  {
    key: "linkedin",
    href: site.linkedin,
    label: "Q9 Technologies on LinkedIn",
    title: "LinkedIn",
    icon: LinkedinIcon,
    hoverClass:
      "hover:bg-[#0A66C2] hover:border-[#0A66C2] dark:hover:bg-[#0A66C2] dark:hover:border-[#0A66C2] hover:shadow-[0_8px_20px_-6px_rgba(10,102,194,0.45)]",
  },
  {
    key: "facebook",
    href: site.facebook,
    label: "Q9 Technologies on Facebook",
    title: "Facebook",
    icon: FacebookIcon,
    hoverClass:
      "hover:bg-[#1877F2] hover:border-[#1877F2] dark:hover:bg-[#1877F2] dark:hover:border-[#1877F2] hover:shadow-[0_8px_20px_-6px_rgba(24,119,242,0.45)]",
  },
  {
    key: "youtube",
    href: site.youtube,
    label: "Q9 Technologies on YouTube",
    title: "YouTube",
    icon: YoutubeIcon,
    hoverClass:
      "hover:bg-[#FF0000] hover:border-[#FF0000] dark:hover:bg-[#FF0000] dark:hover:border-[#FF0000] hover:shadow-[0_8px_20px_-6px_rgba(255,0,0,0.42)]",
  },
  {
    key: "instagram",
    href: site.instagram,
    label: "Q9 Technologies on Instagram",
    title: "Instagram",
    icon: InstagramIcon,
    hoverClass:
      "hover:bg-[#E1306C] hover:border-[#E1306C] dark:hover:bg-[#E1306C] dark:hover:border-[#E1306C] hover:shadow-[0_8px_20px_-6px_rgba(225,48,108,0.45)]",
  },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#FBFAF8] dark:bg-[#090a0f] border-t border-[#14110D]/[0.08] dark:border-white/[0.08] pt-10 pb-8 lg:pt-16 lg:pb-12 overflow-hidden text-slate-600 dark:text-zinc-400">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 pb-8 lg:pb-12 border-b border-[#14110D]/[0.08] dark:border-white/[0.08]">
          {/* Column 1: Brand block (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Logo showTagline />

            <p className="mt-3.5 lg:mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400 max-w-sm">
              We engineer native mobile applications that solve everyday hassles, run fast, and respect your time.
            </p>

            {/* Social & Store Links (Visible cleanly on both mobile & desktop) */}
            <div className="mt-5 lg:mt-6 flex flex-wrap items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.title}
                    className={`group flex h-10 w-10 items-center justify-center rounded-xl border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] text-[#ea580c] dark:text-zinc-200 shadow-[0_1px_2px_rgba(20,17,13,0.05),0_4px_10px_-4px_rgba(20,17,13,0.08)] dark:shadow-none transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 hover:!text-white active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a00] ${item.hoverClass}`}
                  >
                    <Icon className="h-[18px] w-[18px] transition-transform duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110 motion-reduce:transition-none" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900 dark:text-white mb-3.5 lg:mb-4">
              Company
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 lg:block lg:space-y-2.5">
              {footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-200 inline-block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl border border-[#14110D]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#121520] p-4 shadow-[0_1px_2px_rgba(20,17,13,0.04)] lg:p-0 lg:bg-transparent lg:dark:bg-transparent lg:border-0 lg:rounded-none lg:shadow-none">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900 dark:text-white mb-3.5 lg:mb-4">
              Contact
            </h3>
            <ul className="space-y-3 lg:space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center lg:items-start gap-3 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.07] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] lg:h-auto lg:w-auto lg:bg-transparent lg:dark:bg-transparent lg:border-0 lg:mt-0.5">
                    <Mail className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
                  </span>
                  <span className="break-words min-w-0 font-medium lg:font-normal">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="group flex items-center gap-3 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.07] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] lg:h-auto lg:w-auto lg:bg-transparent lg:dark:bg-transparent lg:border-0">
                    <Phone className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
                  </span>
                  <span className="font-medium lg:font-normal">{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-slate-600 dark:text-zinc-400">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.07] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a] lg:h-auto lg:w-auto lg:bg-transparent lg:dark:bg-transparent lg:border-0 lg:mt-0.5">
                    <MapPin className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
                  </span>
                  <span className="leading-snug text-xs sm:text-sm pt-1 lg:pt-0">{site.address.full}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Back-to-Top */}
        <div className="pt-6 lg:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-500">
          <p>© {currentYear} {site.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {(features.privacyPage || features.termsPage) &&
              legalLinks.map((legal) => (
                <Link
                  key={legal.href}
                  href={legal.href}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {legal.label}
                </Link>
              ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#14110D]/[0.10] dark:border-white/10 bg-white dark:bg-[#121520] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-zinc-300 transition-colors hover:border-[#ff7a00]/50 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3 text-[#ff7a00]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
