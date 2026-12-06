import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/HomeSections";
import { Reveal } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskText";
import { ScrollText } from "@/components/motion/ScrollText";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Batcamp Technologies is, why it exists, and the long-term vision behind a company that builds its own products and engineers solutions for businesses.",
  alternates: { canonical: "/about" },
};

const approach = [
  {
    title: "Start from the problem",
    body: "Technology is a means, not the point. We begin with the people affected and what would genuinely improve for them.",
  },
  {
    title: "Architect before we accelerate",
    body: "Clear structure early saves years later. We think carefully about systems, data, and boundaries before we scale effort.",
  },
  {
    title: "Ship, learn, refine",
    body: "We put working software in front of people early and improve it continuously. Progress is measured in outcomes.",
  },
  {
    title: "Stay accountable",
    body: "Because we operate our own products, we design for maintenance, reliability, and the people who come after us.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Batcamp"
        title={[
          [{ text: "A technology company" }],
          [{ text: "built to " }, { text: "last.", className: "serif tracking-[-0.03em]" }],
        ]}
        intro="Batcamp Technologies builds its own digital products and delivers engineering solutions for businesses. We are early in our journey, and deliberate about where it leads."
      />

      {/* Who we are */}
      <section aria-labelledby="who-title" className="container-x py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <h2 id="who-title" className="eyebrow text-muted">
              Who we are
            </h2>
          </div>
          <div className="md:col-span-8">
            <ScrollText
              className="display text-[clamp(1.53rem,2.66vw,2.3rem)] leading-[1.08] tracking-[-0.035em]"
              text="We are a product-building technology company. We create and operate technology of our own, and we apply the same engineering discipline to the problems businesses bring to us."
            />
            <div className="mt-14 grid gap-8 text-[17px] leading-relaxed text-muted sm:grid-cols-2">
              <Reveal>
                <p>
                  Batcamp works in two directions. Through <span className="text-white">Products &amp; Ventures</span>,
                  we develop, own, and operate independent technology products and platforms.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Through <span className="text-white">Engineering &amp; Solutions</span>, we provide software
                  engineering, product development, technical consulting, and technology solutions for businesses.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Why we exist */}
      <section aria-labelledby="why-title" className="border-y border-line bg-surface">
        <div className="container-x grid gap-12 py-24 md:grid-cols-12 md:gap-6 md:py-36">
          <div className="md:col-span-4">
            <h2 id="why-title" className="eyebrow text-muted">
              Why we exist
            </h2>
          </div>
          <div className="md:col-span-8">
            <MaskLines
              className="display text-[clamp(1.87rem,3.7vw,3.31rem)] leading-[0.98]"
              lines={[
                <span key="a">Technology at its greatest</span>,
                <span key="b" className="text-muted">
                  is <em className="serif">quietly</em> transformative.
                </span>,
              ]}
            />
            <Reveal className="mt-12 max-w-2xl space-y-6 text-[17px] leading-relaxed text-white/75">
              <p>
                The technology that matters most rarely announces itself. It makes something difficult feel simple,
                connects people who need each other, and keeps working long after the launch.
              </p>
              <p>
                Batcamp exists to build that kind of technology — products we believe should exist, and solutions that
                help businesses move their ideas forward. Our brand philosophy is a standard we hold ourselves to:
                technology at its greatest.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section aria-label="Mission and vision" className="container-x py-24 md:py-36">
        <div className="grid border-t border-line md:grid-cols-2">
          <Reveal className="border-b border-line py-12 md:border-r md:pr-12">
            <h2 className="eyebrow text-muted">Mission</h2>
            <p className="display mt-8 text-[clamp(1.53rem,2.22vw,1.87rem)] leading-[1.1] tracking-[-0.03em]">
              To build meaningful technology — our own products and our clients&rsquo; — that moves ideas forward and
              creates lasting impact.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="border-b border-line py-12 md:pl-12">
            <h2 className="eyebrow text-muted">Long-term vision</h2>
            <p className="display mt-8 text-[clamp(1.53rem,2.22vw,1.87rem)] leading-[1.1] tracking-[-0.03em]">
              To become a globally influential technology company that creates meaningful technology and builds{" "}
              <em className="serif">lasting value across generations.</em>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="border-t border-line">
        <div className="container-x grid gap-12 py-24 md:grid-cols-12 md:gap-6 md:py-36">
          <div className="md:col-span-4">
            <h2 id="approach-title" className="eyebrow text-muted">
              Our approach to technology
            </h2>
            <Reveal className="mt-10 hidden md:block">
              <LogoMark className="w-40 text-white/15" />
            </Reveal>
          </div>
          <ol className="md:col-span-8">
            {approach.map((a, i) => (
              <li key={a.title} className="border-t border-line last:border-b">
                <Reveal y={16} className="grid gap-4 py-10 sm:grid-cols-[5rem_1fr]">
                  <span className="display text-4xl text-white/20">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[24px] font-medium tracking-[-0.02em]">{a.title}</h3>
                    <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-muted">{a.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Products + solutions philosophy */}
      <section aria-labelledby="balance-title" className="bg-white text-black">
        <div className="container-x py-24 md:py-36">
          <h2 id="balance-title" className="eyebrow text-black/50">
            Building products, delivering solutions
          </h2>
          <MaskLines
            className="display mt-10 max-w-[18ch] text-[clamp(2.04rem,4.44vw,4.03rem)]"
            lines={[
              <span key="a">Each side makes</span>,
              <span key="b">
                the other <em className="serif">better.</em>
              </span>,
            ]}
          />
          <div className="mt-14 grid gap-8 text-[17px] leading-relaxed text-black/65 md:grid-cols-2">
            <Reveal>
              <p>
                Building our own products gives us an owner&rsquo;s perspective. We know what it means to live with an
                architecture for years, to support real users, and to make trade-offs with our own resources.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Engineering for businesses keeps us sharp. Every engagement exposes us to new domains and constraints —
                and that experience flows back into the products we build. Clients get product thinking; our products
                get engineering rigour.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
