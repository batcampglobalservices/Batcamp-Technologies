import { z } from "zod";
import { db, isDatabaseConfigured } from "@/lib/supabase/server";
import { browserOf, clientIp, countryOf, deviceOf, isBot, rateLimiter, visitorId } from "@/lib/request";

/**
 * Privacy-respecting page-view beacon. Stores the path, referrer host,
 * device class, browser, country (if the host provides it) and a daily-
 * rotating anonymous visitor hash. No cookies, no raw IPs.
 */

export const runtime = "nodejs";

const limited = rateLimiter(120, 60 * 1000);

const body = z.object({
  path: z.string().max(300).startsWith("/"),
  referrer: z.string().max(500).optional(),
  utm: z.string().max(100).optional(),
});

const none = () => new Response(null, { status: 204 });

export async function POST(request: Request) {
  if (!isDatabaseConfigured) return none();
  const ua = request.headers.get("user-agent");
  if (isBot(ua) || request.headers.get("dnt") === "1" || request.headers.get("sec-gpc") === "1") return none();
  if (limited(clientIp(request))) return none();

  let parsed;
  try {
    parsed = body.safeParse(JSON.parse(await request.text()));
  } catch {
    return none();
  }
  if (!parsed.success) return none();
  const { path, referrer, utm } = parsed.data;
  if (path.startsWith("/admin")) return none();

  let refHost: string | null = null;
  try {
    if (referrer) {
      const host = new URL(referrer).host.replace(/^www\./, "");
      const self = new URL(request.url).host.replace(/^www\./, "");
      refHost = host && host !== self ? host : null;
    }
  } catch {}

  const { error } = await db()
    .from("page_views")
    .insert({
      path: path.split("?")[0],
      referrer: refHost,
      utm_source: utm || null,
      device: deviceOf(ua!),
      browser: browserOf(ua!),
      country: countryOf(request),
      visitor_id: visitorId(request),
    });
  if (error) console.error("page view insert failed", error.message);
  return none();
}
