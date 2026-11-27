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

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="m3.609 1.814.004-.002A1.91 1.91 0 0 0 3 3.327v17.346c0 .61.275 1.155.71 1.517l.003.002 9.718-9.717v-.036L3.609 1.814zm11.13 8.358-2.264 2.264 2.264 2.264 2.668-1.528c.762-.437.762-1.144 0-1.58l-2.668-1.42zm-3.676-1.412L4.797 2.493a1.455 1.455 0 0 1 .846-.264c.386 0 .764.12 1.077.34l7.986 4.57-3.643 1.621zm0 6.478 3.643 1.622-7.986 4.569a1.983 1.983 0 0 1-1.077.34 1.455 1.455 0 0 1-.846-.263l6.266-6.268z" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialButtons = (
    <>
      <a
        href={site.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-xl border border-[#14110D]/[0.10] dark:border-white/10 bg-white dark:bg-[#121520] text-[#ea580c] dark:text-zinc-200 transition-colors hover:bg-[#ff6a00] hover:text-white dark:hover:bg-[#ff6a00] dark:hover:text-white hover:border-[#ff6a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a00]"
        aria-label="Q9 Technologies on LinkedIn"
      >
        <LinkedinIcon className="h-4 w-4 lg:h-5 lg:w-5" />
      </a>

      <a
        href={site.playStore}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-xl border border-[#14110D]/[0.10] dark:border-white/10 bg-white dark:bg-[#121520] text-[#ea580c] dark:text-zinc-200 transition-colors hover:bg-[#ff6a00] hover:text-white dark:hover:bg-[#ff6a00] dark:hover:text-white hover:border-[#ff6a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a00]"
        aria-label="ZYRO APPS by Q9 on Google Play"
        title="Google Play Developer Portfolio"
      >
        <GooglePlayIcon className="h-4 w-4 fill-current" />
      </a>
    </>
  );

  return (
    <footer className="relative bg-[#FBFAF8] dark:bg-[#090a0f] border-t border-[#14110D]/[0.08] dark:border-white/[0.08] pt-10 pb-8 lg:pt-16 lg:pb-12 overflow-hidden text-slate-600 dark:text-zinc-400">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 pb-8 lg:pb-12 border-b border-[#14110D]/[0.08] dark:border-white/[0.08]">
          {/* Column 1: Brand block (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-stretch lg:items-start">
            <div className="flex items-center justify-between gap-4 lg:block">
              <Logo showTagline />
              <div className="flex items-center gap-2 lg:hidden shrink-0">
                {socialButtons}
              </div>
            </div>

            <p className="mt-3.5 lg:mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400 max-w-sm">
              We engineer native mobile applications that solve everyday hassles, run fast, and respect your time.
            </p>

            <div className="hidden lg:flex mt-6 items-center gap-3">
              {socialButtons}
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
