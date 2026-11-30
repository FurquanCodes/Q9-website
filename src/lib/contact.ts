import { ContactFormData } from "./schema";
import { site } from "@/config/site";

export interface ContactSubmissionResult {
  success: boolean;
  message?: string;
  fallbackUsed?: boolean;
}

export async function submitContactForm(
  data: ContactFormData
): Promise<ContactSubmissionResult> {
  // If honeypot is filled, silently pretend success
  if (data.company_website && data.company_website.length > 0) {
    return { success: true };
  }

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (response.ok && result?.success) {
      return {
        success: true,
        message:
          result.message ||
          "Thank you. Your message has been sent. We will get back to you soon.",
      };
    }

    return {
      success: false,
      message:
        result?.message ||
        `Something went wrong. Please try again or email us directly at ${site.email}.`,
    };
  } catch {
    return {
      success: false,
      message: `Network error. Please try again or email us directly at ${site.email}.`,
    };
  }
}
