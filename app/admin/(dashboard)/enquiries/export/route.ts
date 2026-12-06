import { getAdmin } from "@/lib/admin/auth";
import { allEnquiriesForExport } from "@/lib/admin/data";
import { enquiryTypes } from "@/lib/contact";

export const dynamic = "force-dynamic";

/** CSV cell: quoted, and neutralised against spreadsheet formula injection. */
function cell(v: unknown) {
  let s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  if (!(await getAdmin())) return new Response("Unauthorized", { status: 401 });

  const type = new URL(request.url).searchParams.get("type") ?? undefined;
  const safeType = enquiryTypes.some((t) => t.value === type) ? type : undefined;
  const rows = await allEnquiriesForExport(safeType);

  const cols = ["created_at", "type", "status", "name", "email", "company", "phone", "message", "details", "product", "source_path", "notes"] as const;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c as keyof typeof r])).join(","))].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);

  return new Response(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="batcamp-enquiries${safeType ? `-${safeType}` : ""}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
