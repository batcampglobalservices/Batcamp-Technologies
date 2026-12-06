import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { products, getProduct, statusMeta } from "@/lib/products";
import { ProductArt, Wordmark } from "@/components/products/ProductArt";
import { StatusBadge } from "@/components/products/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { ClipReveal } from "@/components/motion/Interactive";
import { DeviceStage } from "@/components/products/DeviceStage";
import { ButtonLink } from "@/components/ui/Button";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.category}`,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: `${product.name} — Batcamp Technologies`, description: product.summary },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const index = products.findIndex((p) => p.slug === product.slug);
  const next = products[(index + 1) % products.length];

  return (
    <>
      <section className="border-b border-line pt-16 md:pt-[72px]">
        <div className="container-x pb-12 pt-12 md:pb-16 md:pt-20">
          <Reveal y={0}>
            <Link
              href="/products"
              className="group eyebrow inline-flex items-center gap-2 text-muted transition-colors hover:text-white"
            >
              <ArrowLeft
                aria-hidden
                className="size-3.5 transition-transform duration-500 group-hover:-translate-x-1"
                strokeWidth={1.5}
              />
              All products
            </Link>
          </Reveal>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow text-muted">
                {String(index + 1).padStart(2, "0")} — {product.category}
                {product.formerly && <span className="text-white/40"> · Formerly {product.formerly}</span>}
              </p>
              <h1 className="mt-6 text-[clamp(3.4rem,8.88vw,7.92rem)] leading-[0.85]">
                <Wordmark product={product} />
              </h1>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-col items-start gap-4 md:items-end">
              <StatusBadge status={product.status} />
              <p className="max-w-xs text-[14px] text-muted md:text-right">{statusMeta[product.status].description}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {product.images ? (
        <DeviceStage product={{ ...product, images: product.images }} />
      ) : (
        <ClipReveal className="aspect-[16/10] w-full md:aspect-[21/9]">
          <ProductArt product={product} showMeta={false} className="h-full w-full" />
        </ClipReveal>
      )}

      <section className="container-x py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Reveal>
              <p className="display text-[clamp(1.53rem,2.52vw,2.16rem)] leading-[1.08] tracking-[-0.035em]">
                {product.tagline}
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.1} className="space-y-6 text-[17px] leading-relaxed text-white/75">
              {product.description.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </Reveal>
            <Reveal delay={0.15} className="mt-12">
              <h2 className="eyebrow text-muted">Focus</h2>
              <ul className="mt-5 border-t border-line">
                {product.focus.map((f, i) => (
                  <li key={f} className="flex items-baseline gap-6 border-b border-line py-4">
                    <span className="eyebrow text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[17px]">{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="mt-12 flex flex-wrap gap-3">
              {product.url && (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-medium text-black"
                >
                  Visit {product.name}
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                </a>
              )}
              <ButtonLink href={`/contact?type=partnership&product=${product.slug}`} variant={product.url ? "outline" : "solid"}>
                Talk to us about {product.name}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Next product" className="border-t border-line">
        <Link href={`/products/${next.slug}`} className="group container-x flex items-center justify-between gap-6 py-14 md:py-20">
          <span>
            <span className="eyebrow text-muted">Next product</span>
            <span className="mt-4 block text-[clamp(2.21rem,5.18vw,4.32rem)] leading-none transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
              <Wordmark product={next} />
            </span>
          </span>
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black md:size-20">
            <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
          </span>
        </Link>
      </section>
    </>
  );
}
