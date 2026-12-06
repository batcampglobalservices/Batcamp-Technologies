import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { enquiryTypes, type EnquiryType } from "@/lib/contact";
import { getProduct } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Business enquiries, project enquiries, partnerships, and general questions for Batcamp Technologies.",
  alternates: { canonical: "/contact" },
};

const isEnquiryType = (v: unknown): v is EnquiryType =>
  typeof v === "string" && enquiryTypes.some((t) => t.value === v);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const initialType = isEnquiryType(sp.type) ? sp.type : "project";
  const product = typeof sp.product === "string" ? getProduct(sp.product) : undefined;
  const initialMessage = product ? `I'd like to talk about ${product.name}. ` : "";

  return (
    <>
      <PageHero
        label="Contact"
        title={[
          [{ text: "Start a" }],
          [{ text: "conversation.", className: "serif tracking-[-0.03em]" }],
        ]}
      />

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-16 md:grid-cols-12 md:gap-6">
          <aside className="md:col-span-4">
            <Reveal>
              <p className="text-[17px] leading-relaxed text-white/75">
                Whether you have a project to build, a partnership to explore, or a question about Batcamp, we&rsquo;d
                like to hear from you.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="mt-12 border-t border-line">
                {enquiryTypes.map((t) => (
                  <div key={t.value} className="border-b border-line py-5">
                    <dt className="text-[16px] font-medium">{t.label} enquiries</dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-muted">{t.hint}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            {site.email && (
              <Reveal delay={0.15} className="mt-10">
                <p className="eyebrow text-muted">Email</p>
                <a href={`mailto:${site.email}`} className="mt-3 inline-block text-lg underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  {site.email}
                </a>
              </Reveal>
            )}
          </aside>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.1}>
              <ContactForm key={`${initialType}-${product?.slug ?? ""}`} initialType={initialType} initialMessage={initialMessage} fallbackEmail={site.email} product={product?.slug} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
