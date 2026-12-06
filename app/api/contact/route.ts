import { NextResponse } from "next/server";
import { contactSchema, enquiryTypes } from "@/lib/contact";

/**
 * Contact endpoint.
 *
 * Validates input server-side and delivers it via Resend's HTTP API when
 * RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are configured.
 * Without them it returns 503 `not_configured` — the form tells the visitor
 * the truth instead of pretending the message was sent.
 */

export const runtime = "nodejs";

// Very small in-memory rate limit (per server instance).
const hits = new Map<string, { count: number; reset: number }>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fields[key]) fields[key] = issue.message;
    }
    return NextResponse.json({ error: "validation", fields }, { status: 422 });
  }

  const data = parsed.data;

  // Honeypot filled → silently accept without sending.
  if (data.website) return NextResponse.json({ ok: true });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const typeLabel = enquiryTypes.find((t) => t.value === data.type)?.label ?? data.type;
  const subject = `[${typeLabel}] New enquiry from ${data.name}`;
  const text = [
    `Type: ${typeLabel}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "—"}`,
    "",
    data.message,
  ].join("\n");
  const html = `<p><strong>Type:</strong> ${escapeHtml(typeLabel)}<br/><strong>Name:</strong> ${escapeHtml(
    data.name,
  )}<br/><strong>Email:</strong> ${escapeHtml(data.email)}<br/><strong>Company:</strong> ${escapeHtml(
    data.company || "—",
  )}</p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      console.error("Contact delivery failed", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact delivery error", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
