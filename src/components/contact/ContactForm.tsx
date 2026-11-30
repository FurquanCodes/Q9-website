"use client";

import React, { useState, useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
  Lock,
} from "lucide-react";
import { contactFormSchema, ContactFormData } from "@/lib/schema";
import { submitContactForm } from "@/lib/contact";
import { site } from "@/config/site";
import { CONTACT_SUBJECTS, contactContent } from "@/content/contact";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

const EASE_OUT_UI = [0.23, 1, 0.32, 1] as const;

interface ContactFormProps {
  onSuccess?: () => void;
  isModal?: boolean;
}

export function ContactForm({ onSuccess, isModal = false }: ContactFormProps) {
  const [isBotTimeChecked, setIsBotTimeChecked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [isRateLimited, setIsRateLimited] = useState(false);
  const rateLimitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useHydratedReducedMotion();

  useEffect(() => {
    // 3-second anti-bot timer
    const botTimer = setTimeout(() => {
      setIsBotTimeChecked(true);
    }, 3000);

    return () => {
      clearTimeout(botTimer);
      if (rateLimitTimerRef.current) {
        clearTimeout(rateLimitTimerRef.current);
      }
    };
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "General inquiry",
      message: "",
      company_website: "",
    },
  });

  const messageValue = useWatch({ control, name: "message" }) || "";
  const selectedSubject = useWatch({ control, name: "subject" }) || "General inquiry";

  const onSubmit = async (data: ContactFormData) => {
    // 1. Time-on-page check: reject if submitted under 3 seconds (anti-bot)
    if (!isBotTimeChecked) {
      setSubmitStatus("error");
      setFeedbackMessage("Submission was too quick. Please take a moment and try again.");
      return;
    }

    if (isRateLimited) {
      setSubmitStatus("error");
      setFeedbackMessage("Please wait a moment before sending another message.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setFeedbackMessage("");

    try {
      const res = await submitContactForm(data);

      if (res.success) {
        setSubmitStatus("success");
        setFeedbackMessage(
          res.message ||
            "Thank you. Your message has been sent. We will get back to you soon."
        );
        reset();

        // 10-second client-side rate limit
        setIsRateLimited(true);
        if (rateLimitTimerRef.current) {
          clearTimeout(rateLimitTimerRef.current);
        }
        rateLimitTimerRef.current = setTimeout(() => {
          setIsRateLimited(false);
        }, 10000);

        if (onSuccess) {
          onSuccess();
        }
      } else {
        setSubmitStatus("error");
        setFeedbackMessage(
          res.message ||
            `Something went wrong. Please try again or email us directly at ${site.email}.`
        );
      }
    } catch {
      setSubmitStatus("error");
      setFeedbackMessage(
        `Something went wrong. Please try again or email us directly at ${site.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitStatus("idle");
    setFeedbackMessage("");
    reset();
  };

  const wrapperClass = isModal
    ? "relative space-y-5"
    : "relative rounded-[24px] border border-[#14110D]/[0.10] dark:border-white/[0.10] bg-white dark:bg-[#121520] p-6 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(20,17,13,0.04),0_16px_40px_-14px_rgba(20,17,13,0.10)] dark:shadow-[0_20px_50px_-16px_rgba(0,0,0,0.72)]";

  return (
    <AnimatePresence mode="wait">
      {submitStatus === "success" ? (
        <motion.div
          key="contact-success"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.32, ease: EASE_OUT_UI }}
          className={cn(
            "rounded-[24px] border border-emerald-500/30 bg-white dark:bg-[#121520] p-8 sm:p-12 text-center shadow-[0_1px_2px_rgba(20,17,13,0.04),0_16px_40px_-14px_rgba(20,17,13,0.10)] dark:shadow-[0_20px_50px_-16px_rgba(0,0,0,0.72)]",
            isModal && "p-6 sm:p-8 border-0 shadow-none"
          )}
          aria-live="polite"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 mb-5 border border-emerald-500/25">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {contactContent.form.successTitle}
          </h3>
          <p className="mt-3 text-base text-slate-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
            {feedbackMessage}
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#14110D]/[0.14] dark:border-white/[0.14] bg-[#FAF8F4] dark:bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white hover:border-[#ea580c] dark:hover:border-[#ff7a00] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{contactContent.form.resetLabel}</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="contact-form"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT_UI }}
          onSubmit={handleSubmit(onSubmit)}
          className={wrapperClass}
          noValidate
        >
          {!isModal && (
            <div className="pb-6 mb-6 border-b border-[#14110D]/[0.08] dark:border-white/[0.08]">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {contactContent.form.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
                {contactContent.form.subtitle}
              </p>
            </div>
          )}

          {/* Error Announcement Banner */}
          <AnimatePresence>
            {submitStatus === "error" && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT_UI }}
                className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200"
                role="alert"
                aria-live="assertive"
              >
                <AlertCircle
                  className="h-5 w-5 shrink-0 mt-0.5 text-red-600 dark:text-red-400"
                  aria-hidden="true"
                />
                <p className="leading-snug">{feedbackMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Honeypot Field (Hidden from human visitors) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="company_website">Website URL (leave empty)</label>
            <input
              id="company_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("company_website")}
            />
          </div>

          <div className="space-y-6">
            {/* Subject Segmented Pill Selector */}
            <div>
              <span
                id="subject-group-label"
                className="block text-[13px] font-semibold text-slate-800 dark:text-zinc-200 mb-2.5"
              >
                Topic <span className="text-[#ea580c] dark:text-[#ff7a00]">*</span>
              </span>
              <input type="hidden" {...register("subject")} />
              <div
                role="radiogroup"
                aria-labelledby="subject-group-label"
                aria-invalid={errors.subject ? "true" : "false"}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className="flex flex-wrap gap-2"
              >
                {CONTACT_SUBJECTS.map((option) => {
                  const isActive = selectedSubject === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() =>
                        setValue("subject", option, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                      className={cn(
                        "rounded-xl px-3.5 py-2 text-xs sm:text-[13px] font-semibold border transition-[background-color,border-color,color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] active:scale-[0.98]",
                        isActive
                          ? "bg-[#ea580c] border-[#ea580c] q9-inner-on-dark shadow-[0_2px_8px_rgba(234,88,12,0.24)]"
                          : "bg-[#FAF9F6] dark:bg-[#0d1018] border-[#14110D]/[0.12] dark:border-white/[0.10] text-slate-700 dark:text-zinc-300 hover:border-[#ea580c]/50 hover:bg-white dark:hover:bg-white/[0.06]"
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.subject && (
                <p
                  id="subject-error"
                  className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  role="alert"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.subject.message}</span>
                </p>
              )}
            </div>

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[13px] font-semibold text-slate-800 dark:text-zinc-200 mb-2"
                >
                  Full name <span className="text-[#ea580c] dark:text-[#ff7a00]">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="q9-form-field w-full h-12 rounded-xl px-4 text-sm placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                  {...register("name")}
                />
                {errors.name && (
                  <p
                    id="name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    role="alert"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[13px] font-semibold text-slate-800 dark:text-zinc-200 mb-2"
                >
                  Email address <span className="text-[#ea580c] dark:text-[#ff7a00]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="q9-form-field w-full h-12 rounded-xl px-4 text-sm placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                  {...register("email")}
                />
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    role="alert"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Phone (Optional) */}
            <div>
              <label
                htmlFor="phone"
                className="block text-[13px] font-semibold text-slate-800 dark:text-zinc-200 mb-2"
              >
                Phone number{" "}
                <span className="text-xs font-normal text-slate-500 dark:text-zinc-400">
                  (Optional)
                </span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+92 300 0000000"
                aria-invalid={errors.phone ? "true" : "false"}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className="q9-form-field w-full h-12 rounded-xl px-4 text-sm placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                {...register("phone")}
              />
              {errors.phone && (
                <p
                  id="phone-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  role="alert"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone.message}</span>
                </p>
              )}
            </div>

            {/* Message with live counter */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="message"
                  className="block text-[13px] font-semibold text-slate-800 dark:text-zinc-200"
                >
                  Message <span className="text-[#ea580c] dark:text-[#ff7a00]">*</span>
                </label>
                <span
                  className={cn(
                    "text-xs tabular-nums",
                    messageValue.length > 1500
                      ? "text-red-600 dark:text-red-400 font-semibold"
                      : "text-slate-400 dark:text-zinc-500"
                  )}
                >
                  {messageValue.length} / 1500
                </span>
              </div>
              <textarea
                id="message"
                rows={isModal ? 4 : 5}
                placeholder="Share a brief overview of your project, timeline, or question..."
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="q9-form-field w-full min-h-[144px] rounded-xl px-4 py-3.5 text-sm leading-relaxed placeholder:text-slate-400 dark:placeholder:text-zinc-500 resize-y"
                {...register("message")}
              />
              {errors.message && (
                <p
                  id="message-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  role="alert"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message.message}</span>
                </p>
              )}
            </div>

            {/* Submit Row */}
            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
                <Lock className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-500 shrink-0" aria-hidden="true" />
                <span>{contactContent.form.reassurance}</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isRateLimited}
                className="group q9-inner-on-dark inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] dark:bg-[#ff6a00] dark:hover:bg-[#ff851a] text-sm sm:text-[15px] font-semibold shadow-[0_2px_10px_rgba(234,88,12,0.28)] hover:shadow-[0_6px_20px_rgba(234,88,12,0.38)] transition-[transform,background-color,box-shadow] duration-200 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:ring-offset-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{contactContent.form.submittingLabel}</span>
                  </>
                ) : (
                  <>
                    <span>{contactContent.form.submitLabel}</span>
                    <Send
                      className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
