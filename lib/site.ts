export type NavItem = { href: string; label: string };
export type SocialLink = { label: string; href: string };

export const site = {
  name: "Batcamp Technologies",
  shortName: "Batcamp",
  tagline: "Technology at its greatest.",
  description:
    "Batcamp Technologies is a technology company that builds and operates its own products and engineers software solutions for businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Public contact address. Leave unset until a real inbox exists. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  /**
   * Social profiles. Add real URLs only — anything left empty is not rendered.
   * Example: { label: "LinkedIn", href: "https://www.linkedin.com/company/..." }
   */
  socials: [] as SocialLink[],
} as const;

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/ventures", label: "Ventures" },
  { href: "/contact", label: "Contact" },
];
