/**
 * Product & venture registry.
 *
 * Add, remove, or re-order entries here — every page (home index, products,
 * ventures, product detail, footer, sitemap) reads from this list.
 *
 * Status values are deliberately conservative. Update them as products ship.
 */

export type ProductStatus = "live" | "in-development" | "venture" | "experiment";

export type MotifKind = "network" | "graph" | "steps" | "exchange" | "field";

export type WordmarkStyle = "display" | "serif" | "mono" | "wide" | "light";

export interface Product {
  slug: string;
  name: string;
  /** One line, shown in lists. */
  tagline: string;
  /** Short category label, e.g. "Marketplace". */
  category: string;
  status: ProductStatus;
  /** Two or three sentences. */
  summary: string;
  /** Longer form paragraphs for the product page. */
  description: string[];
  /** What the product is focused on or exploring. */
  focus: string[];
  /** Visual identity within the Batcamp system. */
  motif: MotifKind;
  wordmark: WordmarkStyle;
  /** Public product URL — only set once one exists. */
  url?: string;
}

export const statusMeta: Record<ProductStatus, { label: string; description: string; order: number }> = {
  live: {
    label: "Live",
    description: "Operating products available to users.",
    order: 0,
  },
  "in-development": {
    label: "In development",
    description: "Products being actively designed and engineered toward launch.",
    order: 1,
  },
  venture: {
    label: "Early-stage venture",
    description: "Validated ideas we are shaping into businesses.",
    order: 2,
  },
  experiment: {
    label: "Experiment",
    description: "Research and exploration. Some become ventures; most teach us something.",
    order: 3,
  },
};

export const products: Product[] = [
  {
    slug: "nubra",
    name: "Nubra",
    tagline: "A local services marketplace.",
    category: "Marketplace",
    status: "in-development",
    summary:
      "Nubra connects people with skilled service providers in their area — making it simpler to find, trust, and hire the people who keep homes and businesses running.",
    description: [
      "Finding a reliable electrician, cleaner, or technician still depends too much on luck and word of mouth. Nubra is a marketplace designed to make local services discoverable and dependable.",
      "We are building the matching, trust, and booking layers that let skilled providers grow their work while giving customers confidence in who they hire.",
    ],
    focus: ["Provider discovery and matching", "Trust and verification", "Booking and job management"],
    motif: "network",
    wordmark: "display",
  },
  {
    slug: "batly",
    name: "Batly",
    tagline: "A personal intelligence platform.",
    category: "Personal intelligence",
    status: "experiment",
    summary:
      "Batly explores what software could do if it truly understood the context of your life — through persistent memory, connected services, and a personal Life Graph.",
    description: [
      "Most software forgets you the moment you close it. Batly is our exploration of personal intelligence that persists: a system that remembers context, connects the services you already use, and organises it into a personal Life Graph.",
      "It is an active research effort. We are deliberately exploring the questions of privacy, ownership, and usefulness before anything else.",
    ],
    focus: ["Persistent personal context", "Connected services", "The Life Graph"],
    motif: "graph",
    wordmark: "serif",
  },
  {
    slug: "kaizen",
    name: "Kaizen",
    tagline: "Operations for bootcamps and training programmes.",
    category: "Education operations",
    status: "in-development",
    summary:
      "Kaizen is a platform for running bootcamps and training programmes — cohorts, curricula, learners, and progress, managed in one place.",
    description: [
      "Training programmes are often run on spreadsheets, chat groups, and goodwill. Kaizen brings the operational side of a bootcamp into a single, coherent system.",
      "Named for the practice of continuous improvement, it is designed to help programme teams spend less time administering and more time teaching.",
    ],
    focus: ["Cohort and programme management", "Curriculum and learner progress", "Programme operations"],
    motif: "steps",
    wordmark: "mono",
  },
  {
    slug: "borexis",
    name: "Borexis",
    tagline: "A marketplace for agents and freelancers.",
    category: "Agent marketplace",
    status: "venture",
    summary:
      "Borexis is an early-stage venture exploring a marketplace where AI agents and human freelancers are discovered, engaged, and work side by side.",
    description: [
      "Work is increasingly done by a mix of people and software agents. Borexis explores what a marketplace looks like when both are first-class participants.",
      "We are shaping the model: how work is scoped, how agents and freelancers are evaluated, and how the two collaborate on a single outcome.",
    ],
    focus: ["Agent and freelancer discovery", "Scoping and engagement", "Human–agent collaboration"],
    motif: "exchange",
    wordmark: "wide",
  },
  {
    slug: "azynto",
    name: "Azynto",
    tagline: "A product in the Batcamp portfolio.",
    category: "Portfolio",
    status: "live",
    summary:
      "Azynto is an existing product within Batcamp's portfolio. A full profile is being prepared and will be published here.",
    description: [
      "Azynto is part of Batcamp's portfolio of owned products. A detailed profile — what it does and who it serves — will be published on this page soon.",
    ],
    focus: ["Full profile coming soon"],
    motif: "field",
    wordmark: "light",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsByStatus() {
  return (Object.keys(statusMeta) as ProductStatus[])
    .sort((a, b) => statusMeta[a].order - statusMeta[b].order)
    .map((status) => ({ status, meta: statusMeta[status], items: products.filter((p) => p.status === status) }))
    .filter((g) => g.items.length > 0);
}
