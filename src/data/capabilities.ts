export interface CapabilityCard {
  number: string;
  title: string;
  badge: string;
  description: string;
  previewType: "website" | "web-app" | "mobile" | "saas" | "ai" | "automation" | "custom" | "ecommerce";
  features: string[];
  iconName: string;
}

export const CAPABILITIES_DATA: CapabilityCard[] = [
  {
    number: "01",
    title: "WEBSITES",
    badge: "Fast & High-Converting",
    description: "High-performance marketing websites, business portals, and landing pages designed to build trust and turn visitors into clients.",
    previewType: "website",
    features: ["Custom UI/UX Design", "SEO Optimized", "Blazing Fast Speed", "Mobile Responsive"],
    iconName: "Globe"
  },
  {
    number: "02",
    title: "WEB APPLICATIONS",
    badge: "Scalable & Dynamic",
    description: "Interactive dashboards, client portals, marketplaces, customer platforms, and internal business tools for complex operations.",
    previewType: "web-app",
    features: ["Real-Time Updates", "Role-Based Access", "Secure APIs", "Interactive UI"],
    iconName: "LayoutDashboard"
  },
  {
    number: "03",
    title: "MOBILE APPS",
    badge: "Android & Cross-Platform",
    description: "Native Android (Kotlin) and cross-platform mobile apps with offline caching, background playback, and fluid touch gestures.",
    previewType: "mobile",
    features: ["Kotlin Native Core", "Offline Persistence", "Push Notifications", "60-120fps UX"],
    iconName: "Smartphone"
  },
  {
    number: "04",
    title: "SAAS PRODUCTS",
    badge: "Subscription Ready",
    description: "Complete multi-tenant SaaS platforms with automated billing, team accounts, usage quotas, and merchant dashboards.",
    previewType: "saas",
    features: ["Stripe Subscriptions", "Multi-Tenant Data", "Team Permissions", "Analytics Deck"],
    iconName: "Layers"
  },
  {
    number: "05",
    title: "AI SYSTEMS",
    badge: "Intelligent Workflows",
    description: "Domain-specific AI integrations, NLP semantic search, automated query classifiers, and smart recommendation algorithms.",
    previewType: "ai",
    features: ["Natural Language Search", "Intent Classifiers", "Recommendation Kernels", "Model Serving"],
    iconName: "BrainCircuit"
  },
  {
    number: "06",
    title: "AUTOMATION & BOTS",
    badge: "Workflow Efficiency",
    description: "WhatsApp and Telegram commerce bots, webhook pipelines, CRM sync, and background task orchestrators that eliminate busywork.",
    previewType: "automation",
    features: ["WhatsApp Commerce Bots", "Webhook Integration", "Automated Dispatches", "Background Queues"],
    iconName: "Bot"
  },
  {
    number: "07",
    title: "CUSTOM SOFTWARE",
    badge: "Tailored Architecture",
    description: "Bespoke digital systems and infrastructure built specifically around your unique business operations and scale requirements.",
    previewType: "custom",
    features: ["Custom Business Logic", "High Concurrency", "Database Architecture", "Zero Vendor Lock-in"],
    iconName: "Cpu"
  },
  {
    number: "08",
    title: "E-COMMERCE",
    badge: "Direct Sales Platforms",
    description: "High-speed storefronts, multi-channel ordering systems, custom cart checkouts, and seamless payment gateway integrations.",
    previewType: "ecommerce",
    features: ["Instant QR Checkout", "Secure Payments", "Inventory Management", "Order Tracking"],
    iconName: "ShoppingBag"
  }
];
