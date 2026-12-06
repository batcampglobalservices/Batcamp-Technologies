import "server-only";
import { db as rawDb } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin/auth";
import type { EnquiryStatus, EnquiryType } from "@/lib/contact";

export const TZ = process.env.ANALYTICS_TIMEZONE || "Africa/Lagos";

export type Enquiry = {
  id: string;
  created_at: string;
  type: EnquiryType;
  status: EnquiryStatus;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  message: string;
  details: Record<string, string>;
  product: string | null;
  source_path: string | null;
  notes: string | null;
  user_agent: string | null;
};

export type Daily = { day: string; views: number; visitors: number };
export type TopRow = { label: string; views: number; visitors: number };

/**
 * Every admin read goes through here: the session is verified (cached per
 * request) before the service-role client is handed out. Layout checks alone
 * aren't enough, because layouts don't re-run on every navigation.
 */
async function db() {
  await requireAdmin();
  return rawDb();
}

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();

function startOfToday() {
  // Midnight in the analytics timezone, expressed as an ISO instant.
  const now = new Date();
  const local = new Date(now.toLocaleString("en-US", { timeZone: TZ }));
  const offset = now.getTime() - local.getTime();
  local.setHours(0, 0, 0, 0);
  return new Date(local.getTime() + offset).toISOString();
}

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await (await db()).rpc(fn, args);
  if (error) throw new Error(`${fn}: ${error.message}`);
  return data as T;
}

const num = (v: unknown) => Number(v ?? 0);

export async function visitTotals() {
  const [today, week, month] = await Promise.all(
    [startOfToday(), daysAgo(7), daysAgo(30)].map((since) =>
      rpc<Array<{ views: number; visitors: number }>>("admin_visits_totals", { since }),
    ),
  );
  const pick = (r: Array<{ views: number; visitors: number }>) => ({
    views: num(r[0]?.views),
    visitors: num(r[0]?.visitors),
  });
  return { today: pick(today), week: pick(week), month: pick(month) };
}

export async function visitsDaily(days = 30): Promise<Daily[]> {
  const rows = await rpc<Daily[]>("admin_visits_daily", { days, tz: TZ });
  return rows.map((r) => ({ day: String(r.day), views: num(r.views), visitors: num(r.visitors) }));
}

export async function visitsTop(dim: "path" | "referrer" | "device" | "browser" | "country", days = 30, lim = 10) {
  const rows = await rpc<TopRow[]>("admin_visits_top", { dim, since: daysAgo(days), lim });
  return rows.map((r) => ({ label: r.label, views: num(r.views), visitors: num(r.visitors) }));
}

export async function enquiryCounts() {
  const rows = await rpc<Array<{ type: EnquiryType; status: EnquiryStatus; total: number }>>(
    "admin_enquiry_counts",
    {},
  );
  const byType: Record<string, number> = {};
  const byStatus: Record<string, number> = {};
  let total = 0;
  for (const r of rows) {
    const n = num(r.total);
    byType[r.type] = (byType[r.type] ?? 0) + n;
    byStatus[r.status] = (byStatus[r.status] ?? 0) + n;
    total += n;
  }
  return { byType, byStatus, total };
}

export const PAGE_SIZE = 25;

export async function listEnquiries(opts: {
  type?: string;
  status?: string;
  q?: string;
  page?: number;
}) {
  const page = Math.max(1, opts.page ?? 1);
  let query = (await db())
    .from("enquiries")
    .select("id, created_at, type, status, name, email, company, message, product", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  if (opts.type) query = query.eq("type", opts.type);
  if (opts.status) query = query.eq("status", opts.status);
  else query = query.neq("status", "archived");
  if (opts.q) {
    // Strip characters that have meaning in PostgREST filter syntax.
    const q = opts.q.replace(/[%,()*\\]/g, " ").trim().slice(0, 80);
    if (q) query = query.or(`name.ilike.%${q}%,email.ilike.%${q}%,company.ilike.%${q}%,message.ilike.%${q}%`);
  }

  const { data, error, count } = await query;
  if (error) throw new Error(error.message);
  return { rows: (data ?? []) as Enquiry[], count: count ?? 0, page };
}

export async function recentEnquiries(limit = 6) {
  const { data, error } = await (await db())
    .from("enquiries")
    .select("id, created_at, type, status, name, email, company, message, product")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []) as Enquiry[];
}

export async function getEnquiry(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data, error } = await (await db()).from("enquiries").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Enquiry | null;
}

export async function allEnquiriesForExport(type?: string) {
  let query = (await db()).from("enquiries").select("*").order("created_at", { ascending: false }).limit(5000);
  if (type) query = query.eq("type", type);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as Enquiry[];
}
