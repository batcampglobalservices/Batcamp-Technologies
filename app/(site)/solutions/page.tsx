import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, RevealRule } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskText";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic, Spotlight } from "@/components/motion/Interactive";
import { capabilities, engagementSteps } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Engineering & Solutions",
  description:
    "Software engineering, product development, AI integration, blockchain, and technical consulting from Batcamp Technologies.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Engineering & Solutions"
        title={[
          [{ text: "Engineered like" }],
          [{ text: "we " }, { text: "own it.", className: "serif tracking-[-0.03em]" }],
        ]}
        intro="We bring the discipline we use on our own products to the software businesses need — from first architecture to production and beyond."
      >
        <Reveal delay={0.7} className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/contact?type=project">Start a project</ButtonLink>
          <ButtonLink href="/contact?type=business" variant="outline">
            Business enquiry
          </ButtonLink>
        </Reveal>
      </PageHero>

      {/* Capabilities */}
      <section aria-labelledby="capabilities-title" className="container-x py-24 md:py-36">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="capabilities-title" className="eyebrow text-muted md:col-span-3">
            Capabilities
          </h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-muted md:col-span-9">
            Seven disciplines, one team. Engage us for a single capability or for the whole product.
          </p>
        </div>
        <ol className="mt-14">
          {capabilities.map((c, i) => (
            <li key={c.slug} id={c.slug} className="group relative scroll-mt-28 border-t border-line last:border-b">
              <Spotlight size={700} intensity={0.05} />
              <span
                aria-hidden
                className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <Reveal y={20} amount={0.3} className="grid gap-6 py-12 md:grid-cols-12 md:py-16">
                <span className="eyebrow text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-5">
                  <h3 className="display text-[clamp(1.53rem,2.22vw,1.87rem)] leading-[1.02] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2">{c.title}</h3>
                  <p className="mt-4 text-[16px] text-white/80">{c.summary}</p>
                </div>
                <div className="md:col-span-5 md:col-start-8">
                  <p className="text-[16px] leading-relaxed text-muted">{c.detail}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.deliverables.map((d) => (
                      <li key={d} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-white/75">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* How we work */}
      <section aria-labelledby="process-title" className="border-t border-line bg-surface">
        <div className="container-x py-24 md:py-36">
          <MaskLines
            className="display text-[clamp(1.87rem,3.7vw,3.31rem)]"
            lines={[
              <span key="a" id="process-title">How an engagement</span>,
              <span key="b" className="text-muted">
                <em className="serif">unfolds.</em>
              </span>,
            ]}
          />
          <RevealRule className="mt-16 h-px w-full bg-line-strong" />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((s, i) => (
              <li key={s.title} className="border-b border-line lg:border-b-0 lg:[&:not(:last-child)]:border-r">
                <Reveal delay={i * 0.08} className="py-10 sm:pr-6 lg:px-6 lg:first:pl-0">
                  <span className="eyebrow text-muted">Step {i + 1}</span>
                  <h3 className="mt-6 text-[24px] font-medium tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Batcamp */}
      <section aria-labelledby="why-batcamp" className="container-x py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-6">
            <h2 id="why-batcamp" className="eyebrow text-muted">
              Why work with Batcamp
            </h2>
            <MaskLines
              className="display mt-10 text-[clamp(1.87rem,3.4vw,3.02rem)]"
              lines={[
                <span key="a">Product builders,</span>,
                <span key="b">
                  not order <em className="serif">takers.</em>
                </span>,
              ]}
            />
          </div>
          <div className="grid gap-10 md:col-span-5 md:col-start-8">
            {[
              [
                "We think like owners",
                "We build and run our own products, so we design for the realities of operating software — not just delivering it.",
              ],
              [
                "One team, end to end",
                "Architecture, design, engineering, and AI in one loop. Fewer hand-offs, fewer gaps.",
              ],
              [
                "Clear and candid",
                "Honest scoping, visible progress, and straight answers about trade-offs — including when something isn't a good idea.",
              ],
            ].map(([t, b], i) => (
              <Reveal key={t} delay={i * 0.08} className="border-t border-line pt-6">
                <h3 className="text-[20px] font-medium tracking-[-0.02em]">{t}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section aria-labelledby="enquiry-title" className="bg-white text-black">
        <div className="container-x flex flex-col items-start justify-between gap-10 py-20 md:flex-row md:items-end md:py-28">
          <MaskLines
            className="display text-[clamp(2.04rem,4.44vw,4.03rem)]"
            lines={[
              <span key="a" id="enquiry-title">Have a project</span>,
              <span key="b">
                in <em className="serif">mind?</em>
              </span>,
            ]}
          />
          <Reveal delay={0.1} className="flex flex-col items-start gap-5">
            <p className="max-w-sm text-[17px] leading-relaxed text-black/65">
              Tell us what you&rsquo;re building. We&rsquo;ll respond with honest thoughts on scope, approach, and fit.
            </p>
            <Magnetic>
              <ButtonLink href="/contact?type=project" variant="inverse">
                Send a business enquiry
              </ButtonLink>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
