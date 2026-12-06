import Link from "next/link";
import type { ReactNode } from "react";
import { enquiryStatuses, enquiryTypes, type EnquiryStatus, type EnquiryType } from "@/lib/contact";
import type { Enquiry, TopRow } from "@/lib/admin/data";
import { TZ } from "@/lib/admin/data";
import { cn } from "@/lib/cn";

export const fmt = new Intl.NumberFormat("en");

export function formatDate(iso: string, withTime = true) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(iso));
}

export function PageTitle({ eyebrow, title, actions }: { eyebrow: string; title: string; actions?: ReactNode }) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow text-muted">{eyebrow}</p>
        <h1 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">{title}</h1>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

/** Hero-number tile: a label, one big value, an optional sub-line. */
export function StatTile({ label, value, sub, href }: { label: string; value: number | string; sub?: string; href?: string }) {
  const body = (
    <>
      <p className="eyebrow text-muted">{label}</p>
      <p className="display mt-4 text-[2.4rem] leading-none tabular-nums">{typeof value === "number" ? fmt.format(value) : value}</p>
      {sub && <p className="mt-2 text-[13px] text-muted">{sub}</p>}
    </>
  );
  const cls = "block rounded-md border border-line bg-ink-soft p-5 transition-colors";
  return href ? (
    <Link href={href} className={cn(cls, "hover:border-line-strong hover:bg-surface")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Panel({ title, children, action, className }: { title: string; children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-md border border-line bg-ink-soft", className)}>
      <header className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="text-[14px] font-medium">{title}</h2>
        {action}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

/** Ranked list with an inline bar — doubles as the accessible table view. */
export function TopTable({ rows, label = "Item", empty = "No data yet." }: { rows: TopRow[]; label?: string; empty?: string }) {
  if (!rows.length) return <p className="text-[14px] text-muted">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.views), 1);
  return (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="text-left text-muted">
          <th className="pb-2 font-normal">{label}</th>
          <th className="pb-2 text-right font-normal">Views</th>
          <th className="pb-2 pl-4 text-right font-normal">Visitors</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-t border-line">
            <td className="relative max-w-0 py-2 pr-3">
              <span
                aria-hidden
                className="absolute inset-y-1 left-0 rounded-r-[4px] bg-white/[0.08]"
                style={{ width: `${(r.views / max) * 100}%` }}
              />
              <span className="relative block truncate pl-2" title={r.label}>
                {r.label}
              </span>
            </td>
            <td className="py-2 text-right tabular-nums">{fmt.format(r.views)}</td>
            <td className="py-2 pl-4 text-right tabular-nums text-muted">{fmt.format(r.visitors)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const statusStyle: Record<EnquiryStatus, string> = {
  new: "bg-white text-black",
  in_progress: "border border-white/60 text-white",
  replied: "border border-white/25 text-white/70",
  archived: "border border-dashed border-white/20 text-white/40",
};

export function StatusPill({ status }: { status: EnquiryStatus }) {
  return (
    <span className={cn("inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-medium", statusStyle[status])}>
      {enquiryStatuses.find((s) => s.value === status)?.label ?? status}
    </span>
  );
}

export function TypeLabel({ type }: { type: EnquiryType }) {
  return <span className="eyebrow text-muted">{enquiryTypes.find((t) => t.value === type)?.label ?? type}</span>;
}

export function EnquiryList({ rows, empty = "No enquiries yet." }: { rows: Enquiry[]; empty?: string }) {
  if (!rows.length) return <p className="py-10 text-center text-[14px] text-muted">{empty}</p>;
  return (
    <ul className="divide-y divide-line">
      {rows.map((e) => (
        <li key={e.id}>
          <Link
            href={`/admin/enquiries/${e.id}`}
            className={cn(
              "grid gap-2 px-1 py-4 transition-colors hover:bg-white/[0.03] md:grid-cols-[7rem_1fr_auto] md:items-center md:gap-6",
              e.status === "new" && "font-medium",
            )}
          >
            <TypeLabel type={e.type} />
            <div className="min-w-0">
              <p className="truncate text-[15px]">
                {e.name}
                {e.company && <span className="text-muted"> · {e.company}</span>}
              </p>
              <p className="mt-1 truncate text-[13px] font-normal text-muted">{e.message}</p>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <StatusPill status={e.status} />
              <span className="whitespace-nowrap text-[12px] font-normal text-muted">{formatDate(e.created_at)}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ErrorNote({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-md border border-white/25 bg-surface p-5 text-[14px] leading-relaxed">
      <p className="font-medium">Couldn&rsquo;t load data from Supabase.</p>
      <p className="mt-1 text-muted">{message}</p>
      <p className="mt-2 text-muted">Check that both SQL migrations have been run and the environment variables are set.</p>
    </div>
  );
}
