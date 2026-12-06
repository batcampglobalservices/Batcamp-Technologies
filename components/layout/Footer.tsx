import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { products, statusMeta, type ProductStatus } from "@/lib/products";
import { enquiryTypes } from "@/lib/contact";
import { LogoMark } from "@/components/ui/Logo";
import {
  BackToTop,
  CircleCTA,
  FooterReveal,
  FooterStatement,
  FooterWordmark,
} from "@/components/layout/FooterParts";
import { cn } from "@/lib/cn";

const statusDot: Record<ProductStatus, string> = {
  live: "bg-white",
  "open-source": "bg-white rounded-[1px]",
  "in-development": "bg-white/60",
  venture: "border border-white",
  experiment: "border border-dashed border-white",
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate border-t border-line bg-ink-soft" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        {site.name}
      </h2>
      <FooterReveal>
        {/* Ambient light */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70%] bg-[radial-gradient(ellipse_60%_50%_at_85%_0%,rgba(255,255,255,0.06),transparent_70%)]"
        />

        <div className="container-x pt-24 md:pt-32">
          {/* ——— Statement + CTA ——— */}
          <div className="flex flex-col gap-14 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-3 text-muted">
                <LogoMark className="h-3.5 w-auto text-white" />
                <span className="h-px w-6 bg-line-strong" aria-hidden />
                {site.tagline}
              </p>
              <div className="mt-10">
                <FooterStatement />
              </div>
            </div>
            <div className="flex items-center gap-8 self-start md:self-end">
              <p className="hidden max-w-[18ch] text-right text-[15px] leading-relaxed text-muted lg:block">
                Have something worth building? We&rsquo;d like to hear about it.
              </p>
              <CircleCTA />
            </div>
          </div>

          {/* ——— Directory ——— */}
          <div className="mt-24 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 md:mt-32">
            <Column title="Navigate" index="01">
              {nav.map((item, i) => (
                <DirLink key={item.href} href={item.href} meta={String(i + 1).padStart(2, "0")}>
                  {item.label}
                </DirLink>
              ))}
            </Column>

            <Column title="Products" index="02">
              {products.map((p) => (
                <DirLink key={p.slug} href={`/products/${p.slug}`} meta={statusMeta[p.status].label}>
                  <span className="inline-flex items-center gap-2.5">
                    <span className={cn("size-1.5 shrink-0 rounded-full", statusDot[p.status])} aria-hidden />
                    {p.name}
                  </span>
                </DirLink>
              ))}
            </Column>

            <Column title="Enquiries" index="03">
              {enquiryTypes.map((t) => (
                <DirLink key={t.value} href={`/contact?type=${t.value}`} meta="Contact">
                  {t.label}
                </DirLink>
              ))}
              {site.email && (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="block py-2 text-[15px] text-white/80 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    {site.email}
                  </a>
                </li>
              )}
            </Column>

            <div className="flex flex-col justify-between gap-10 bg-ink-soft p-6 md:p-8">
              <div>
                <p className="eyebrow flex justify-between text-muted">
                  <span>Company</span>
                  <span>04</span>
                </p>
                <p className="mt-6 text-[15px] leading-relaxed text-white/75">
                  A technology company building its own products and engineering solutions for businesses.
                </p>
              </div>
              {site.socials.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[13px] transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        {s.label}
                        <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <BackToTop />
            </div>
          </div>
        </div>

        {/* ——— Wordmark ——— */}
        <div className="mt-16 md:mt-24">
          <FooterWordmark />
        </div>

        {/* ——— Base bar ——— */}
        <div className="border-t border-line">
          <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.name}. All rights reserved.
            </p>
            <p className="eyebrow flex items-center gap-3">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
                <span className="relative size-1.5 rounded-full bg-white" />
              </span>
              Built to last
            </p>
          </div>
        </div>
      </FooterReveal>
    </footer>
  );
}

function Column({ title, index, children }: { title: string; index: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink-soft p-6 md:p-8">
      <h3 className="eyebrow flex justify-between text-muted">
        <span>{title}</span>
        <span>{index}</span>
      </h3>
      <ul className="mt-6 flex flex-col">{children}</ul>
    </div>
  );
}

function DirLink({ href, meta, children }: { href: string; meta: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center justify-between gap-4 border-b border-line py-2.5 text-[15px] text-white/80 transition-colors duration-300 hover:text-white"
      >
        <span className="flex items-center gap-2 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5">
          {children}
        </span>
        <span className="relative h-4 overflow-hidden text-right">
          <span className="eyebrow block text-[10px] text-white/30 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full">
            {meta}
          </span>
          <ArrowUpRight
            aria-hidden
            strokeWidth={1.5}
            className="absolute right-0 top-0 size-4 translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0"
          />
        </span>
      </Link>
    </li>
  );
}
