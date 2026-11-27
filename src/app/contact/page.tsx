import type { Metadata } from "next";
import { Clock, Globe } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";
import { constructMetadata, generateBreadcrumbsJsonLd } from "@/lib/seo";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Q9 Technologies. Contact our mobile software engineering studio via email, phone, LinkedIn, or visit our Rawalpindi HQ.",
  path: "/contact",
  keywords: [
    "contact Q9 Technologies",
    "software company Rawalpindi phone",
    "hire mobile app developers Pakistan",
    "Q9 Technologies address",
    "mobile app consultation",
  ],
});

export default function ContactPage() {
  const breadcrumbJsonLd = generateBreadcrumbsJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const { hero, channels, hours, location } = contactContent;

  const heroAside = (
    <div className="w-full lg:w-auto rounded-2xl border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-4 sm:p-5 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_26px_-10px_rgba(20,17,13,0.08)] dark:shadow-none">
      <div className="flex flex-col sm:flex-row lg:flex-col gap-4 sm:gap-6 lg:gap-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              {hero.availability.responseLabel}
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {hero.availability.responseValue}
            </p>
          </div>
        </div>

        <div className="hidden sm:block lg:hidden w-px bg-[#14110D]/[0.08] dark:bg-white/[0.08]" />

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-white/[0.05] border border-[#14110D]/[0.08] dark:border-white/[0.08] text-[#ea580c] dark:text-[#ff8c1a]">
            <Globe className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              {hero.availability.timezoneLabel}
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {hero.availability.timezoneValue}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Contact Hero */}
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        align="left"
        aside={heroAside}
      />

      {/* 2. Primary Split Workspace: Channels & Form */}
      <section className="relative bg-[#FBFAF8] dark:bg-[#0c0e15] py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left Column: Direct Channels & Studio Hours */}
            <div className="lg:col-span-5 space-y-5">
              <Reveal delay={0.05}>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-4">
                  {channels.heading}
                </h2>
                <ContactInfo />
              </Reveal>

              <Reveal delay={0.12}>
                <div className="rounded-[22px] border border-[#14110D]/[0.09] dark:border-white/[0.09] bg-white dark:bg-[#121520] p-5 sm:p-6 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_10px_28px_-12px_rgba(20,17,13,0.07)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center gap-2.5 mb-4">
                    <Clock
                      className="h-4 w-4 text-[#ea580c] dark:text-[#ff8c1a]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {hours.title}
                    </h3>
                  </div>

                  <dl className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-600 dark:text-zinc-400">
                        {hours.weekdaysLabel}
                      </dt>
                      <dd className="font-semibold text-slate-900 dark:text-white tabular-nums">
                        {hours.weekdaysValue}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-500 dark:text-zinc-400">
                        {hours.weekendLabel}
                      </dt>
                      <dd className="text-slate-600 dark:text-zinc-300 text-right">
                        {hours.weekendValue}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Contact Form (Primary Focal Point) */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Studio Location & Map */}
      <section className="relative bg-[#FFFDF9] dark:bg-[#090a0f] border-t border-[#14110D]/[0.07] dark:border-white/[0.07] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  className="h-[2px] w-4 rounded-full bg-[#ea580c] dark:bg-[#ff7a00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#ff8c1a]">
                  {location.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {location.title}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <MapEmbed />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
