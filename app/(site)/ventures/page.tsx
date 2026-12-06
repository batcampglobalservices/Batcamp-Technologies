import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, RevealRule } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskText";
import { StatusBadge } from "@/components/products/StatusBadge";
import { ProductMotif } from "@/components/products/ProductMotif";
import { ProductShot } from "@/components/products/ProductShot";
import { Wordmark } from "@/components/products/ProductArt";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic, Spotlight } from "@/components/motion/Interactive";
import { productsByStatus } from "@/lib/products";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "How Batcamp Technologies develops ventures — from experiments to early-stage ventures to products we own and operate.",
  alternates: { canonical: "/ventures" },
};

const stages = [
  {
    n: "01",
    title: "Experiment",
    body: "We explore a question with research, prototypes, and conversations. The goal is learning, quickly and cheaply.",
    gate: "Graduates when we find a real problem worth solving.",
  },
  {
    n: "02",
    title: "Venture",
    body: "We shape the idea into a business: who it serves, how it works, and why it should exist. We commit a dedicated team.",
    gate: "Graduates when the model is clear enough to build with confidence.",
  },
  {
    n: "03",
    title: "Product",
    body: "We engineer, launch, and operate. The product is owned by Batcamp and built to compound in value over time.",
    gate: "Continues for as long as it creates value.",
  },
];

export default function VenturesPage() {
  const groups = productsByStatus();

  return (
    <>
      <PageHero
        label="Ventures"
        title={[
          [{ text: "From idea" }],
          [{ text: "to " }, { text: "institution.", className: "serif tracking-[-0.03em]" }],
        ]}
        intro="Batcamp develops, owns, and operates independent technology products. Not every idea becomes one — our venture model exists to decide which ones should."
      />

      {/* Model */}
      <section aria-labelledby="model-title" className="container-x py-24 md:py-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <MaskLines
            className="display text-[clamp(1.87rem,3.7vw,3.31rem)]"
            lines={[
              <span key="a" id="model-title">The venture model</span>,
              <span key="b" className="text-muted">
                in three <em className="serif">stages.</em>
              </span>,
            ]}
          />
        </div>
        <RevealRule className="mt-16 h-px w-full bg-line-strong" />
        <ol className="grid md:grid-cols-3">
          {stages.map((s, i) => (
            <li key={s.title} className="border-b border-line md:border-b-0 md:[&:not(:last-child)]:border-r">
              <Reveal delay={i * 0.1} className="flex h-full flex-col py-10 md:px-8 md:first:pl-0">
                <span className="display text-[3.6rem] leading-none text-white/15">{s.n}</span>
                <h3 className="mt-8 text-[28px] font-medium tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{s.body}</p>
                <p className="mt-auto pt-10 text-[14px] text-white/80">
                  <span className="eyebrow mr-2 text-muted">Gate</span>
                  {s.gate}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Portfolio by stage */}
      <section aria-labelledby="portfolio-title" className="border-t border-line bg-ink-soft">
        <div className="container-x py-24 md:py-36">
          <h2 id="portfolio-title" className="eyebrow text-muted">
            Portfolio by stage
          </h2>
          <div className="mt-14 flex flex-col gap-16">
            {groups.map((g) => (
              <div key={g.status} className="grid gap-6 md:grid-cols-12">
                <Reveal className="md:col-span-3">
                  <StatusBadge status={g.status} />
                  <p className="mt-4 max-w-[26ch] text-[14px] leading-relaxed text-muted">{g.meta.description}</p>
                </Reveal>
                <ul className="grid gap-px bg-line sm:grid-cols-2 md:col-span-9">
                  {g.items.map((p, i) => (
                    <li key={p.slug} className="bg-ink-soft">
                      <Reveal delay={i * 0.08}>
                        <Link href={`/products/${p.slug}`} className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden p-6">
                          <Spotlight size={380} intensity={0.1} />
                          <div className="absolute inset-0 opacity-25 transition-all duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-110 group-hover:opacity-70" aria-hidden>
                            {p.images ? (
                              <ProductShot src={p.images.desktop} alt="" sizes="(min-width: 768px) 36vw, 100vw" />
                            ) : (
                              <ProductMotif kind={p.motif} />
                            )}
                          </div>
                          <div className="relative flex items-start justify-between">
                            <span className="eyebrow text-muted">{p.category}</span>
                            <ArrowUpRight
                              aria-hidden
                              strokeWidth={1.5}
                              className="size-5 transition-transform duration-500 group-hover:rotate-45"
                            />
                          </div>
                          <div className="relative">
                            <Wordmark product={p} className="block text-[2.2rem] leading-none" />
                            <p className="mt-3 text-[14px] text-white/75">{p.tagline}</p>
                          </div>
                        </Link>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section aria-labelledby="partner-title" className="bg-white text-black">
        <div className="container-x grid gap-12 py-24 md:grid-cols-12 md:gap-6 md:py-36">
          <div className="md:col-span-7">
            <p className="eyebrow text-black/50">Venture partnerships</p>
            <MaskLines
              className="display mt-10 text-[clamp(2.04rem,4.07vw,3.6rem)]"
              lines={[
                <span key="a" id="partner-title">Build the next</span>,
                <span key="b">
                  one <em className="serif">with us.</em>
                </span>,
              ]}
            />
          </div>
          <Reveal delay={0.1} className="flex flex-col justify-end md:col-span-4 md:col-start-9">
            <p className="text-[17px] leading-relaxed text-black/65">
              We are open to conversations with founders, domain experts, and organisations who want to build lasting
              technology products together.
            </p>
            <div className="mt-8">
              <Magnetic>
                <ButtonLink href="/contact?type=partnership" variant="inverse">
                  Discuss a partnership
                </ButtonLink>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
