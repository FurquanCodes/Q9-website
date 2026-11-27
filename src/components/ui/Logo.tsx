import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  compact?: boolean;
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a00] transition-transform duration-300 hover:scale-[1.02]",
        compact ? "rounded-full p-0.5" : "rounded-xl p-1",
        className
      )}
      aria-label="Q9 Technologies Home"
    >
      <div
        className={cn(
          "relative",
          compact ? "h-8 w-36 sm:h-9 sm:w-40" : "h-11 w-44 sm:h-12 sm:w-52"
        )}
      >
        {/* Dark Theme Logo (White "TECHNOLOGIES" on Obsidian Onyx) */}
        <Image
          src="/images/q9-logo-transparent.png"
          alt="Q9 Technologies — Simpler Tomorrow"
          fill
          priority
          sizes={
            compact
              ? "(max-width: 640px) 144px, 160px"
              : "(max-width: 640px) 176px, 208px"
          }
          className="hidden dark:block object-contain object-left"
        />
        {/* Light Theme Logo (Deep Slate "TECHNOLOGIES" on Platinum White) */}
        <Image
          src="/images/q9-logo-light.png"
          alt="Q9 Technologies — Simpler Tomorrow"
          fill
          priority
          sizes={
            compact
              ? "(max-width: 640px) 144px, 160px"
              : "(max-width: 640px) 176px, 208px"
          }
          className="block dark:hidden object-contain object-left"
        />
      </div>
    </Link>
  );
}
