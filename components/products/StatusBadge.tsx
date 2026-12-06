import { statusMeta, type ProductStatus } from "@/lib/products";
import { cn } from "@/lib/cn";

/** Status is shown by shape as well as label — never colour alone. */
const dot: Record<ProductStatus, string> = {
  live: "bg-current",
  "open-source": "bg-current rounded-[1px]",
  "in-development": "bg-current opacity-60",
  venture: "border border-current bg-transparent",
  experiment: "border border-dashed border-current bg-transparent",
};

export function StatusBadge({
  status,
  tone = "dark",
  className,
}: {
  status: ProductStatus;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-2 rounded-full border px-3 text-[11px] font-medium uppercase tracking-[0.08em]",
        tone === "dark" ? "border-line-strong bg-black/60 text-white" : "border-black/15 text-black",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", dot[status], status === "live" && "motif-pulse")} aria-hidden />
      {statusMeta[status].label}
    </span>
  );
}
