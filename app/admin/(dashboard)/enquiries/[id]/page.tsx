import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { getEnquiry } from "@/lib/admin/data";
import { updateEnquiry } from "@/lib/admin/actions";
import { enquiryStatuses, enquiryTypes } from "@/lib/contact";
import { getProduct } from "@/lib/products";
import { StatusPill, formatDate } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Enquiry" };

const detailLabels: Record<string, string> = {
  budget: "Budget",
  timeline: "Timeline",
  partnershipKind: "Partnership",
  website: "Website",
  role: "Role",
};

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const e = await getEnquiry(id);
  if (!e) notFound();

  const typeLabel = enquiryTypes.find((t) => t.value === e.type)?.label ?? e.type;
  const product = e.product ? getProduct(e.product) : undefined;
  const subject = encodeURIComponent(`Re: your ${typeLabel.toLowerCase()} enquiry to Batcamp Technologies`);

  const facts: Array<[string, string]> = [
    ["Received", formatDate(e.created_at)],
    ["Type", typeLabel],
    ...(e.company ? ([["Company", e.company]] as Array<[string, string]>) : []),
    ...Object.entries(e.details ?? {}).map(([k, v]) => [detailLabels[k] ?? k, String(v)] as [string, string]),
    ...(product ? ([["Product", product.name]] as Array<[string, string]>) : []),
    ...(e.source_path ? ([["Came from", e.source_path]] as Array<[string, string]>) : []),
  ];

  return (
    <>
      <Link
        href={`/admin/enquiries?type=${e.type}`}
        className="eyebrow inline-flex items-center gap-2 text-muted hover:text-white"
      >
        <ArrowLeft aria-hidden className="size-3.5" strokeWidth={1.5} />
        Back to {typeLabel.toLowerCase()} enquiries
      </Link>

      <header className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <StatusPill status={e.status} />
            <span className="eyebrow text-muted">{typeLabel}</span>
          </div>
          <h1 className="display mt-4 text-[clamp(1.9rem,3vw,2.6rem)]">{e.name}</h1>
          <p className="mt-2 text-[15px] text-muted">{e.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${e.email}?subject=${subject}`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-black"
          >
            <Mail aria-hidden className="size-4" strokeWidth={1.5} />
            Reply by email
          </a>
          {e.phone && (
            <a
              href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px]"
            >
              <Phone aria-hidden className="size-4" strokeWidth={1.5} />
              {e.phone}
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="rounded-md border border-line bg-ink-soft p-6">
          <h2 className="eyebrow text-muted">Message</h2>
          <p className="mt-4 whitespace-pre-wrap text-[16px] leading-relaxed">{e.message}</p>
        </section>

        <div className="flex flex-col gap-6">
          <section className="rounded-md border border-line bg-ink-soft p-6">
            <h2 className="eyebrow text-muted">Details</h2>
            <dl className="mt-4 divide-y divide-line text-[14px]">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="break-words">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <form action={updateEnquiry} className="rounded-md border border-line bg-ink-soft p-6">
            <input type="hidden" name="id" value={e.id} />
            <fieldset>
              <legend className="eyebrow text-muted">Status</legend>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {enquiryStatuses.map((s) => (
                  <label
                    key={s.value}
                    className="cursor-pointer rounded-md border border-line px-3 py-2 text-center text-[13px] text-white/75 transition-colors hover:text-white has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-black"
                  >
                    <input type="radio" name="status" value={s.value} defaultChecked={e.status === s.value} className="sr-only" />
                    {s.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="eyebrow mt-6 block text-muted">
              Internal notes
              <textarea
                name="notes"
                defaultValue={e.notes ?? ""}
                rows={4}
                maxLength={5000}
                placeholder="Only visible to the Batcamp team."
                className="mt-2 w-full resize-y rounded-md border border-line-strong bg-black p-3 text-[14px] normal-case tracking-normal text-white outline-none focus:border-white"
              />
            </label>
            <button type="submit" className="mt-4 h-10 w-full rounded-full bg-white text-[14px] font-medium text-black">
              Save changes
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
