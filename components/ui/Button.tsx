import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "inverse";

const base =
  "group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full px-6 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-500 ease-[var(--ease-out-expo)] isolate";

const variants: Record<Variant, { root: string; fill: string }> = {
  // White pill → fills black on hover
  solid: { root: "bg-white text-black hover:text-white border border-white", fill: "bg-black" },
  // Outline → fills white on hover
  outline: { root: "border border-line-strong text-white hover:text-black", fill: "bg-white" },
  // Black pill for light sections
  inverse: { root: "bg-black text-white hover:text-black border border-black", fill: "bg-white" },
};

/** Text that rolls up to a duplicate of itself on hover. */
function RollText({ children }: { children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

function Inner({ children, variant, icon }: { children: ReactNode; variant: Variant; icon: boolean }) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 translate-y-[101%] rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0",
          variants[variant].fill,
        )}
      />
      <RollText>{children}</RollText>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45"
          strokeWidth={1.5}
        />
      )}
    </>
  );
}

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: Variant; icon?: boolean };

export function ButtonLink({ variant = "solid", icon = true, className, children, ...rest }: LinkButtonProps) {
  return (
    <Link className={cn(base, variants[variant].root, className)} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; icon?: boolean };

export function Button({ variant = "solid", icon = true, className, children, ...rest }: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant].root, "disabled:pointer-events-none disabled:opacity-60", className)}
      {...rest}
    >
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}

/** Inline link with an animated underline and arrow. */
export function ArrowLink({
  className,
  children,
  ...rest
}: ComponentProps<typeof Link>) {
  return (
    <Link className={cn("group inline-flex items-center gap-2 text-[14px] font-medium", className)} {...rest}>
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:origin-left group-hover:scale-x-100"
        />
      </span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.5}
        className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
