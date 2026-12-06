export interface Capability {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
}

export const capabilities: Capability[] = [
  {
    slug: "full-stack",
    title: "Full-stack software development",
    summary: "End-to-end products, from data model to interface.",
    detail:
      "We take ownership of the whole system — database, services, and interface — so the pieces are designed to work together rather than bolted together later.",
    deliverables: ["Product architecture", "Production-grade codebases", "Testing and CI/CD", "Documentation and handover"],
  },
  {
    slug: "web-applications",
    title: "Web application engineering",
    summary: "Fast, accessible, maintainable web platforms.",
    detail:
      "Modern web applications engineered for performance and longevity — responsive, accessible, and built on foundations your team can keep extending.",
    deliverables: ["Customer-facing platforms", "Dashboards and internal tools", "Performance optimisation", "Accessibility"],
  },
  {
    slug: "backend-apis",
    title: "Backend and API development",
    summary: "Reliable services and clean interfaces between systems.",
    detail:
      "Well-designed APIs, services, and data layers that are secure by default, observable in production, and straightforward for other teams to integrate with.",
    deliverables: ["REST and GraphQL APIs", "Service design", "Data modelling", "Integrations and webhooks"],
  },
  {
    slug: "ai-systems",
    title: "AI integration and intelligent systems",
    summary: "Useful AI, grounded in your product and data.",
    detail:
      "We integrate language models and intelligent automation where they create real value — with evaluation, guardrails, and cost control designed in from the start.",
    deliverables: ["LLM features and agents", "Retrieval and context systems", "Workflow automation", "Evaluation and monitoring"],
  },
  {
    slug: "product-engineering",
    title: "UI/UX and product engineering",
    summary: "Interfaces designed and built by the same team.",
    detail:
      "Design and engineering in one loop: research, interaction design, and front-end implementation, so what ships is what was intended.",
    deliverables: ["Product and interaction design", "Design systems", "Prototyping", "Front-end engineering"],
  },
  {
    slug: "blockchain",
    title: "Blockchain and smart contracts",
    summary: "On-chain systems engineered with care.",
    detail:
      "Smart contract development and blockchain integration approached with the rigour the domain demands — clear specifications, thorough testing, and conservative design.",
    deliverables: ["Smart contract development", "Protocol integration", "Wallet and dApp front ends", "Testing and review"],
  },
  {
    slug: "consulting",
    title: "Technical consulting and system architecture",
    summary: "Clear technical direction before code is written.",
    detail:
      "Architecture reviews, technology selection, and technical strategy — for teams that want an experienced perspective on decisions that will be expensive to reverse.",
    deliverables: ["Architecture and design reviews", "Technology strategy", "Scalability planning", "Codebase audits"],
  },
];

export const engagementSteps = [
  {
    title: "Understand",
    body: "We start with the problem, the people it affects, and the constraints — not with a stack.",
  },
  {
    title: "Architect",
    body: "We define the system, the scope, and the trade-offs, and agree them with you in writing.",
  },
  {
    title: "Build",
    body: "Short, visible iterations. Working software early, reviewed together, refined continuously.",
  },
  {
    title: "Hand over or operate",
    body: "Documented, tested, and deployable. We hand over cleanly or stay on to run and evolve it.",
  },
];
