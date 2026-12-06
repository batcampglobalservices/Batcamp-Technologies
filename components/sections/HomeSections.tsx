import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollText } from "@/components/motion/ScrollText";
import { Reveal, RevealRule } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { ProductIndex } from "@/components/products/ProductIndex";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { ProductArt } from "@/components/products/ProductArt";
import { VelocityMarquee } from "@/components/motion/Marquee";
import { ClipReveal, Magnetic, Spotlight } from "@/components/motion/Interactive";
import { LogoMark } from "@/components/ui/Logo";
import { products, getProduct } from "@/lib/products";
import { capabilities } from "@/lib/solutions";
import { enquiryTypes } from "@/lib/contact";

/* ——— 01 · Introduction ——— */
export function Intro() {
  return (
    <section id="intro" aria-label="Introduction" className="container-x scroll-mt-20 py-28 md:py-44">
      <div className="grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="eyebrow flex items-center gap-3 self-start text-muted md:col-span-3 md:pt-[1.2em]">
          <span>01</span>
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          <span>Who we are</span>
        </div>
        <div className="md:col-span-9">
          <ScrollText
            className="display text-[clamp(1.61rem,3.11vw,2.81rem)] leading-[1.06] tracking-[-0.035em]"
            text="Batcamp is a technology company. We build, own, and operate our own products — and we engineer software for businesses that need technology done properly. Two disciplines, held to one standard."
          />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 md:mt-20">
            <Reveal>
              <p className="text-[17px] leading-relaxed text-muted">
                We are not a studio that disappears after launch. The products we build are ours to run, which shapes
                how we approach every line of code we write — for ourselves and for our clients.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ArrowLink href="/about" className="text-white">
                More about Batcamp
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— 02 · Two directions ——— */
const directions = [
  {
    index: "A",
    title: "Products & Ventures",
    body: "We develop, own, and operate independent technology products and platforms — from early experiments to products in market.",
    points: ["Owned and operated by Batcamp", "Built for long-term value", "From experiment to venture to product"],
    href: "/products",
    cta: "See our products",
  },
  {
    index: "B",
    title: "Engineering & Solutions",
    body: "We design and engineer software for businesses — full-stack products, platforms, AI systems, and the architecture behind them.",
    points: ["Software and product engineering", "AI, backend and platform work", "Technical consulting and architecture"],
    href: "/solutions",
    cta: "Explore solutions",
  },
];

export function Directions() {
  return (
    <section aria-labelledby="directions-title" className="border-t border-line">
      <div className="container-x pt-24 md:pt-32">
        <SectionHeader
          index="02"
          label="What we do"
          title={[
            <span key="a" id="directions-title">Two directions.</span>,
            <span key="b" className="text-muted">
              One <em className="serif">standard.</em>
            </span>,
          ]}
        />
      </div>
      <div className="container-x mt-16 md:mt-24">
        <div className="grid border-t border-line md:grid-cols-2">
          {directions.map((d, i) => (
            <Link
              key={d.title}
              href={d.href}
              className="group relative flex flex-col justify-between gap-16 border-b border-line py-12 md:min-h-[520px] md:px-10 md:py-14 md:first:border-r md:first:pl-0 md:last:pr-0"
            >
              <Spotlight size={520} intensity={0.07} />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <Reveal delay={i * 0.1}>
                <div className="flex items-start justify-between">
                  <span className="display inline-block origin-bottom-left text-[3.6rem] leading-none text-white/10 transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110 group-hover:text-white md:text-[5rem]">
                    {d.index}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1 + i * 0.1}>
                <h3 className="display text-[clamp(1.7rem,2.52vw,2.16rem)]">{d.title}</h3>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">{d.body}</p>
                <ul className="mt-8 flex flex-col border-t border-line">
                  {d.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-b border-line py-3 text-[15px] text-white/80">
                      <span className="size-1 rounded-full bg-white" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-block text-[14px] font-medium">{d.cta}</span>
              </Reveal>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ——— 03 · Products & ventures ——— */
export function ProductsShowcase() {
  return (
    <section aria-labelledby="products-title" className="container-x py-28 md:py-40">
      <SectionHeader
        index="03"
        label="Products & Ventures"
        title={[
          <span key="a" id="products-title">Products we build,</span>,
          <span key="b">
            own, and <em className="serif">operate.</em>
          </span>,
        ]}
        intro="A growing portfolio of Batcamp products — some live, some in development, some still experiments. Each is labelled honestly."
        aside={<ArrowLink href="/products">All products</ArrowLink>}
      />
      <div className="mt-14 md:mt-20 lg:mt-24">
        <ProductCarousel items={products} className="lg:hidden" />
        <div className="hidden lg:block">
          <ProductIndex items={products} />
        </div>
      </div>
    </section>
  );
}

/* ——— 04 · Engineering & solutions (light section) ——— */
export function EngineeringShowcase() {
  return (
    <section aria-labelledby="engineering-title" className="bg-white text-black">
      <div className="container-x py-28 md:py-40">
        <SectionHeader
          tone="light"
          index="04"
          label="Engineering & Solutions"
          title={[
            <span key="a" id="engineering-title">Engineering for</span>,
            <span key="b">
              businesses that <em className="serif">care.</em>
            </span>,
          ]}
        />
        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="max-w-sm text-[17px] leading-relaxed text-black/60">
                  We engineer the way we build our own products: thoughtfully architected, carefully crafted, and made
                  to be maintained for years — not just shipped.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/contact?type=project" variant="inverse">
                  Start a project
                </ButtonLink>
              </Reveal>
              <Reveal delay={0.15} className="mt-6">
                <ArrowLink href="/solutions">How we work</ArrowLink>
              </Reveal>
            </div>
          </div>
          <ol className="border-t border-line-dark md:col-span-8">
            {capabilities.map((c, i) => (
              <li key={c.slug} className="border-b border-line-dark">
                <Reveal y={16} amount={0.6}>
                  <Link
                    href={`/solutions#${c.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-6 md:grid-cols-[4rem_1fr_1fr_auto] md:gap-4 md:py-8"
                  >
                    <span className="eyebrow text-black/40">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[20px] font-medium tracking-[-0.02em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2 md:text-[24px]">
                      {c.title}
                    </span>
                    <span className="col-start-2 text-[15px] text-black/55 md:col-start-auto">{c.summary}</span>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.5}
                      className="hidden size-5 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ——— 05 · Philosophy & vision ——— */
const principles = [
  {
    title: "Own what we build",
    body: "Building our own products keeps us accountable to the long term. We live with our decisions.",
  },
  {
    title: "Engineer for longevity",
    body: "We favour clear architecture and durable foundations over shortcuts that compound into debt.",
  },
  {
    title: "Simplicity is a discipline",
    body: "The best technology removes complexity for the people using it. That takes deliberate effort.",
  },
  {
    title: "Impact over output",
    body: "We measure work by what it changes for people, not by how much of it there is.",
  },
];

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-hidden border-t border-line">
      <div className="container-x py-28 md:py-40">
        <div className="eyebrow flex items-center gap-3 text-muted">
          <span>05</span>
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          <span>Philosophy & Vision</span>
        </div>

        <MaskLines
          className="display mt-14 max-w-[16ch] text-[clamp(2.21rem,5.33vw,5.04rem)] leading-[0.95]"
          lines={[
            <span key="a" id="philosophy-title">Built for decades,</span>,
            <span key="b" className="text-muted">
              not <em className="serif">quarters.</em>
            </span>,
          ]}
        />

        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-[17px] leading-relaxed text-white/80 md:text-lg">
              Our long-term vision is to build a globally influential technology company — one that creates meaningful
              technology, develops innovative products, and builds lasting value across generations.
            </p>
            <div className="mt-8">
              <ArrowLink href="/about">Read our story</ArrowLink>
            </div>
          </Reveal>
          <div className="grid border-t border-line sm:grid-cols-2 md:col-span-7">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.08}
                className="border-b border-line py-8 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
              >
                <span className="eyebrow text-muted">P{i + 1}</span>
                <h3 className="mt-5 text-[22px] font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— 06 · Selected work ——— */
const work = [
  {
    slug: "nubra",
    title: "Trust built into every booking",
    body: "Held deposits, two-sided completion and QR check-in for a local services marketplace.",
  },
  {
    slug: "batly",
    title: "Conversation that feels like a call",
    body: "Real-time voice AI with barge-in, private memory, and tools that act only with permission.",
  },
  {
    slug: "kaizen",
    title: "Events without the busywork",
    body: "Registration, tickets, agendas and check-in in one workspace for organisers.",
  },
];

export function SelectedWork() {
  return (
    <section aria-labelledby="work-title" className="border-t border-line">
      <div className="container-x py-28 md:py-40">
        <SectionHeader
          index="06"
          label="Selected work"
          title={[
            <span key="a" id="work-title">Proof in</span>,
            <span key="b">
              our own <em className="serif">products.</em>
            </span>,
          ]}
          intro="Our first case studies are the products we build ourselves. Client work will be published here as engagements are completed and shared with permission."
        />
        <div className="mt-16 grid gap-x-6 gap-y-16 md:mt-24 md:grid-cols-3">
          {work.map((w, i) => {
            const product = getProduct(w.slug);
            if (!product) return null;
            return (
              <Reveal key={w.slug} delay={i * 0.1} className={i === 1 ? "md:mt-24" : undefined}>
                <Link href={`/products/${w.slug}`} className="group block">
                  <ClipReveal className="aspect-[4/5]" delay={i * 0.12}>
                    <ProductArt product={product} className="h-full w-full" />
                  </ClipReveal>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[22px] font-medium tracking-[-0.02em]">{w.title}</h3>
                      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">{w.body}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.5}
                      className="mt-1 size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ——— 07 · Contact CTA ——— */
export function ContactCTA() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line">
      <div className="container-x py-28 md:py-40">
        <div className="eyebrow flex items-center gap-3 text-muted">
          <span>07</span>
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          <span>Work with us</span>
        </div>
        <MaskLines
          className="display mt-14 text-[clamp(2.55rem,7.4vw,7.2rem)] leading-[0.88] tracking-[-0.055em]"
          lines={[
            <span key="a" id="cta-title">Let&rsquo;s build</span>,
            <span key="b">
              something that <em className="serif">lasts.</em>
            </span>,
          ]}
        />
        <RevealRule className="mt-16 h-px w-full bg-line-strong" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {enquiryTypes.map((t, i) => (
            <li key={t.value} className="border-b border-line lg:border-b-0 lg:[&:not(:last-child)]:border-r">
              <Reveal delay={i * 0.06}>
                <Link
                  href={`/contact?type=${t.value}`}
                  className="group relative flex h-full flex-col justify-between gap-10 overflow-hidden py-8 transition-colors duration-500 sm:px-6 lg:min-h-[220px]"
                >
                  <Spotlight size={360} intensity={0.09} />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                  <span className="flex items-center justify-between">
                    <span className="eyebrow text-muted">0{i + 1}</span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4" />
                    </span>
                  </span>
                  <span>
                    <span className="block text-[26px] font-medium tracking-[-0.03em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-1">{t.label}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/80">
                      {t.hint}
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ——— Interlude: scroll-reactive marquee ——— */
const marqueeWords = ["Products", "Ventures", "Engineering", "Intelligence", "Platforms", "Architecture"];

export function Interlude() {
  return (
    <section aria-label="What Batcamp builds" className="overflow-hidden border-y border-line py-10 md:py-14">
      <VelocityMarquee baseVelocity={-2.2}>
        {marqueeWords.map((w, i) => (
          <span key={w} className="flex items-center">
            <span
              className={
                i % 2
                  ? "serif px-6 text-[clamp(2.72rem,6.66vw,6.12rem)] leading-none text-white/35 md:px-10"
                  : "display px-6 text-[clamp(2.72rem,6.66vw,6.12rem)] leading-none md:px-10"
              }
            >
              {w}
            </span>
            <LogoMark className="h-[clamp(1.4rem,3vw,2.6rem)] w-auto text-white/60" />
          </span>
        ))}
      </VelocityMarquee>
      <VelocityMarquee baseVelocity={1.4} className="mt-6 md:mt-8">
        {["Technology at its greatest", "Built to last", "Owned and operated", "Engineered with care"].map((t) => (
          <span key={t} className="eyebrow flex items-center gap-6 px-6 text-muted">
            {t}
            <span className="size-1 rounded-full bg-white/40" aria-hidden />
          </span>
        ))}
      </VelocityMarquee>
    </section>
  );
}
