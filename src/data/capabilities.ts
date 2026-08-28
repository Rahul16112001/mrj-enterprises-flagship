export interface CapabilityCard {
  number: string;
  title: string;
  description: string;
  features: string[];
  iconName: string;
  badge: string;
}

export const CAPABILITIES_DATA: CapabilityCard[] = [
  {
    number: "01",
    title: "WEBSITES",
    badge: "Fast & High-Converting",
    description: "High-performance marketing websites, business websites, landing pages, and corporate platforms engineered for speed and customer conversion.",
    features: ["Custom UI/UX", "SEO Optimized", "Blazing Fast Speed", "Mobile Responsive"],
    iconName: "Globe"
  },
  {
    number: "02",
    title: "WEB APPLICATIONS",
    badge: "Scalable & Dynamic",
    description: "Interactive dashboards, client portals, marketplaces, customer platforms, and internal business tools designed for complex workflows.",
    features: ["Real-Time Updates", "Role-Based Access", "Secure APIs", "Interactive UI"],
    iconName: "LayoutDashboard"
  },
  {
    number: "03",
    title: "MOBILE APPS",
    badge: "Android & Cross-Platform",
    description: "Native Android and cross-platform mobile applications with polished user experiences, offline caching, and responsive touch interactions.",
    features: ["Kotlin Native", "Offline Persistence", "Push Notifications", "Smooth 60fps UX"],
    iconName: "Smartphone"
  },
  {
    number: "04",
    title: "SAAS PRODUCTS",
    badge: "Subscription Ready",
    description: "Multi-user SaaS platforms, recurring subscription billing, user management, merchant dashboards, and complete business software suites.",
    features: ["Stripe Integration", "Multi-Tenant Data", "Team Permissions", "Analytics Deck"],
    iconName: "Layers"
  },
  {
    number: "05",
    title: "AI & AUTOMATION",
    badge: "Intelligent Workflows",
    description: "AI-powered workflows, intelligent chatbots (WhatsApp/Telegram), recommendation systems, and automated pipelines that eliminate manual work.",
    features: ["WhatsApp Bots", "NLP Intent Parsing", "Smart Recommendations", "Auto Sync"],
    iconName: "BrainCircuit"
  },
  {
    number: "06",
    title: "CUSTOM SOFTWARE",
    badge: "Tailored Engineering",
    description: "Bespoke digital systems and infrastructure built specifically around your unique business operations, integrations, and growth targets.",
    features: ["Custom Logic", "High Concurrency", "Database Architecture", "Zero Limitations"],
    iconName: "Cpu"
  }
];
