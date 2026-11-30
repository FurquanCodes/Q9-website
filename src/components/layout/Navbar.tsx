"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, LayoutGroup } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { QuoteModal } from "@/components/contact/QuoteModal";
import { navLinks, NavItem } from "@/config/nav";
import { features } from "@/config/features";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();
  const shouldReduceMotion = useHydratedReducedMotion();

  const handleCloseMobile = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  useEffect(() => {
    let scrollRafId = 0;

    const updateScrollState = () => {
      scrollRafId = 0;
      const currentY = Math.max(0, window.scrollY);
      const nextScrolled = currentY > 20;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (currentY < 80) {
        setIsHidden((prev) => (prev ? false : prev));
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 8) return;

      if (delta > 8) {
        setIsHidden((prev) => (prev ? prev : true));
      } else if (delta < -8) {
        setIsHidden((prev) => (prev ? false : prev));
      }

      lastScrollYRef.current = currentY;
    };

    const handleScroll = () => {
      if (scrollRafId) return;
      scrollRafId = window.requestAnimationFrame(updateScrollState);
    };

    lastScrollYRef.current = Math.max(0, window.scrollY);
    const initRafId = window.requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initRafId);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const activeLinks: NavItem[] = navLinks;
  const desktopLinks = activeLinks.filter((item) => item.href !== "/contact");
  const shouldHide = isHidden && !isMobileOpen && !isQuoteOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none transition-[transform,opacity] duration-300 ease-out",
          shouldHide
            ? shouldReduceMotion
              ? "opacity-0"
              : "-translate-y-[125%] opacity-0"
            : "translate-y-0 opacity-100"
        )}
      >
        <div
          style={{ animationDelay: "40ms" }}
          className={cn(
            "q9-nav-enter relative mx-auto flex items-center justify-between gap-2 sm:gap-4 rounded-full h-14 sm:h-[62px] px-2.5 sm:px-3.5 will-change-transform transition-[max-width,background-color,border-color,box-shadow] duration-300 backdrop-blur-sm sm:backdrop-blur-md ring-1 ring-inset ring-white dark:ring-white/[0.12]",
            shouldHide ? "pointer-events-none" : "pointer-events-auto",
            isScrolled
              ? "max-w-[940px] bg-white/96 dark:bg-[#1D202B]/96 border border-[#14110D]/[0.15] dark:border-white/[0.26] shadow-[0_2px_6px_rgba(20,17,13,0.06),0_18px_42px_-12px_rgba(20,17,13,0.18)] dark:shadow-[0_14px_40px_-8px_rgba(0,0,0,0.88),0_0_24px_-8px_rgba(245,158,11,0.16)]"
              : "max-w-5xl bg-white/94 dark:bg-[#1B1D26]/95 border border-[#14110D]/[0.11] dark:border-white/[0.22] shadow-[0_1px_2px_rgba(20,17,13,0.05),0_12px_32px_-10px_rgba(20,17,13,0.12)] dark:shadow-[0_14px_40px_-8px_rgba(0,0,0,0.85),0_0_24px_-8px_rgba(245,158,11,0.14)]"
          )}
        >
          {/* Delicate Top Specular Rim Light */}
          <div
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/55 dark:via-amber-300/75 to-transparent"
            aria-hidden="true"
          />

          {/* Left: Compact Brand Logo */}
          <Logo compact className="pl-1.5 sm:pl-2 shrink-0" />

          {/* Center: Recessed Machined Link Track */}
          <nav
            className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#F5F1EB]/85 dark:bg-white/[0.06] border border-[#14110D]/[0.07] dark:border-white/[0.1] p-1"
            aria-label="Main Navigation"
          >
            <LayoutGroup id="q9-floating-nav">
              {desktopLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]",
                      isActive
                        ? "text-[#0f172a] dark:text-white font-bold"
                        : "text-slate-600 dark:text-zinc-200 font-semibold hover:text-[#0f172a] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.08]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="q9-nav-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.15 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-full bg-white dark:bg-[#2A2E3D] border border-[#14110D]/[0.09] dark:border-amber-400/45 shadow-[0_1px_3px_rgba(20,17,13,0.08)] dark:shadow-[0_2px_12px_-2px_rgba(245,158,11,0.28)]"
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <span
                        className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fbbf24]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </LayoutGroup>
          </nav>

          {/* Right: Circular ThemeToggle, Concentric Pill CTA & Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle className="!h-9 !w-9 !rounded-full !border-[#14110D]/[0.11] dark:!border-white/[0.18] !bg-white/85 dark:!bg-white/[0.08] hover:!border-amber-400/55 !shadow-none" />

            {features.quoteModal ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsQuoteOpen(true)}
                className="hidden sm:inline-flex group !h-9 sm:!h-10 !px-4 sm:!px-5 text-xs sm:text-[13px] font-bold text-white"
              >
                <span className="relative z-10 text-white">Contact us</span>
                <ArrowRight
                  className="relative z-10 ml-1.5 h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            ) : (
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="hidden sm:inline-flex group !h-9 sm:!h-10 !px-4 sm:!px-5 text-xs sm:text-[13px] font-bold text-white"
              >
                <span className="relative z-10 text-white">Contact us</span>
                <ArrowRight
                  className="relative z-10 ml-1.5 h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#14110D]/[0.11] dark:border-white/[0.18] bg-white/85 dark:bg-white/[0.08] text-slate-800 dark:text-white transition-colors hover:border-amber-400/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a00] lg:hidden cursor-pointer"
              aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileOpen ? (
                <X className="h-5 w-5 text-[#ff7a00]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileMenu
        isOpen={isMobileOpen}
        onClose={handleCloseMobile}
        links={activeLinks}
      />

      {/* Quote Modal (Active when features.quoteModal is true) */}
      {features.quoteModal && (
        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={() => setIsQuoteOpen(false)}
        />
      )}
    </>
  );
}
