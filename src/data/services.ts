export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  whatItIs: string;
  whatWeBuild: string[];
  whoItIsFor: string;
  iconName: string;
  accent: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    tagline: "High-performance marketing and corporate websites built to convert.",
    whatItIs: "Custom-designed, lightning-fast marketing websites, landing pages, and corporate portals optimized for search engines, mobile devices, and customer conversion.",
    whatWeBuild: [
      "High-converting marketing & product landing pages",
      "Corporate & business brand websites",
      "Interactive portfolio & showcase experiences",
      "Content-managed editorial & blog websites",
      "Fast, SEO-optimized static & SSR web platforms"
    ],
    whoItIsFor: "Businesses, startups, agencies, and brands looking to establish an authoritative online presence and turn visitors into paying clients.",
    iconName: "Globe",
    accent: "blue"
  },
  {
    id: "web-application-development",
    number: "02",
    title: "Web Application Development",
    tagline: "Scalable dashboards, portals, and customer platforms.",
    whatItIs: "Interactive, data-rich web applications built with modern frontend frameworks and secure backend systems to handle complex workflows and high user traffic.",
    whatWeBuild: [
      "Customer & client self-service portals",
      "Real-time business intelligence dashboards",
      "Multi-sided marketplace platforms",
      "Internal operations & resource management tools",
      "B2B ordering & inventory management systems"
    ],
    whoItIsFor: "Companies needing dedicated software tools to automate operations, manage customers, or offer digital services online.",
    iconName: "LayoutDashboard",
    accent: "indigo"
  },
  {
    id: "mobile-app-development",
    number: "03",
    title: "Mobile App Development",
    tagline: "Native Android and cross-platform mobile apps.",
    whatItIs: "Smooth, responsive mobile applications engineered with native Kotlin and cross-platform technologies, offering offline support, push notifications, and fast touch interactions.",
    whatWeBuild: [
      "Native Android applications (Kotlin / Coroutines)",
      "Cross-platform iOS & Android mobile apps",
      "Offline-first audio, media & streaming players",
      "Location-aware & real-time tracking apps",
      "E-commerce & on-demand booking mobile clients"
    ],
    whoItIsFor: "Businesses wanting to reach mobile customers directly on their smartphones with high-retention native experiences.",
    iconName: "Smartphone",
    accent: "purple"
  },
  {
    id: "saas-development",
    number: "04",
    title: "SaaS Product Development",
    tagline: "Complete multi-tenant software platforms from scratch.",
    whatItIs: "End-to-end engineering of Software-as-a-Service (SaaS) products with subscription billing, team management, role-based access control, and scalable multi-tenant architecture.",
    whatWeBuild: [
      "Subscription billing & Stripe payment integrations",
      "Multi-tenant data isolation & account tiers",
      "User authentication, OAuth & team permissions",
      "Automated onboarding & analytics tracking",
      "Usage-based metering & quota management engines"
    ],
    whoItIsFor: "Founders and enterprises launching new subscription software businesses or digitizing their service into a recurring revenue product.",
    iconName: "Layers",
    accent: "cyan"
  },
  {
    id: "ai-development",
    number: "05",
    title: "AI Development & Integration",
    tagline: "Practical machine intelligence embedded into real products.",
    whatItIs: "Bespoke AI solutions and intelligent integrations that automate repetitive human tasks, extract unstructured data, power smart search, and personalize user journeys.",
    whatWeBuild: [
      "NLP semantic search & natural language querying",
      "Automated customer support & query classification",
      "Content & product recommendation engines",
      "Audio/image signal analysis & feature detection",
      "Custom AI workflow & data processing pipelines"
    ],
    whoItIsFor: "Companies looking to gain a competitive edge by embedding actionable AI and automation directly into their existing products.",
    iconName: "BrainCircuit",
    accent: "emerald"
  },
  {
    id: "business-automation",
    number: "06",
    title: "Business Automation & Bots",
    tagline: "Automated messaging bots and operational workflows.",
    whatItIs: "Custom conversational chatbots (WhatsApp, Telegram) and automated backend pipelines that connect your favorite tools and eliminate manual busywork.",
    whatWeBuild: [
      "WhatsApp & Telegram commerce & ordering bots",
      "Automated lead capture & CRM synchronization",
      "Webhook processing & third-party API connectors",
      "Automated email, SMS & invoice dispatch triggers",
      "Asynchronous background task & report generators"
    ],
    whoItIsFor: "Restaurants, service businesses, and sales teams that want to automate customer communications and eliminate manual data entry.",
    iconName: "Bot",
    accent: "blue"
  },
  {
    id: "custom-software",
    number: "07",
    title: "Custom Software Development",
    tagline: "Tailored systems engineered around your exact business model.",
    whatItIs: "When off-the-shelf software doesn't fit your operational requirements, we design and engineer bespoke software systems that match your exact business logic.",
    whatWeBuild: [
      "Custom ERP & specialized operations backends",
      "Proprietary algorithm & calculation engines",
      "High-bandwidth media streaming & VOD infrastructure",
      "Custom database architectures & legacy system modernization",
      "Secure REST & GraphQL API backends"
    ],
    whoItIsFor: "Enterprises and growing businesses with unique workflows that need purpose-built software with zero vendor limitations.",
    iconName: "Cpu",
    accent: "purple"
  },
  {
    id: "ui-ux-design",
    number: "08",
    title: "UI/UX & Product Design",
    tagline: "Intuitive, modern digital interfaces users love.",
    whatItIs: "Clean, user-centric product design that balances visual elegance with effortless usability, clear conversion funnels, and responsive design systems.",
    whatWeBuild: [
      "Complete user interface (UI) & user experience (UX) design",
      "Interactive clickable prototypes & wireframes",
      "Comprehensive design systems & component libraries",
      "Mobile app UX flows & gesture interactions",
      "Conversion-rate-optimized checkout & sign-up funnels"
    ],
    whoItIsFor: "Startups and businesses building new digital products who need a polished, modern aesthetic that builds immediate credibility.",
    iconName: "Palette",
    accent: "indigo"
  }
];
