import { NextResponse } from "next/server";
import { contactSchema, enquiryTypes, type ContactInput } from "@/lib/contact";
import { db, isDatabaseConfigured } from "@/lib/supabase/server";
import { clientIp, rateLimiter, visitorId } from "@/lib/request";

/**
 * Enquiry endpoint.
 *
 * 1. Validates input on the server (never trusts the client).
 * 2. Stores it in Supabase (`enquiries`) when the database is configured.
 * 3. Sends an email notification via Resend when that is configured.
 *
 * At least one destination must succeed, otherwise the visitor is told
 * plainly that their message was not sent.
 */

export const runtime = "nodejs";

const limited = rateLimiter(5, 10 * 60 * 1000);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function details(d: ContactInput) {
  const out: Record<string, string> = {};
  if (d.type === "project") {
    if (d.budget) out.budget = d.budget;
    if (d.timeline) out.timeline = d.timeline;
  }
  if (d.type === "partnership") {
    if (d.partnershipKind) out.partnershipKind = d.partnershipKind;
    if (d.website) out.website = d.website;
  }
  if (d.type === "business" && d.role) out.role = d.role;
  return out;
}

async function notify(d: ContactInput, extra: Record<string, string>) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return null;

  const typeLabel = enquiryTypes.find((t) => t.value === d.type)?.label ?? d.type;
  const rows: Array<[string, string]> = [
    ["Type", typeLabel],
    ["Name", d.name],
    ["Email", d.email],
    ["Company", d.company || "—"],
    ["Phone", d.phone || "—"],
    ...Object.entries(extra),
    ...(d.product ? ([["Product", d.product]] as Array<[string, string]>) : []),
  ];
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", d.message].join("\n");
  const html = `<p>${rows.map(([k, v]) => `<strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}`).join("<br/>")}</p><p style="white-space:pre-wrap">${escapeHtml(d.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
      reply_to: d.email,
      subject: `[${typeLabel}] New enquiry from ${d.name}`,
      text,
      html,
    }),
  });
  if (!res.ok) console.error("Contact email failed", res.status, await res.text().catch(() => ""));
  return res.ok;
}

export async function POST(request: Request) {
  if (limited(clientIp(request))) {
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

  const d = parsed.data;
  if (d.hp) return NextResponse.json({ ok: true }); // honeypot: pretend success, store nothing

  const extra = details(d);
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL,
  );
  if (!isDatabaseConfigured && !emailConfigured) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  let stored = false;
  if (isDatabaseConfigured) {
    const { error } = await db()
      .from("enquiries")
      .insert({
        type: d.type,
        name: d.name,
        email: d.email.toLowerCase(),
        company: d.company || null,
        phone: d.phone || null,
        message: d.message,
        details: extra,
        product: d.product || null,
        source_path: d.sourcePath || null,
        user_agent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
        visitor_id: visitorId(request),
      });
    if (error) console.error("Enquiry insert failed", error.message);
    stored = !error;
  }

  let emailed: boolean | null = null;
  try {
    emailed = await notify(d, extra);
  } catch (err) {
    console.error("Contact email error", err);
    emailed = false;
  }

  if (!stored && !emailed) {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
