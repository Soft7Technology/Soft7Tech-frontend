/**
 * SOFT7's nine services in four capability areas, exactly as given in the
 * brief. Slugs match the existing /services/[slug] pages.
 */

export type Service = {
  name: string;
  /** Short form for tight spaces (hero trail, footer). */
  short: string;
  slug: string;
  /** What the client gets, in one plain line. No claims or numbers. */
  outcome: string;
};

export type CapabilityGroup = {
  index: string;
  name: string;
  slug: string;
  summary: string;
  services: Service[];
};

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: "01",
    name: "Digital Engineering",
    slug: "digital-engineering",
    summary: "Software, websites and apps built to fit how your business works.",
    services: [
      { name: "Custom Software Development", short: "Custom Software", slug: "custom-software-development", outcome: "Internal tools and platforms shaped around your own processes." },
      { name: "Web Development", short: "Web Development", slug: "web-development", outcome: "Websites and web apps that load fast and work on every screen." },
      { name: "Mobile App Development", short: "Mobile Apps", slug: "mobile-app-development", outcome: "iOS and Android apps for your customers or your teams in the field." },
    ],
  },
  {
    index: "02",
    name: "Intelligent Automation",
    slug: "intelligent-automation",
    summary: "Repetitive work handed to software, and customer conversations on the channel your customers already use.",
    services: [
      { name: "AI & Business Automation", short: "AI & Automation", slug: "ai-business-automation", outcome: "Chatbots, document handling and workflows that run without manual steps." },
      {
        name: "WhatsApp Business API & Marketing Solutions",
        short: "WhatsApp Business API",
        slug: "whatsapp-api",
        outcome: "Broadcasts, support and sales conversations on WhatsApp.",
      },
    ],
  },
  {
    index: "03",
    name: "Business Systems",
    slug: "business-systems",
    summary: "Your leads, customers and tools in one connected place.",
    services: [
      { name: "CRM & Lead Management", short: "CRM & Leads", slug: "crm-lead-management", outcome: "Every lead captured, assigned and followed up." },
      { name: "System Integration", short: "System Integration", slug: "system-integration", outcome: "The tools you already use, connected so data moves between them." },
    ],
  },
  {
    index: "04",
    name: "Digital Infrastructure",
    slug: "digital-infrastructure",
    summary: "Products you can sell under your own brand, and the support to keep them running.",
    services: [
      { name: "White-Label & SaaS Development", short: "White-Label & SaaS", slug: "white-label-saas-development", outcome: "Software products built for you to brand and sell." },
      {
        name: "IT Consulting & Managed Services",
        short: "IT Consulting",
        slug: "it-consulting-managed-services",
        outcome: "Advice on what to build, and people to look after it once it is live.",
      },
    ],
  },
];

/** All nine services in order, with their group. */
export const ALL_SERVICES = CAPABILITIES.flatMap((g) =>
  g.services.map((s) => ({ ...s, group: g.name, groupIndex: g.index }))
);
