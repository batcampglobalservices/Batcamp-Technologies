import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/HomeSections";
import { Reveal } from "@/components/motion/Reveal";
import { ClipReveal } from "@/components/motion/Interactive";
import { ProductArt } from "@/components/products/ProductArt";
import { StatusBadge } from "@/components/products/StatusBadge";
import { ArrowLink } from "@/components/ui/Button";
import { products, statusMeta, type ProductStatus } from "@/lib/products";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The products Batcamp Technologies builds, owns, and operates — including Nubra, Batly, Kaizen, Borexis, Batmeter, and LWBat.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        label="Products"
        title={[
          [{ text: "Products we" }],
          [{ text: "own", className: "serif tracking-[-0.03em]" }, { text: " and operate." }],
        ]}
        intro="Every product here is built by Batcamp. They sit at different stages — we label each one honestly, so you know exactly where it stands."
      >
        <Reveal delay={0.6} className="mt-16">
          <dl className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {(Object.keys(statusMeta) as ProductStatus[]).map((s) => (
              <div key={s} className="bg-black p-5">
                <dt>
                  <StatusBadge status={s} />
                </dt>
                <dd className="mt-4 text-[14px] leading-relaxed text-muted">{statusMeta[s].description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </PageHero>

      <section aria-label="Product portfolio" className="container-x py-20 md:py-32">
        <ul className="flex flex-col gap-24 md:gap-40">
          {products.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={p.slug}>
                <article className="grid items-center gap-10 md:grid-cols-12 md:gap-6">
                  <div className={cn("md:col-span-7", flip && "md:order-2 md:col-start-6")}>
                    <Link href={`/products/${p.slug}`} className="group block" aria-label={`${p.name} — view product`}>
                      <ClipReveal className="aspect-[4/3]">
                        <ProductArt product={p} index={i} size="lg" className="h-full w-full" />
                      </ClipReveal>
                    </Link>
                  </div>
                  <Reveal
                    delay={0.1}
                    className={cn("md:col-span-4", flip ? "md:order-1 md:col-start-1" : "md:col-start-9")}
                  >
                    <p className="eyebrow text-muted">{p.category}</p>
                    <h2 className="display mt-5 text-[clamp(2.04rem,2.96vw,2.59rem)]">{p.name}</h2>
                    <p className="mt-3 text-lg text-white/85">{p.tagline}</p>
                    <p className="mt-6 text-[16px] leading-relaxed text-muted">{p.summary}</p>
                    <ul className="mt-8 border-t border-line">
                      {p.focus.map((f) => (
                        <li key={f} className="border-b border-line py-3 text-[14px] text-white/75">
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <ArrowLink href={`/products/${p.slug}`}>Explore {p.name}</ArrowLink>
                    </div>
                  </Reveal>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-label="Ventures" className="border-t border-line">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
          <p className="max-w-xl text-[17px] leading-relaxed text-muted">
            Curious how a Batcamp idea becomes a product? Our venture model explains how experiments graduate into
            ventures — and into products.
          </p>
          <ArrowLink href="/ventures">How we build ventures</ArrowLink>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
