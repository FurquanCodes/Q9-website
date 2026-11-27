import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center bg-[#FFFDF9] dark:bg-[#090a0f] pt-32 pb-20 text-center">
      <Container className="max-w-lg">
        <div className="mb-4 inline-flex items-center gap-2.5 justify-center">
          <span
            className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
            aria-hidden="true"
          />
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
            Page not found
          </span>
        </div>

        <p className="font-display text-6xl sm:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          404
        </p>

        <h1 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          This page doesn&apos;t exist
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          The link may have moved or been removed. Return home or reach out to {site.name} directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="q9-inner-on-dark inline-flex items-center gap-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-[#14110D]/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#121520] px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-white hover:border-[#ea580c]/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
