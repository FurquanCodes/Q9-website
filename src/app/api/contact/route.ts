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
  const hasPhone = Boolean(phone && phone.trim().length > 0);
  const safePhone = sanitizeHeaderValue(phone || "Not provided");
  const telHref = hasPhone ? safePhone.replace(/[^\d+]/g, "") : "";
  const safeSubject = sanitizeHeaderValue(subject);
  const receivedAt = new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Karachi",
  }).format(new Date());
  const replyHref = `mailto:${encodeURIComponent(safeEmail)}?subject=${encodeURIComponent(`Re: ${safeSubject}`)}`;

  const transporter = getTransporter(gmailUser, gmailAppPassword);

  const textBody = [
    `New contact form submission from ${site.name} website`,
    `Received: ${receivedAt} (PKT)`,
    "",
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Phone: ${safePhone}`,
    `Subject: ${safeSubject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const phoneHtml =
    hasPhone && telHref
      ? `<a href="tel:${escapeHtml(telHref)}" style="color: #0f172a; text-decoration: none; font-weight: 600;">${escapeHtml(safePhone)}</a>`
      : `<span style="color: #64748b;">Not provided</span>`;

  const htmlBody = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>New Website Inquiry — ${escapeHtml(site.name)}</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f4f5; padding: 24px 12px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e4e4e7; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);">
                <!-- Top Brand Accent Bar -->
                <tr>
                  <td style="height: 4px; background-color: #ff6a00; background-image: linear-gradient(90deg, #ea580c 0%, #ff6a00 55%, #f59e0b 100%); font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>

                <!-- Obsidian Brand Header -->
                <tr>
                  <td style="background-color: #090a0f; padding: 20px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td valign="middle">
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                            <tr>
                              <td valign="middle" style="width: 34px; height: 34px; background-color: #ff6a00; border-radius: 9px; text-align: center; font-weight: 800; font-size: 15px; color: #ffffff; letter-spacing: -0.02em;">
                                Q9
                              </td>
                              <td valign="middle" style="padding-left: 12px;">
                                <div style="font-size: 14px; font-weight: 800; color: #ffffff; letter-spacing: 0.05em; line-height: 1.2;">
                                  Q9 TECHNOLOGIES
                                </div>
                                <div style="font-size: 10px; font-weight: 600; color: #ff8c1a; letter-spacing: 0.16em; text-transform: uppercase; margin-top: 2px;">
                                  Simpler Tomorrow
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td align="right" valign="middle">
                          <span style="display: inline-block; padding: 5px 10px; border-radius: 9999px; background-color: #241710; border: 1px solid #7c2d12; color: #ff9f43; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;">
                            New Inquiry
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Main Body -->
                <tr>
                  <td style="padding: 26px 24px 22px 24px;">
                    <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; line-height: 1.3;">
                      New Website Inquiry
                    </h1>
                    <p style="margin: 6px 0 20px 0; font-size: 12px; color: #64748b;">
                      Received ${escapeHtml(receivedAt)} PKT &bull; via Contact Form
                    </p>

                    <!-- Sender Details Card -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #fafaf9; border: 1px solid #e7e5e4; border-radius: 12px; margin-bottom: 22px;">
                      <tr>
                        <td style="padding: 16px 18px;">
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size: 15px; line-height: 1.45;">
                            <tr>
                              <td style="padding: 8px 12px 8px 0; font-size: 14px; font-weight: 600; color: #64748b; width: 90px; vertical-align: top;">Name</td>
                              <td style="padding: 8px 0; font-size: 15.5px; font-weight: 700; color: #0f172a;">${escapeHtml(safeName)}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 12px 8px 0; font-size: 14px; font-weight: 600; color: #64748b; vertical-align: top; border-top: 1px solid #f0efed;">Email</td>
                              <td style="padding: 8px 0; font-size: 15px; border-top: 1px solid #f0efed;">
                                <a href="mailto:${escapeHtml(safeEmail)}" style="color: #ea580c; font-weight: 600; text-decoration: none;">${escapeHtml(safeEmail)}</a>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 12px 8px 0; font-size: 14px; font-weight: 600; color: #64748b; vertical-align: top; border-top: 1px solid #f0efed;">Phone</td>
                              <td style="padding: 8px 0; font-size: 15px; border-top: 1px solid #f0efed;">${phoneHtml}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 12px 8px 0; font-size: 14px; font-weight: 600; color: #64748b; vertical-align: top; border-top: 1px solid #f0efed;">Topic</td>
                              <td style="padding: 8px 0; border-top: 1px solid #f0efed;">
                                <span style="display: inline-block; padding: 3px 10px; border-radius: 6px; background-color: #fff7ed; border: 1px solid #fed7aa; color: #c2410c; font-size: 13px; font-weight: 700;">
                                  ${escapeHtml(safeSubject)}
                                </span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Message Label -->
                    <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #64748b; margin-bottom: 8px;">
                      Message
                    </div>

                    <!-- Message Quote Card -->
                    <div style="background-color: #fffbf5; border: 1px solid #fde6c4; border-left: 4px solid #ea580c; border-radius: 10px; padding: 16px 18px; font-size: 15.5px; line-height: 1.65; color: #1e293b; white-space: pre-wrap;">${escapeHtml(message)}</div>

                    <!-- Quick Reply Button -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top: 24px;">
                      <tr>
                        <td style="border-radius: 10px; background-color: #ea580c;">
                          <a href="${escapeHtml(replyHref)}" style="display: inline-block; padding: 11px 22px; font-size: 13.5px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 10px;">
                            Reply to ${escapeHtml(safeName)} &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #fafaf9; border-top: 1px solid #e7e5e4; padding: 16px 24px; text-align: center;">
                    <p style="margin: 0; font-size: 11.5px; color: #64748b; line-height: 1.5;">
                      <strong style="color: #0f172a;">${escapeHtml(site.name)}</strong> &bull; ${escapeHtml(site.address.line1)}, ${escapeHtml(site.address.city)}
                    </p>
                    <p style="margin: 4px 0 0 0; font-size: 11px; color: #94a3b8;">
                      <a href="${escapeHtml(site.url)}" style="color: #ea580c; text-decoration: none; font-weight: 600;">q9technologies.com</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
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
