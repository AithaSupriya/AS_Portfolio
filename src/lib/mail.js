import { Resend } from "resend";
import nodemailer from "nodemailer";

/**
 * Unified outbound mail:
 * 1) Gmail SMTP (GMAIL_USER + GMAIL_APP_PASSWORD) — best for personal inbox send/receive
 * 2) Resend (RESEND_API_KEY + ADMIN_EMAIL) — API-based alternative
 */

export function getAdminEmail() {
  return (
    process.env.ADMIN_EMAIL ||
    process.env.GMAIL_USER ||
    ""
  ).trim();
}

export function isMailConfigured() {
  const gmail =
    Boolean(process.env.GMAIL_USER?.trim()) &&
    Boolean(process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ""));
  const resend =
    Boolean(process.env.RESEND_API_KEY?.trim()) && Boolean(getAdminEmail());
  return gmail || resend;
}

function getMailProvider() {
  if (
    process.env.GMAIL_USER?.trim() &&
    process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "")
  ) {
    return "gmail";
  }
  if (process.env.RESEND_API_KEY?.trim() && getAdminEmail()) {
    return "resend";
  }
  return null;
}

function normalizeAttachments(attachments = []) {
  return (attachments || [])
    .filter((a) => a && a.content)
    .map((a) => ({
      filename: a.filename || "attachment",
      content: Buffer.isBuffer(a.content) ? a.content : Buffer.from(a.content),
      contentType: a.contentType,
    }));
}

async function sendViaGmail({ from, to, subject, html, text, replyTo, attachments }) {
  const user = process.env.GMAIL_USER.trim();
  const pass = process.env.GMAIL_APP_PASSWORD.replace(/\s/g, "");
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const info = await transporter.sendMail({
    from: from || `Bhargavi Karre <${user}>`,
    to,
    subject,
    html,
    text,
    replyTo,
    attachments: normalizeAttachments(attachments).map((a) => ({
      filename: a.filename,
      content: a.content,
      contentType: a.contentType,
    })),
  });

  return { ok: true, provider: "gmail", id: info.messageId };
}

async function sendViaResend({ from, to, subject, html, text, replyTo, attachments }) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const fromAddress =
    from ||
    process.env.RESEND_FROM_EMAIL ||
    "Portfolio Contact <onboarding@resend.dev>";

  const { data, error } = await resend.emails.send({
    from: fromAddress,
    to,
    subject,
    html,
    text,
    replyTo,
    attachments: normalizeAttachments(attachments).map((a) => ({
      filename: a.filename,
      content: a.content,
    })),
  });

  if (error) {
    return { ok: false, provider: "resend", error: error.message || String(error) };
  }
  return { ok: true, provider: "resend", id: data?.id };
}

/**
 * @param {{
 *   to: string|string[],
 *   subject: string,
 *   html: string,
 *   text?: string,
 *   replyTo?: string,
 *   from?: string,
 *   attachments?: Array<{ filename?: string, content: Buffer|Uint8Array|string, contentType?: string }>
 * }} options
 */
export async function sendMail(options) {
  const provider = getMailProvider();
  if (!provider) {
    return { ok: false, provider: null, error: "Email is not configured" };
  }

  try {
    if (provider === "gmail") {
      return await sendViaGmail(options);
    }
    return await sendViaResend(options);
  } catch (err) {
    console.error("sendMail failed:", err);
    return {
      ok: false,
      provider,
      error: err?.message || "Failed to send email",
    };
  }
}

/** Notify admin when a client submits the contact form. */
export async function sendContactNotification({ name, email, message }) {
  const admin = getAdminEmail();
  if (!admin) {
    return { ok: false, error: "ADMIN_EMAIL / GMAIL_USER missing" };
  }

  const safe = (v) =>
    String(v)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const html = `
    <div style="font-family:sans-serif;max-width:600px;line-height:1.6">
      <h2 style="margin:0 0 12px;color:#111">New portfolio inquiry</h2>
      <p style="margin:0 0 8px"><strong>Name:</strong> ${safe(name)}</p>
      <p style="margin:0 0 8px"><strong>Email:</strong> <a href="mailto:${safe(email)}">${safe(email)}</a></p>
      <hr style="border:none;border-top:1px solid #eee;margin:16px 0" />
      <p style="white-space:pre-wrap;margin:0;color:#333">${safe(message)}</p>
    </div>
  `;

  const text = `New portfolio inquiry\n\nName: ${name}\nEmail: ${email}\n\n${message}`;

  return sendMail({
    to: admin,
    subject: `New message from ${name}`.slice(0, 180),
    html,
    text,
    replyTo: email,
  });
}

/** Send a reply / outbound message from you to a client. */
export async function sendClientEmail({ to, subject, html, text, attachments }) {
  const fromUser = process.env.GMAIL_USER?.trim() || getAdminEmail();
  return sendMail({
    to,
    subject,
    html,
    text,
    from: fromUser ? `Bhargavi Karre <${fromUser}>` : undefined,
    replyTo: fromUser || undefined,
    attachments,
  });
}
