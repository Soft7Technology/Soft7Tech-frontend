export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  iconName: string;
  featured?: boolean;
  features: string[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
}

export interface BrandItem {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  gradient: string;
  services: string[];
  ctaLabel: string;
  externalUrl?: string;
}

export interface SolutionItem {
  slug: string;
  industry: string;
  headline: string;
  summary: string;
  workflows: string[];
  impactStat: string;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  brand: string;
  title: string;
  metric: string;
  metricLabel: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
}

export const COMPANY_INFO = {
  name: "SOFT7 Technology",
  shortName: "SOFT7",
  founded: "2021",
  location: "Nagpur, Maharashtra, India",
  address:
    "Daffodil, 5th Floor, Plot No. 6, Saraswat Co. Op. Society, Behind Chhatrapati Square Metro Station, Nagpur, MH 440025",
  email: "help@soft7.in",
  salesPhone: "+91 83277 30150",
  supportPhone: "+91 74075 08674",
  whatsappNumber: "918327730150",
  partnerBadge: "Official Meta Partner",
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "whatsapp-api",
    title: "WhatsApp Business API & Marketing Solutions",
    shortTitle: "WhatsApp API & Marketing",
    tagline: "Official Meta Cloud API messaging, broadcasts & conversion funnels",
    description:
      "Official Meta Partner delivering verified WhatsApp Business API onboarding, high-throughput broadcast campaigns, Click-to-WhatsApp ad funnels, and real-time webhook orchestration.",
    iconName: "MessageSquare",
    featured: true,
    features: [
      "Official Meta Green-Tick Verification Assistance",
      "High-Throughput Broadcast & Drip Campaigns",
      "Click-to-WhatsApp Ad Attribution & Funnels",
      "99.9% Uptime REST API & Webhooks",
    ],
    deliverables: [
      "Meta Business Manager & WABA Setup",
      "Pre-approved Utility & Marketing Templates",
      "Multi-agent Shared Team Inbox",
      "Meta Conversions API (CAPI) & Webhook Pipeline",
    ],
    metrics: [
      { label: "Open Rate", value: "98%" },
      { label: "API Uptime", value: "99.9%" },
      { label: "Onboarding", value: "< 24h" },
    ],
  },
  {
    slug: "crm-lead-management",
    title: "CRM & Lead Management",
    shortTitle: "CRM & Lead Mgmt",
    tagline: "Unified pipeline, smart routing, and automated follow-ups",
    description:
      "Centralize every WhatsApp, web, and ad inquiry into one intelligent CRM with automated agent assignment, lead scoring, and zero lead leakage.",
    iconName: "Database",
    featured: true,
    features: [
      "Unified Multi-Agent Contact Management",
      "Smart Round-Robin Lead Routing",
      "Automated Drip Follow-up Sequences",
      "Pipeline & Team SLA Analytics",
    ],
    deliverables: [
      "Custom Pipeline Stages & Lead Scoring",
      "Facebook, Instagram & Web Lead Sync",
      "Role-Based Access Control",
      "Zoho, HubSpot & Custom CRM Connectors",
    ],
    metrics: [
      { label: "Faster Follow-up", value: "4.2x" },
      { label: "Lead Leakage", value: "0%" },
      { label: "Team Visibility", value: "100%" },
    ],
  },
  {
    slug: "ai-business-automation",
    title: "AI & Business Automation",
    shortTitle: "AI & Automation",
    tagline: "Custom AI agents, RAG copilots & automated workflows",
    description:
      "Deploy enterprise AI agents trained on your knowledge base and automate repetitive operations across support, sales qualification, and internal workflows.",
    iconName: "Sparkles",
    featured: true,
    features: [
      "RAG Chatbots Trained on Your Docs & Catalogs",
      "24/7 Multi-Language Customer Support",
      "Smart Human-Agent Handoff",
      "Workflow Automation via Zapier, Make & APIs",
    ],
    deliverables: [
      "Custom Knowledge Base Ingestion",
      "Guardrailed AI Prompt & Flow Logic",
      "CRM & WhatsApp API Integration",
      "Accuracy & Resolution Analytics Dashboard",
    ],
    metrics: [
      { label: "Auto-Resolved", value: "78%" },
      { label: "Reply Speed", value: "< 2s" },
      { label: "Availability", value: "24/7" },
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Bespoke enterprise platforms, portals, and scalable backends",
    description:
      "End-to-end engineering of custom business software, internal operations portals, and high-availability microservices tailored to your workflows.",
    iconName: "Code2",
    featured: true,
    features: [
      "Custom Enterprise Web & Cloud Applications",
      "Microservices & REST/GraphQL APIs",
      "Legacy System Modernization",
      "Role-Based Security & Audit Compliance",
    ],
    deliverables: [
      "System Architecture & UI/UX Prototype",
      "Clean TypeScript / Node / Cloud Codebase",
      "Automated CI/CD & Security Hardening",
      "Post-Launch SLA & Maintenance",
    ],
    metrics: [
      { label: "Sprint Cadence", value: "2 Wks" },
      { label: "Lighthouse", value: "95+" },
      { label: "Since", value: "2021" },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "Native & cross-platform iOS and Android apps built for scale",
    description:
      "End-to-end iOS and Android mobile application engineering using React Native, Flutter, and native Swift/Kotlin with real-time push notifications and payment integration.",
    iconName: "Smartphone",
    features: [
      "iOS & Android Cross-Platform Builds",
      "Offline-First Sync & Push Alerts",
      "Stripe, Razorpay & UPI Payments",
      "App Store & Play Store Deployment",
    ],
    deliverables: [
      "Interactive Mobile Prototype",
      "React Native / Flutter Production App",
      "Backend API & Auth Integration",
      "Store Submission & Analytics",
    ],
    metrics: [
      { label: "Platforms", value: "iOS+Android" },
      { label: "Crash-Free", value: "99.8%" },
      { label: "Launch", value: "4–8 Wks" },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    tagline: "High-converting Next.js websites, 3D experiences & e-commerce",
    description:
      "Modern, blazing-fast websites engineered with Next.js, Tailwind CSS, and interactive Three.js visuals — built for global SEO, speed, and conversion.",
    iconName: "Globe",
    features: [
      "Next.js SSR & Technical SEO Architecture",
      "Interactive 3D / WebGL Product Showcases",
      "E-Commerce & Payment Gateway Integration",
      "Core Web Vitals Optimization",
    ],
    deliverables: [
      "Custom Design System & Responsive UI",
      "Schema.org & Sitemap SEO Setup",
      "CMS / Blog & Lead Form Backend",
      "Cloud Deployment & Analytics",
    ],
    metrics: [
      { label: "Page Speed", value: "< 1.2s" },
      { label: "SEO Score", value: "100" },
      { label: "Mobile Ready", value: "100%" },
    ],
  },
  {
    slug: "white-label-saas-development",
    title: "White-Label & SaaS Development",
    shortTitle: "White-Label & SaaS",
    tagline: "Multi-tenant SaaS products & rebrandable platforms ready to scale",
    description:
      "Launch your own branded SaaS product or white-label platform with multi-tenant architecture, subscription billing, custom domains, and partner dashboards.",
    iconName: "Layers",
    features: [
      "Multi-Tenant Architecture & Tenant Isolation",
      "Custom Domain & White-Label Branding",
      "Subscription Billing & Usage Metering",
      "Partner, Reseller & Admin Portals",
    ],
    deliverables: [
      "Multi-Tenant Database & Auth Design",
      "Stripe / Razorpay Subscription Engine",
      "Self-Serve Onboarding & Tenant Settings",
      "Scalable Cloud Deployment & Monitoring",
    ],
    metrics: [
      { label: "Multi-Tenant", value: "100%" },
      { label: "Uptime SLA", value: "99.9%" },
      { label: "Time-to-Market", value: "2x Faster" },
    ],
  },
  {
    slug: "it-consulting-managed-services",
    title: "IT Consulting & Managed Services",
    shortTitle: "IT Consulting & Managed",
    tagline: "Cloud architecture, DevOps reliability, and 24/7 managed support",
    description:
      "Strategic technology advisory, cloud infrastructure optimization, security audits, and proactive 24/7 managed operations for growing global enterprises.",
    iconName: "ShieldCheck",
    features: [
      "Cloud Architecture & Cost Optimization",
      "24/7 Infrastructure Monitoring & Incident SLA",
      "DevOps, CI/CD & Container Orchestration",
      "Security Audits & Compliance Hardening",
    ],
    deliverables: [
      "Technology Roadmap & Architecture Audit",
      "Automated Backup & Disaster Recovery",
      "Dedicated SLA Support & Uptime Reporting",
      "Monthly Performance & Security Reviews",
    ],
    metrics: [
      { label: "SLA Uptime", value: "99.95%" },
      { label: "Response", value: "< 15m" },
      { label: "Support", value: "24/7" },
    ],
  },
  {
    slug: "system-integration",
    title: "System Integration",
    shortTitle: "System Integration",
    tagline: "Seamless API, ERP, CRM, and payment middleware orchestration",
    description:
      "Connect disparate business systems — ERPs, CRMs, WhatsApp APIs, payment gateways, and data warehouses — into a unified, real-time operational backbone.",
    iconName: "Workflow",
    features: [
      "Bi-Directional ERP, CRM & Accounting Sync",
      "Custom REST, GraphQL & Webhook Middleware",
      "Payment Gateway & Inventory Orchestration",
      "Automated Error Retry & Audit Logging",
    ],
    deliverables: [
      "API Mapping & Data Schema Alignment",
      "Fault-Tolerant Queue & Webhook Workers",
      "Real-Time Sync Monitoring Dashboard",
      "Full API Documentation & Runbooks",
    ],
    metrics: [
      { label: "Sync Latency", value: "< 1s" },
      { label: "Data Accuracy", value: "99.9%" },
      { label: "Manual Entry", value: "0%" },
    ],
  },
];

export const BRANDS: BrandItem[] = [
  {
    slug: "soft7-api",
    name: "SOFT7 API",
    badge: "WhatsApp, CRM & AI",
    tagline: "WhatsApp Business API, CRM & AI Automation Platform",
    description:
      "Our flagship SaaS platform powering WhatsApp Business API broadcasts, unified CRM & lead management, and AI-driven business automation.",
    gradient: "from-emerald-500 to-emerald-700",
    services: [
      "WhatsApp Business API & Marketing",
      "CRM & Lead Management",
      "AI & Business Automation",
      "Shared Team Inbox & Analytics",
    ],
    ctaLabel: "Explore SOFT7 API",
    externalUrl: "https://app.soft7.in",
  },
  {
    slug: "soft7-connect",
    name: "SOFT7 Connect",
    badge: "Growth & Consulting",
    tagline: "Marketing Solutions, Lead Funnels & IT Advisory",
    description:
      "Dedicated growth and advisory division delivering Click-to-WhatsApp marketing solutions, conversion funnels, and strategic IT consulting.",
    gradient: "from-teal-500 to-emerald-600",
    services: [
      "WhatsApp Marketing Solutions",
      "Click-to-WhatsApp Ad Funnels",
      "IT Consulting & Managed Services",
      "Performance ROI Analytics",
    ],
    ctaLabel: "Explore SOFT7 Connect",
  },
  {
    slug: "soft7-core",
    name: "SOFT7 Core",
    badge: "Software & Integration",
    tagline: "Custom Software, Mobile, Web, White-Label SaaS & Integrations",
    description:
      "Our global engineering division building custom software, mobile and web apps, white-label SaaS platforms, and enterprise system integrations.",
    gradient: "from-emerald-800 to-emerald-600",
    services: [
      "Custom Software, Web & Mobile Apps",
      "White-Label & SaaS Development",
      "Enterprise System Integration",
      "Managed Cloud & DevOps SLA",
    ],
    ctaLabel: "Explore SOFT7 Core",
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "ecommerce",
    industry: "E-Commerce & D2C",
    headline: "Recover abandoned carts & convert COD to prepaid on WhatsApp",
    summary:
      "Connect Shopify or WooCommerce to automate order alerts, cart recovery nudges, and catalog browsing directly inside WhatsApp.",
    workflows: [
      "Automated 15-min Abandoned Cart Recovery",
      "COD-to-Prepaid Razorpay Payment Links",
      "Live Shipment & Tracking Notifications",
    ],
    impactStat: "+34% Cart Recovery",
  },
  {
    slug: "education",
    industry: "Education & EdTech",
    headline: "Qualify student inquiries 24/7 & boost webinar attendance",
    summary:
      "Capture Meta Lead Ads instantly, answer course fee questions via AI bots, and send automated counseling reminders.",
    workflows: [
      "Instant Brochure & Fee Structure Delivery",
      "Automated Counselor Slot Booking",
      "Webinar & Batch Start Reminders",
    ],
    impactStat: "3.5x Faster Counseling",
  },
  {
    slug: "real-estate",
    industry: "Real Estate",
    headline: "Turn property ad clicks into scheduled site visits automatically",
    summary:
      "Share floor plans, location pins, and EMI calculators on WhatsApp while routing hot buyers straight to your sales advisors.",
    workflows: [
      "Budget & BHK Bot Qualification",
      "Instant Brochure & Floor-Plan PDFs",
      "Automated Site Visit Confirmations",
    ],
    impactStat: "2.8x Site Visits",
  },
  {
    slug: "healthcare",
    industry: "Healthcare & Clinics",
    headline: "Streamline patient bookings, reports & follow-up care",
    summary:
      "Reduce no-shows with automated WhatsApp appointment confirmations, lab report delivery, and doctor availability menus.",
    workflows: [
      "2-Way Appointment Booking & Rescheduling",
      "Secure PDF Report Delivery",
      "Post-Visit Care & Review Nudges",
    ],
    impactStat: "-45% No-Shows",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "app-soft7-in",
    client: "app.soft7.in",
    industry: "WhatsApp SaaS & CRM",
    brand: "SOFT7 API",
    title: "Official Meta WhatsApp Business API & Smart Team Inbox Platform",
    metric: "9,293+",
    metricLabel: "Active Businesses",
    summary:
      "Full-stack SaaS portal powering high-throughput WhatsApp broadcasts, multi-agent shared inboxes, no-code AI chatbots, and Meta Lead Ads CRM sync.",
    stack: ["Meta Cloud API", "React / Next.js", "Node.js", "PostgreSQL"],
    liveUrl: "https://app.soft7.in",
  },
  {
    id: "collabix",
    client: "Collabix",
    industry: "Collaboration & Workflow SaaS",
    brand: "SOFT7 Core",
    title: "Collabix — Unified team collaboration, task & client workflow platform",
    metric: "3.4x",
    metricLabel: "Team Velocity",
    summary:
      "Engineered by SOFT7 Technology to streamline cross-functional project execution, real-time team communication, and client delivery pipelines.",
    stack: ["Next.js", "TypeScript", "Node.js", "WebSockets"],
  },
  {
    id: "d2c-fashion",
    client: "VastraCraft D2C",
    industry: "E-Commerce",
    brand: "SOFT7 Connect",
    title: "Automated WhatsApp cart recovery & COD verification at scale",
    metric: "4.3x",
    metricLabel: "ROI in 60 Days",
    summary:
      "Integrated Shopify webhooks with app.soft7.in to recover abandoned carts and verify COD orders, cutting RTO losses by 29%.",
    stack: ["WhatsApp Cloud API", "Shopify Webhooks", "Razorpay"],
  },
];
