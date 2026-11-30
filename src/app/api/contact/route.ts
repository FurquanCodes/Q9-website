import fs from "node:fs";
import path from "node:path";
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

let cachedLogoBuffer: Buffer | null | undefined;

function getLogoBuffer(): Buffer | null {
  if (cachedLogoBuffer !== undefined) return cachedLogoBuffer;
  try {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "images",
      "q9-logo-transparent.png"
    );
    cachedLogoBuffer = fs.existsSync(logoPath) ? fs.readFileSync(logoPath) : null;
  } catch {
    cachedLogoBuffer = null;
  }
  return cachedLogoBuffer;
}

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
  const logoBuffer = getLogoBuffer();
  const logoSrc = logoBuffer
    ? "cid:q9-logo"
    : `${request.nextUrl.origin}/images/q9-logo-transparent.png`;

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
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f4f5; padding: 12px 6px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e4e4e7;">
                <!-- Top Brand Accent Bar -->
                <tr>
                  <td style="height: 4px; background-color: #ff6a00; background-image: linear-gradient(90deg, #ea580c 0%, #ff6a00 55%, #f59e0b 100%); font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>

                <!-- Obsidian Brand Header -->
                <tr>
                  <td style="background-color: #090a0f; padding: 14px 18px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td valign="middle">
                          <a href="${escapeHtml(site.url)}" style="text-decoration: none; display: inline-block;">
                            <img
                              src="${escapeHtml(logoSrc)}"
                              alt="Q9 Technologies — Simpler Tomorrow"
                              width="144"
                              height="32"
                              style="display: block; height: 32px; width: auto; max-width: 155px; border: 0; color: #ffffff; font-size: 13px; font-weight: 700;"
                            />
                          </a>
                        </td>
                        <td align="right" valign="middle" style="padding-left: 8px;">
                          <span style="display: inline-block; padding: 4px 9px; border-radius: 9999px; background-color: #241710; border: 1px solid #7c2d12; color: #ff9f43; font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap;">
                            New Inquiry
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Main Body -->
                <tr>
                  <td style="padding: 20px 18px 20px 18px;">
                    <h1 style="margin: 0; font-size: 19px; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; line-height: 1.25;">
                      New Website Inquiry
                    </h1>
                    <p style="margin: 5px 0 16px 0; font-size: 12px; color: #64748b; line-height: 1.4;">
                      Received ${escapeHtml(receivedAt)} PKT &bull; via Contact Form
                    </p>

                    <!-- Sender Details Card (Stacked Mobile-Proof Rows) -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #fafaf9; border: 1px solid #e7e5e4; border-radius: 12px; margin-bottom: 18px;">
                      <tr>
                        <td style="padding: 4px 16px;">
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                            <tr>
                              <td style="padding: 9px 0;">
                                <div style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; margin-bottom: 2px;">Name</div>
                                <div style="font-size: 14px; font-weight: 700; color: #0f172a; line-height: 1.35; word-break: break-word;">${escapeHtml(safeName)}</div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 9px 0; border-top: 1px solid #eceae6;">
                                <div style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; margin-bottom: 2px;">Email</div>
                                <div style="font-size: 13.5px; line-height: 1.35; word-break: break-all;">
                                  <a href="mailto:${escapeHtml(safeEmail)}" style="color: #ea580c; font-weight: 600; text-decoration: none;">${escapeHtml(safeEmail)}</a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 9px 0; border-top: 1px solid #eceae6;">
                                <div style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; margin-bottom: 2px;">Phone</div>
                                <div style="font-size: 13.5px; line-height: 1.35;">${phoneHtml}</div>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 9px 0; border-top: 1px solid #eceae6;">
                                <div style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; margin-bottom: 4px;">Topic</div>
                                <div>
                                  <span style="display: inline-block; padding: 2px 9px; border-radius: 6px; background-color: #fff7ed; border: 1px solid #fed7aa; color: #c2410c; font-size: 12px; font-weight: 700;">
                                    ${escapeHtml(safeSubject)}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Message Label -->
                    <div style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; margin-bottom: 7px;">
                      Message
                    </div>

                    <!-- Message Quote Card -->
                    <div style="background-color: #fffbf5; border: 1px solid #fde6c4; border-left: 4px solid #ea580c; border-radius: 10px; padding: 14px 16px; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;">${escapeHtml(message)}</div>

                    <!-- Quick Reply Button -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top: 20px;">
                      <tr>
                        <td style="border-radius: 10px; background-color: #ea580c;">
                          <a href="${escapeHtml(replyHref)}" style="display: inline-block; padding: 10px 18px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 10px;">
                            Reply to ${escapeHtml(safeName)} &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #fafaf9; border-top: 1px solid #e7e5e4; padding: 14px 18px; text-align: center;">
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
      attachments: logoBuffer
        ? [
            {
              filename: "q9-logo.png",
              content: logoBuffer,
              contentType: "image/png",
              cid: "q9-logo",
              contentDisposition: "inline",
            },
          ]
        : undefined,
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
