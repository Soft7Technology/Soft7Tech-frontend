/**
 * Selected work, using the project copy supplied by SOFT7 (18 Dec 2026).
 * Photos are temporary Unsplash stock images (18 Dec 2026, agreed with
 * Suhani) until SOFT7 supplies real screens; `image` says what to replace
 * each one with.
 */
export type Project = {
  slug: string;
  name: string;
  /** One-line promise, shown under the name. */
  headline: string;
  kind: "In-house product" | "Client project";
  summary: string;
  services: string[];
  /** Facts still to confirm with SOFT7 before launch. */
  confirm?: string;
  /** Poster colour while there is no image. */
  tone: "accent" | "deep" | "paper";
  /** What the real image should show. */
  image: string;
  /** What was built, taken only from the copy SOFT7 supplied. */
  features: string[];
  /** Temporary stock photo (Unsplash licence) until SOFT7 supplies screens. */
  photo?: { src: string; alt: string };
  /** Chapter-by-chapter images & copy for the GSAP ScrollTrigger story. */
  chapters?: {
    title: string;
    detail: string;
    image: string;
    alt: string;
  }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "soft7-whatsapp",
    features: ["Bulk campaigns", "No-code chatbots", "One shared team inbox for every customer chat", "Built on the official WhatsApp Business API"],
    photo: { src: "/images/work/soft7-whatsapp.webp", alt: "A phone showing the WhatsApp app icon" },
    name: "SOFT7: WhatsApp Business API & Automation",
    headline: "Automate conversations. Grow sales on WhatsApp.",
    kind: "In-house product",
    summary:
      "Send bulk campaigns, build no-code chatbots and handle every customer chat from one shared team inbox, all on the official WhatsApp Business API.",
    services: ["WhatsApp Business API", "AI & Automation"],
    tone: "accent",
    image: "the shared team inbox and a campaign screen, with demo data",
  },
  {
    slug: "collabix",
    features: ["Assign work", "Track progress", "Monitor screen activity in real time", "Works for in-office, remote and hybrid teams"],
    photo: { src: "/images/work/collabix.webp", alt: "A team working together at laptops" },
    name: "Collabix: Team & Task Management",
    headline: "Your team, tasks and productivity, all in one place.",
    kind: "In-house product",
    summary:
      "Assign work, track progress and monitor screen activity in real time. Built for in-office, remote and hybrid teams.",
    services: ["Custom Software", "Web Development"],
    tone: "deep",
    image: "task board and activity view, with demo data (no real user captures)",
  },
  {
    slug: "real-estate-leads-crm",
    features: ["Leads from every source in one dashboard", "Auto-assignment", "Follow-up reminders", "Pipeline reports"],
    photo: { src: "/images/work/real-estate-leads-crm.webp", alt: "A model house with a set of keys" },
    name: "Real Estate Leads CRM",
    headline: "Every lead captured. Every deal tracked.",
    kind: "Client project",
    summary:
      "A custom CRM that pulls leads from every source into one dashboard, with auto-assignment, follow-up reminders and pipeline reports.",
    services: ["CRM & Lead Management", "System Integration"],
    tone: "paper",
    image: "lead dashboard and pipeline report, client data blurred or demo",
  },
  {
    slug: "startup-delivery-app",
    features: ["Customer app", "Rider app", "Admin panel", "Real-time tracking"],
    photo: { src: "/images/work/startup-delivery-app.webp", alt: "A delivery rider on a scooter at night" },
    name: "Delivery App for a Startup",
    headline: "From order to doorstep, tracked live.",
    kind: "Client project",
    summary:
      "A complete delivery platform with a customer app, a rider app and an admin panel, plus real-time tracking.",
    services: ["Mobile App Development", "Custom Software"],
    tone: "deep",
    image: "customer app, rider app and the live tracking map side by side",
  },
];

/** The closing line of the section, supplied by SOFT7. */
export const WORK_SUMMARY = {
  title: "70+ projects delivered",
  headline: "Ideas into software that works.",
  text: "Web apps, mobile apps, CRMs and automation for startups and growing businesses.",
};

/**
 * Extended suite & module pages linked from /products so every clickable
 * product/module opens a dedicated GSAP ScrollTrigger story page.
 */
export const PRODUCT_MODULE_PAGES: Project[] = [
  {
    slug: "shared-team-inbox",
    name: "SOFT7: Shared Team Inbox",
    headline: "One shared WhatsApp inbox for every customer conversation.",
    kind: "In-house product",
    summary:
      "Route incoming WhatsApp messages across sales and support teams with clear ownership, internal notes, and zero missed replies.",
    services: ["WhatsApp Business API", "CRM & Lead Management"],
    tone: "accent",
    image: "multi-agent shared WhatsApp inbox",
    photo: { src: "/images/workspace-product.jpg", alt: "Shared team inbox workspace" },
    features: [
      "Multi-agent conversation routing",
      "Internal team notes & mentions",
      "Real-time SLA & response tracking",
      "Full customer timeline in one view",
    ],
  },
  {
    slug: "no-code-ai-chatbots",
    name: "SOFT7: No-Code AI Chatbots",
    headline: "Qualify leads and answer customer questions 24/7.",
    kind: "In-house product",
    summary:
      "Build visual drip flows and AI-assisted WhatsApp responders trained on your catalogs and FAQs with seamless human handoff.",
    services: ["AI & Automation", "WhatsApp Business API"],
    tone: "deep",
    image: "no-code AI chatbot builder",
    photo: { src: "/images/studio-team.jpg", alt: "AI chatbot engineering and flows" },
    features: [
      "Visual drag-and-drop flow builder",
      "AI answers trained on your docs",
      "Instant human-agent escalation",
      "Automated lead capture into CRM",
    ],
  },
  {
    slug: "white-label-saas",
    name: "SOFT7: White-Label & SaaS",
    headline: "Launch our proven platforms under your own brand.",
    kind: "In-house product",
    summary:
      "Rebrand SOFT7's multi-tenant messaging, CRM, and collaboration infrastructure with your custom domain, pricing, and client portals.",
    services: ["White-Label & SaaS Development", "Custom Software"],
    tone: "paper",
    image: "white-label SaaS portal",
    photo: { src: "/images/architecture-office.jpg", alt: "White-label SaaS architecture" },
    features: [
      "Custom domain & brand identity",
      "Multi-tenant workspace isolation",
      "Partner & reseller admin portals",
      "Managed cloud & ongoing updates",
    ],
  },
];

export const ALL_WORK_ITEMS: Project[] = [...PROJECTS, ...PRODUCT_MODULE_PAGES];
