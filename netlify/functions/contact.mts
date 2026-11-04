/**
 * Contact form backend, deployed by Netlify as a serverless function at POST /api/contact.
 *
 * It checks every field on the server with the same rules as the form, filters spam (a hidden
 * honeypot field, a minimum time on the page, a link limit and a per-visitor rate limit), then
 * emails the message through Resend with Reply-To set to the sender.
 *
 * Environment variables (Netlify: Site configuration > Environment variables):
 *   RESEND_API_KEY        Required. An API key from https://resend.com
 *   CONTACT_TO_EMAIL      Where messages go. Defaults to the email in src/content/site.ts.
 *   CONTACT_FROM_EMAIL    Sender on a domain verified in Resend, e.g. "Mansajandeep Singh <hello@rockytech.ca>".
 *                         It can't be a Gmail/Outlook address. Without a valid one, Resend's test sender is
 *                         used, which only delivers to the email address of the Resend account, so then set
 *                         CONTACT_TO_EMAIL to that address.
 *   CONTACT_CONFIRMATION  Set to "off" to stop the short "I got your message" email to the sender.
 *                         It is only sent when CONTACT_FROM_EMAIL is set.
 */
import { site } from "../../src/content/site";
import { HONEYPOT, inquiryOptions, validate, type ContactValues, type Inquiry } from "../../src/lib/contact";

export const config = { path: "/api/contact" };

/** Fewer than this many milliseconds between page load and sending means a bot. */
const MIN_FILL_MS = 2500;
const MAX_LINKS = 3;
const MAX_BODY_BYTES = 20_000;
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 5;

/**
 * Recent sends per visitor. This lives in memory, so it resets when Netlify starts a fresh copy of
 * the function; it's there to stop someone hammering the form, not as a hard quota.
 */
const recent = new Map<string, number[]>();

type ErrorCode = "method_not_allowed" | "forbidden" | "too_large" | "bad_request" | "invalid" | "rate_limited" | "not_configured" | "send_failed";

function json(body: Record<string, unknown>, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

const fail = (error: ErrorCode, status: number, extra: Record<string, unknown> = {}, headers?: Record<string, string>) =>
  json({ ok: false, error, ...extra }, status, headers);

function isRateLimited(key: string, now = Date.now()) {
  const hits = (recent.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) {
    recent.set(key, hits);
    return true;
  }
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return false;
}

const countLinks = (text: string) => (text.match(/https?:\/\/|www\./gi) ?? []).length;

/** "Name <you@domain.com>" or "you@domain.com", with exactly one @. */
const SENDER = /^(?:[^<>@]*<)?[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+>?$/;
/** Resend can't send from free mail providers: the domain has to be one you own and verified. */
const FREE_MAIL = /@(?:gmail|googlemail|outlook|hotmail|live|msn|yahoo|ymail|icloud|me|aol|proton|protonmail)\.[a-z.]+>?$/i;

/** CONTACT_FROM_EMAIL if it can work, otherwise undefined (and a warning in the function log). */
function configuredSender(): string | undefined {
  const value = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!value) return undefined;
  if (!SENDER.test(value) || FREE_MAIL.test(value)) {
    console.warn(
      `[contact] Ignoring CONTACT_FROM_EMAIL "${value}": it must be one address on a domain verified in Resend (not Gmail, Outlook and so on). Using Resend's test sender instead.`,
    );
    return undefined;
  }
  return value;
}

/** One line only: stops anything being smuggled into email headers. */
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

async function sendEmail(apiKey: string, email: Record<string, unknown>): Promise<string | null> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(email),
  });
  if (res.ok) return null;
  const detail = await res.text().catch(() => "");
  return `Resend responded ${res.status}: ${detail.slice(0, 300)}`;
}

function buildNotification(v: ContactValues, receivedAt: string) {
  const topic = inquiryOptions.find((o) => o.value === v.inquiry)?.label ?? "Message";
  const subject = `[Portfolio] ${topic}: ${oneLine(v.subject)}`;
  const text = [
    `New message from your portfolio contact form`,
    ``,
    `Topic:    ${topic}`,
    `From:     ${oneLine(v.name)} <${v.email}>`,
    `Subject:  ${oneLine(v.subject)}`,
    `Received: ${receivedAt}`,
    ``,
    v.message,
    ``,
    `Reply to this email to answer ${oneLine(v.name)} directly.`,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 16px 4px 0;color:#47534d;white-space:nowrap">${label}</td><td style="padding:4px 0;color:#0e1a14">${value}</td></tr>`;
  const html = `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.5;color:#0e1a14;max-width:640px">
  <p style="margin:0 0 12px;font-size:18px;font-weight:600">New message from your portfolio</p>
  <table style="border-collapse:collapse;margin-bottom:16px">
    ${row("Topic", escapeHtml(topic))}
    ${row("From", `${escapeHtml(oneLine(v.name))} &lt;<a href="mailto:${escapeHtml(v.email)}" style="color:#14573f">${escapeHtml(v.email)}</a>&gt;`)}
    ${row("Subject", escapeHtml(oneLine(v.subject)))}
    ${row("Received", escapeHtml(receivedAt))}
  </table>
  <div style="white-space:pre-wrap;border-left:3px solid #14573f;padding:8px 0 8px 14px;margin:0 0 16px">${escapeHtml(v.message)}</div>
  <p style="margin:0;color:#47534d;font-size:13px">Reply to this email to answer ${escapeHtml(oneLine(v.name))} directly.</p>
</div>`;
  return { subject, text, html };
}

/** Deliberately leaves out what the visitor typed, so the form can't be used to email other people arbitrary text. */
function buildConfirmation(name: string) {
  const first = escapeHtml(oneLine(name).split(" ")[0] || "there");
  const text = `Hi ${first},\n\nThanks for getting in touch. I've received your message and will reply to this email soon.\n\nMansajandeep Singh\n${site.url}`;
  const html = `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0e1a14;max-width:560px">
  <p>Hi ${first},</p>
  <p>Thanks for getting in touch. I've received your message and will reply to this email soon.</p>
  <p style="margin-top:20px">Mansajandeep Singh<br><a href="${site.url}" style="color:#14573f">${site.url.replace(/^https?:\/\//, "")}</a></p>
</div>`;
  return { subject: "Thanks, I got your message", text, html };
}

export default async function handler(req: Request, context?: { ip?: string }): Promise<Response> {
  if (req.method !== "POST") return fail("method_not_allowed", 405, {}, { Allow: "POST" });

  // Only accept posts from this site's own pages.
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(req.url).host) return fail("forbidden", 403);
    } catch {
      return fail("forbidden", 403);
    }
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return fail("too_large", 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("bad_request", 400);
  }

  const field = (key: string) => (typeof body[key] === "string" ? (body[key] as string).trim() : "");
  const values: ContactValues = {
    inquiry: field("inquiry") as Inquiry,
    name: field("name"),
    email: field("email"),
    subject: field("subject"),
    message: field("message"),
  };

  // Spam traps. Answer "ok" so bots don't learn anything, and send nothing.
  const elapsed = Number(body.elapsedMs);
  if (field(HONEYPOT) || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS || countLinks(values.message) > MAX_LINKS) {
    return json({ ok: true });
  }

  const errors = validate(values);
  if (Object.keys(errors).length > 0) return fail("invalid", 422, { fields: errors });

  const visitor = context?.ip || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(visitor)) return fail("rate_limited", 429, {}, { "Retry-After": String(RATE_WINDOW_MS / 1000) });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set, so the message could not be sent.");
    return fail("not_configured", 503);
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const fromEnv = configuredSender();
  const from = fromEnv || "Portfolio contact form <onboarding@resend.dev>";
  const receivedAt = new Date().toLocaleString("en-CA", { timeZone: "America/Edmonton", dateStyle: "medium", timeStyle: "short" });

  const error = await sendEmail(apiKey, { from, to: [to], reply_to: values.email, ...buildNotification(values, receivedAt) });
  if (error) {
    console.error(`[contact] ${error}`);
    return fail("send_failed", 502);
  }

  if (fromEnv && process.env.CONTACT_CONFIRMATION !== "off") {
    const confirmationError = await sendEmail(apiKey, { from: fromEnv, to: [values.email], reply_to: to, ...buildConfirmation(values.name) });
    if (confirmationError) console.error(`[contact] Confirmation email failed: ${confirmationError}`);
  }

  return json({ ok: true });
}
