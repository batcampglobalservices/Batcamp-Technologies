/**
 * Product & venture registry.
 *
 * Add, remove, or re-order entries here — every page (home index, products,
 * ventures, product detail, footer, sitemap) reads from this list.
 *
 * Status values are deliberately conservative. Update them as products ship.
 */

export type ProductStatus = "live" | "open-source" | "in-development" | "venture" | "experiment";

export type MotifKind = "network" | "graph" | "steps" | "exchange" | "meter" | "dialogue";

export type WordmarkStyle = "display" | "serif" | "mono" | "wide" | "light";

export interface Product {
  slug: string;
  name: string;
  /** Previous name, if the product was renamed. */
  formerly?: string;
  /** One line, shown in lists. */
  tagline: string;
  /** Short category label, e.g. "Marketplace". */
  category: string;
  status: ProductStatus;
  /** Two or three sentences. */
  summary: string;
  /** Longer form paragraphs for the product page. */
  description: string[];
  /** What the product does or focuses on. */
  focus: string[];
  /** Visual identity within the Batcamp system (used when no screenshot exists). */
  motif: MotifKind;
  wordmark: WordmarkStyle;
  /** Public product URL. */
  url?: string;
  /** Screenshots in /public/products. Shown in greyscale, colour on focus. */
  images?: { desktop: string; mobile: string };
}

export const statusMeta: Record<ProductStatus, { label: string; description: string; order: number }> = {
  live: {
    label: "Live",
    description: "Operating products people can use today.",
    order: 0,
  },
  "open-source": {
    label: "Open source",
    description: "Tools we build in the open for other developers.",
    order: 1,
  },
  "in-development": {
    label: "In development",
    description: "Products being actively designed and engineered toward launch.",
    order: 2,
  },
  venture: {
    label: "Early-stage venture",
    description: "Ideas we are shaping into businesses.",
    order: 3,
  },
  experiment: {
    label: "Experiment",
    description: "Research and exploration. Some become ventures; most teach us something.",
    order: 4,
  },
};

const shots = (slug: string) => ({
  desktop: `/products/${slug}-desktop.webp`,
  mobile: `/products/${slug}-mobile.webp`,
});

export const products: Product[] = [
  {
    slug: "nubra",
    name: "Nubra",
    tagline: "Book trusted local services — with proof.",
    category: "Local services marketplace",
    status: "live",
    summary:
      "Nubra connects people with skilled barbers, stylists, repairers and creatives nearby. A deposit is held until both sides confirm the job is done, so every booking runs on proof, not just trust.",
    description: [
      "Most local bookings still run on a phone call and goodwill. Nubra gives them structure: reviewed providers, a deposit that is held until both the customer and the provider confirm completion, and a record of every step.",
      "It is opening first around UNN Campus and Nsukka Town, starting with hair and personal care, repairs and home help, and creative work.",
    ],
    focus: ["Held deposits, released on two-sided completion", "QR check-in and a record of every step", "Reviewed, nearby providers"],
    motif: "network",
    wordmark: "display",
    url: "https://nubra.com.ng/",
    images: shots("nubra"),
  },
  {
    slug: "batly",
    name: "Batly",
    tagline: "A voice assistant that feels like a real call.",
    category: "Voice-first AI",
    status: "live",
    summary:
      "Batly is a voice-first conversational AI platform. Its assistant, MILO, listens continuously, lets you interrupt, remembers what matters, and acts only with your permission.",
    description: [
      "Batly is built for natural, real-time conversation. You can speak in everyday English, Nigerian English or Pidgin, cut in mid-sentence, and pick up where you left off.",
      "Under the hood, a pipeline handles noise suppression, private user-isolated memory, emotional delivery across fifteen states and streamed voice — and MILO asks before doing anything consequential, like drafting an email or checking a calendar.",
    ],
    focus: ["Barge-in, hands-free conversation", "Private, persistent memory", "Tools that act only with your OK"],
    motif: "graph",
    wordmark: "serif",
    url: "https://batly-six.vercel.app/",
    images: shots("batly"),
  },
  {
    slug: "kaizen",
    name: "Kaizen",
    tagline: "Bring people together. Leave the busywork behind.",
    category: "Events & programmes",
    status: "live",
    summary:
      "Kaizen helps organisers run workshops, bootcamps, community events and demo days — registration, tickets, agendas and check-in in one place. Built for organisers across Africa.",
    description: [
      "The people who bring people together spend too much time on spreadsheets and chat groups. Kaizen gives them one home for the details: an event page, registration and tickets, agendas, and check-in on the day.",
      "It is made for bootcamps, NGOs and communities, and event organisers — less admin, so there is more room for the moment itself.",
    ],
    focus: ["Event pages and registration", "Tickets, agendas and check-in", "One workspace for organisers"],
    motif: "steps",
    wordmark: "mono",
    url: "https://kaizen-os-zeta.vercel.app/",
    images: shots("kaizen"),
  },
  {
    slug: "borexis",
    name: "Borexis",
    formerly: "Bat Agents",
    tagline: "AI agents people can hire like digital freelancers.",
    category: "AI agent marketplace",
    status: "venture",
    summary:
      "Borexis (formerly Bat Agents) is a decentralised marketplace where creators build, own, list and earn from AI agents — and buyers hire them for real digital tasks.",
    description: [
      "Creators are building useful AI agents, but most have no simple way to publish them, prove ownership, or get paid when people use them. Borexis turns agents into ownable digital workers.",
      "Creators register ownership on-chain, list their agents with clear terms, and earn when they are hired. The current build runs on 0G Chain, 0G Storage and 0G Compute.",
    ],
    focus: ["Create and own agents on-chain", "List, rent and hire agents", "Transparent usage and payments"],
    motif: "exchange",
    wordmark: "wide",
    url: "https://bat-agents.vercel.app/",
    images: shots("borexis"),
  },
  {
    slug: "batmeter",
    name: "Batmeter",
    tagline: "Meter AI usage. Enforce credits. Get paid.",
    category: "Developer tools",
    status: "open-source",
    summary:
      "Batmeter is Batcamp's open-source SDK for AI usage monitoring — metering usage per user, enforcing credits and caps, and giving teams a dashboard for what their AI features actually cost.",
    description: [
      "Every product with AI features eventually faces the same questions: who is using what, how much does it cost, and how do we stop runaway spend? Batmeter answers them in a few lines of code.",
      "It meters AI usage per user, enforces credits and caps, and pairs with a dashboard so teams can see and bill for usage. It is open source, so other builders can use it in their own products.",
    ],
    focus: ["Per-user AI usage metering", "Credits, caps and enforcement", "Usage dashboard"],
    motif: "meter",
    wordmark: "mono",
    url: "https://batmeter-dashboard.vercel.app/",
  },
  {
    slug: "lwbat",
    name: "LWBat",
    tagline: "An AI language tutor that corrects you like a human would.",
    category: "AI language learning",
    status: "live",
    summary:
      "LWBat — Learn with Bat — lets you practise Spanish in conversation with an AI tutor that corrects you in real time, strict but kind, then turns your mistakes into quizzes until they stick.",
    description: [
      "You learn a language by being corrected. LWBat's tutor proofreads everything you write or say, flags grammar slips and weak vocabulary with interlinear, red-pen style corrections, and explains why.",
      "Every slip feeds a dynamic quiz generator, so you re-test yourself on your exact mistakes until they are gone.",
    ],
    focus: ["Conversation by text or voice", "Real-time, interlinear corrections", "Quizzes built from your own mistakes"],
    motif: "dialogue",
    wordmark: "serif",
    url: "https://lwbat-tutor-seven.vercel.app/",
    images: shots("lwbat"),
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
