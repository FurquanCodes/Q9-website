import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  isExternal = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none text-center";

  const sizeStyles = {
    sm: "h-9 px-4 text-xs tracking-wide",
    md: "h-10 sm:h-11 px-5 sm:px-6 text-sm tracking-wide",
    lg: "h-11 sm:h-12 px-6 sm:px-7 text-sm sm:text-base tracking-wide font-bold",
  };

  const variantStyles = {
    primary:
      "relative overflow-hidden bg-gradient-to-r from-[#ff6a00] via-[#ff7a00] to-[#ffaa00] text-white border border-[#ea580c]/30 ring-1 ring-inset ring-white/25 shadow-[0_1px_2px_rgba(20,17,13,0.12),0_10px_24px_-6px_rgba(234,88,12,0.4)] hover:shadow-[0_2px_4px_rgba(20,17,13,0.14),0_14px_30px_-6px_rgba(234,88,12,0.5)] hover:brightness-110 active:scale-[0.98]",
    secondary:
      "bg-white dark:bg-white/[0.04] text-slate-900 dark:text-white border border-[#14110D]/[0.12] dark:border-white/15 ring-1 ring-inset ring-white/80 dark:ring-white/[0.04] hover:bg-slate-50/90 dark:hover:bg-white/[0.08] hover:border-[#ff7a00]/55 hover:text-[#ea580c] dark:hover:text-white shadow-[0_1px_2px_rgba(20,17,13,0.06),0_6px_16px_-6px_rgba(20,17,13,0.08)] dark:shadow-none hover:shadow-[0_2px_4px_rgba(20,17,13,0.08),0_10px_22px_-6px_rgba(255,106,0,0.16)] active:scale-[0.98]",
    ghost:
      "bg-transparent text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]",
  };

  const combinedClass = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  const handleClick: React.MouseEventHandler<HTMLElement> | undefined = props.onClick
    ? (e) => props.onClick?.(e as unknown as React.MouseEvent<HTMLButtonElement>)
    : undefined;

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClass}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props["aria-label"]}
          onClick={handleClick}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={combinedClass}
        aria-label={props["aria-label"]}
        onClick={handleClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}
