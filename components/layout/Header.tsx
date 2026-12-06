"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { Logo, LOGO_PATHS, LOGO_VIEWBOX } from "@/components/ui/Logo";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const menuButton = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (open) return;
    setHidden(y > 160 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  // Close the menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll and support Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
          scrolled || open ? "border-line bg-black" : "border-transparent bg-transparent",
        )}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: ease.out }}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-[72px]">
          <Link href="/" aria-label={`${site.name} — home`} className="relative z-10">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.slice(0, -1).map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative block px-4 py-2 text-[14px] transition-colors duration-300",
                        active ? "text-white" : "text-muted hover:text-white",
                      )}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-4 -bottom-px h-px bg-white"
                          transition={{ duration: 0.6, ease: ease.out }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              aria-current={isActive(pathname, "/contact") ? "page" : undefined}
              className="group hidden h-9 items-center gap-2 rounded-full border border-line-strong px-4 text-[13px] font-medium transition-colors duration-300 hover:border-white hover:bg-white hover:text-black md:inline-flex"
            >
              <span className="size-1.5 rounded-full bg-white transition-colors group-hover:bg-black" aria-hidden />
              Contact
            </Link>

            <button
              ref={menuButton}
              type="button"
              className="relative z-10 -mr-2 flex size-11 items-center justify-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6" aria-hidden>
                <motion.span
                  className="absolute left-0 top-0 h-px w-6 bg-white"
                  animate={open ? { top: "50%", rotate: 45 } : { top: "0%", rotate: 0 }}
                  transition={{ duration: 0.45, ease: ease.out }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-px w-6 bg-white"
                  animate={open ? { bottom: "calc(50% - 1px)", rotate: -45, width: 24 } : { bottom: "0%", rotate: 0, width: 16 }}
                  transition={{ duration: 0.45, ease: ease.out }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-black pt-16 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: ease.inOut }}
          >
            {/* Drawn mark behind the menu */}
            <svg
              viewBox={LOGO_VIEWBOX}
              aria-hidden
              className="pointer-events-none absolute -right-[30%] bottom-[14%] -z-0 w-[120%] overflow-visible"
            >
              {LOGO_PATHS.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  fill="white"
                  stroke="white"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 0.4 }}
                  animate={{ pathLength: 1, fillOpacity: 0.03, strokeOpacity: 0.12 }}
                  transition={{ pathLength: { duration: 1.8, ease: ease.inOut, delay: 0.3 + i * 0.15 }, default: { delay: 1.6, duration: 1 } }}
                />
              ))}
            </svg>

            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-between gap-10 overflow-y-auto pb-8 pt-6">
              <ul className="flex flex-col">
                {nav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="overflow-hidden border-b border-line">
                      <motion.div
                        initial={{ y: "100%", rotate: 3 }}
                        animate={{ y: "0%", rotate: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ duration: 0.8, ease: ease.out, delay: 0.15 + i * 0.05 }}
                        className="origin-bottom-left"
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center justify-between py-3"
                          autoFocus={i === 0}
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="eyebrow w-5 text-muted">0{i + 1}</span>
                            <span
                              className={cn(
                                "text-[2.15rem] leading-none tracking-[-0.045em]",
                                active ? "serif text-white" : "display text-white/55",
                              )}
                            >
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.25}
                            className={cn("size-6 transition-transform", active ? "rotate-45 text-white" : "text-white/40")}
                          />
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: ease.out, delay: 0.5 }}
              >
                <p className="eyebrow text-muted">Our products</p>
                <ul className="no-scrollbar -mx-[clamp(1.25rem,4vw,3rem)] mt-4 flex gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)]">
                  {products.map((p) => (
                    <li key={p.slug} className="shrink-0">
                      <Link
                        href={`/products/${p.slug}`}
                        className="flex h-11 items-center gap-2.5 rounded-full border border-line-strong bg-black/60 px-4 text-[14px] backdrop-blur-sm"
                      >
                        <span className={cn("size-1.5 rounded-full bg-white", p.status !== "live" && "bg-white/50")} aria-hidden />
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="flex flex-col gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: ease.out, delay: 0.6 }}
              >
                <Link
                  href="/contact?type=project"
                  className="flex h-14 items-center justify-between rounded-full bg-white pl-6 pr-2 text-[15px] font-medium text-black"
                >
                  Start a project
                  <span className="flex size-10 items-center justify-center rounded-full bg-black text-white">
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                  </span>
                </Link>
                <p className="serif text-center text-xl text-white/60">{site.tagline}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
