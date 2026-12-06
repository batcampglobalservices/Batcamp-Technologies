import type { Product, WordmarkStyle } from "@/lib/products";
import { ProductMotif } from "./ProductMotif";
import { ProductShot } from "./ProductShot";
import { StatusBadge } from "./StatusBadge";
import { Parallax } from "@/components/motion/Interactive";
import { cn } from "@/lib/cn";

const wordmarkClass: Record<WordmarkStyle, string> = {
  display: "font-display font-semibold tracking-[-0.05em]",
  serif: "font-serif italic tracking-[-0.02em]",
  mono: "font-mono uppercase tracking-[0.08em] text-[0.62em]",
  wide: "font-display font-light uppercase tracking-[0.22em] text-[0.6em]",
  light: "font-display font-extralight tracking-[-0.03em]",
};

export function Wordmark({ product, className }: { product: Product; className?: string }) {
  return (
    <span className={className}>
      <span className={wordmarkClass[product.wordmark]}>{product.name}</span>
    </span>
  );
}

/**
 * The visual "cover" of a product: motif + wordmark inside a framed panel.
 * Used on the product index, cards and detail pages.
 */
export function ProductArt({
  product,
  index,
  className,
  showMeta = true,
  size = "md",
}: {
  product: Product;
  index?: number;
  className?: string;
  showMeta?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-surface",
        "after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.7)_100%)]",
        className,
      )}
    >
      <div className="absolute inset-0 hairline-grid opacity-60" aria-hidden />
      <Parallax amount={28} className="absolute -inset-y-[8%] inset-x-0">
        <div className="h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]">
          {product.images ? (
            <ProductShot
              src={product.images.desktop}
              alt={`${product.name} — screenshot`}
              sizes={size === "lg" ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 34vw, 100vw"}
            />
          ) : (
            <ProductMotif kind={product.motif} />
          )}
        </div>
      </Parallax>
      {product.images && showMeta && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10"
        />
      )}
      {showMeta && (
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-5 md:p-7">
          <div className="flex items-start justify-between">
            <span className="eyebrow text-white/60">
              {index !== undefined ? String(index + 1).padStart(2, "0") : product.category}
            </span>
            <StatusBadge status={product.status} />
          </div>
          <div className="flex items-end justify-between gap-4">
            <Wordmark
              product={product}
              className={cn(
                "leading-none",
                size === "lg" ? "text-[clamp(2.98rem,6.66vw,5.76rem)]" : size === "md" ? "text-4xl md:text-5xl" : "text-3xl",
              )}
            />
          </div>
        </div>
      )}
    </div>
  );
}
