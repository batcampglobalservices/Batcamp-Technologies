import Link from "next/link";
import { nav, site } from "@/lib/site";
import { products, statusMeta } from "@/lib/products";
import { LogoMark } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-black">
      <div className="container-x pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <LogoMark className="h-8 w-auto" title={site.name} />
            <p className="mt-8 max-w-sm text-[17px] leading-relaxed text-muted">
              A technology company building its own products and engineering solutions for businesses.
            </p>
            <p className="mt-6 serif text-2xl text-white">{site.tagline}</p>
          </div>

          <FooterColumn title="Company" className="md:col-span-2 md:col-start-7">
            {nav.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Products" className="md:col-span-2">
            {products.map((p) => (
              <FooterLink key={p.slug} href={`/products/${p.slug}`}>
                {p.name}
                <span className="sr-only"> — {statusMeta[p.status].label}</span>
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Connect" className="md:col-span-2">
            <FooterLink href="/contact">Start a project</FooterLink>
            <FooterLink href="/contact?type=partnership">Partnerships</FooterLink>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="text-[15px] text-white/80 transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
            )}
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-white/80 transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-line py-6 text-[13px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="eyebrow">Built to last</p>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the viewport edge */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="display -mb-[0.2em] text-center text-[25vw] leading-none tracking-[-0.06em] text-white/[0.06]">
          Batcamp
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="eyebrow text-muted">{title}</h2>
      <ul className="mt-6 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="group relative inline-block text-[15px] text-white/80 transition-colors hover:text-white">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:origin-left group-hover:scale-x-100"
        />
      </Link>
    </li>
  );
}
