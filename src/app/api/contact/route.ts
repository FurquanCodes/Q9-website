import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/schema";
import { site } from "@/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequestLog = new Map<string, number[]>();

type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

let cachedTransporter: {
  key: string;
  transporter: MailTransporter;
} | null = null;

function getTransporter(user: string, pass: string): MailTransporter {
  const key = `${user}:${pass}`;
  if (cachedTransporter && cachedTransporter.key === key) {
    return cachedTransporter.transporter;
  }
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  cachedTransporter = { key, transporter };
  return transporter;
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  for (const [key, timestamps] of ipRequestLog.entries()) {
    const recent = timestamps.filter((ts) => ts > windowStart);
    if (recent.length === 0) {
      ipRequestLog.delete(key);
    } else {
      ipRequestLog.set(key, recent);
    }
  }

  const timestamps = ipRequestLog.get(ip) ?? [];
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);
  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please wait a few minutes before trying again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (
    body &&
    typeof body === "object" &&
    "company_website" in body &&
    typeof (body as { company_website?: unknown }).company_website === "string" &&
    (body as { company_website: string }).company_website.trim().length > 0
  ) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message:
          parsed.error.issues[0]?.message ||
          "Please check your form details and try again.",
      },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || gmailUser || site.email;

  if (!gmailUser || !gmailAppPassword) {
    return NextResponse.json(
      {
        success: false,
        message: `Email service is not configured yet. Please email us directly at ${site.email}.`,
      },
      { status: 500 }
    );
  }

  const { name, email, phone, subject, message } = parsed.data;
  const safeName = sanitizeHeaderValue(name);
  const safeEmail = sanitizeHeaderValue(email);
  const safePhone = sanitizeHeaderValue(phone || "Not provided");
  const safeSubject = sanitizeHeaderValue(subject);

  const transporter = getTransporter(gmailUser, gmailAppPassword);

  const textBody = [
    `New contact form submission from ${site.name} website`,
    "",
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Phone: ${safePhone}`,
    `Subject: ${safeSubject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #18181b;">
      <h2 style="margin: 0 0 16px; font-size: 18px; border-bottom: 1px solid #e4e4e7; padding-bottom: 10px;">
        New Website Inquiry — ${escapeHtml(site.name)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 12px 6px 0; font-weight: 600; color: #52525b; width: 90px;">Name:</td>
          <td style="padding: 6px 0;">${escapeHtml(safeName)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 12px 6px 0; font-weight: 600; color: #52525b;">Email:</td>
          <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(safeEmail)}">${escapeHtml(safeEmail)}</a></td>
        </tr>
        <tr>
          <td style="padding: 6px 12px 6px 0; font-weight: 600; color: #52525b;">Phone:</td>
          <td style="padding: 6px 0;">${escapeHtml(safePhone)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 12px 6px 0; font-weight: 600; color: #52525b;">Subject:</td>
          <td style="padding: 6px 0;">${escapeHtml(safeSubject)}</td>
        </tr>
      </table>
      <div style="background: #f4f4f5; border-radius: 8px; padding: 14px 16px; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"${sanitizeHeaderValue(site.name)} Website" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: `"${safeName.replace(/"/g, "")}" <${safeEmail}>`,
      subject: `[Website Inquiry] ${safeSubject}`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you. Your message has been sent. We will get back to you soon.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      {
        success: false,
        message: `Unable to send your message right now. Please try again or email us directly at ${site.email}.`,
      },
      { status: 500 }
    );
  }
}
