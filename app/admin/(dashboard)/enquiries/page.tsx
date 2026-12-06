import { unstable_rethrow } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import { listEnquiries, PAGE_SIZE } from "@/lib/admin/data";
import { enquiryStatuses, enquiryTypes } from "@/lib/contact";
import { EnquiryList, ErrorNote, PageTitle, fmt } from "@/components/admin/ui";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Enquiries" };

type SP = { type?: string; status?: string; q?: string; page?: string };

const titles: Record<string, string> = {
  project: "Projects",
  partnership: "Partnerships",
  business: "Business enquiries",
  general: "Contacts",
};

function qs(base: SP, patch: Partial<SP>) {
  const p = new URLSearchParams();
  const merged = { ...base, ...patch };
  for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
  const s = p.toString();
  return `/admin/enquiries${s ? `?${s}` : ""}`;
}

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const type = enquiryTypes.some((t) => t.value === sp.type) ? sp.type : undefined;
  const status = enquiryStatuses.some((s) => s.value === sp.status) ? sp.status : undefined;
  const q = sp.q?.slice(0, 80);
  const page = Number(sp.page) > 0 ? Number(sp.page) : 1;
  const base: SP = { type, status, q };

  let result;
  try {
    result = await listEnquiries({ type, status, q, page });
  } catch (e) {
    unstable_rethrow(e);
    return (
      <>
        <PageTitle eyebrow="Enquiries" title={type ? titles[type] : "All enquiries"} />
        <div className="mt-8">
          <ErrorNote message={(e as Error).message} />
        </div>
      </>
    );
  }
  const pages = Math.max(1, Math.ceil(result.count / PAGE_SIZE));

  return (
    <>
      <PageTitle
        eyebrow="Enquiries"
        title={type ? titles[type] : "All enquiries"}
        actions={
          <a
            href={`/admin/enquiries/export${type ? `?type=${type}` : ""}`}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-line-strong px-4 text-[13px] transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <Download aria-hidden className="size-3.5" strokeWidth={1.5} />
            Export CSV
          </a>
        }
      />

      {/* Filters — one row */}
      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          {[{ value: undefined, label: "Active" }, ...enquiryStatuses].map((s) => {
            const active = status === s.value;
            return (
              <Link
                key={s.label}
                href={qs(base, { status: s.value, page: undefined })}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
                  active ? "border-white bg-white text-black" : "border-line text-muted hover:text-white",
                )}
              >
                {s.label}
              </Link>
            );
          })}
        </div>
        <form className="relative lg:w-80" action="/admin/enquiries">
          {type && <input type="hidden" name="type" value={type} />}
          {status && <input type="hidden" name="status" value={status} />}
          <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search name, email, company, message"
            aria-label="Search enquiries"
            className="h-10 w-full rounded-full border border-line bg-ink-soft pl-9 pr-4 text-[14px] outline-none focus:border-white"
          />
        </form>
      </div>

      <p className="mt-6 text-[13px] text-muted">
        {fmt.format(result.count)} {result.count === 1 ? "enquiry" : "enquiries"}
        {!status && " (archived hidden)"}
      </p>

      <div className="mt-3 rounded-md border border-line bg-ink-soft px-4">
        <EnquiryList rows={result.rows} empty={q ? "No enquiries match your search." : "No enquiries here yet."} />
      </div>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-[13px]">
          {page > 1 ? (
            <Link href={qs(base, { page: String(page - 1) })} className="text-muted hover:text-white">
              ← Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="text-muted">
            Page {page} of {pages}
          </span>
          {page < pages ? (
            <Link href={qs(base, { page: String(page + 1) })} className="text-muted hover:text-white">
              Older →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}
