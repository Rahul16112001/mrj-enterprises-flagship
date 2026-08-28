export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  activities: string[];
}

export const PROCESS_DATA: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    tagline: "Understanding Your Vision & Market",
    description: "We dive deep into your business goals, target audience, technical requirements, and competitor landscape to define the exact product roadmap.",
    activities: ["Requirement discovery session", "User persona & journey mapping", "Technical feasibility analysis"]
  },
  {
    number: "02",
    title: "PLAN",
    tagline: "Scope, Architecture & Milestones",
    description: "We define the feature backlog, database structures, integration points, technology stack, and sprint milestones with crystal-clear deliverables.",
    activities: ["Detailed sprint roadmap", "Database schema & API contracts", "Fixed timeline & deliverables"]
  },
  {
    number: "03",
    title: "DESIGN",
    tagline: "UI/UX & Interactive Prototypes",
    description: "We craft modern, user-friendly digital interfaces, clickable wireframes, and design systems tailored to your brand identity.",
    activities: ["Interactive Figma prototypes", "Design system & style guide", "User feedback & revisions"]
  },
  {
    number: "04",
    title: "BUILD",
    tagline: "Full-Stack Development Sprints",
    description: "We engineer the frontend, backend APIs, mobile applications, databases, and third-party integrations using modern, clean code.",
    activities: ["Clean TypeScript/Kotlin codebase", "Weekly progress demos", "Continuous integration builds"]
  },
  {
    number: "05",
    title: "TEST",
    tagline: "Quality Assurance & Performance",
    description: "We test across multiple screen sizes, browsers, and devices to ensure rock-solid reliability, fast load speeds, and airtight security.",
    activities: ["Cross-device & mobile testing", "Speed & SEO optimization", "Security & payload validation"]
  },
  {
    number: "06",
    title: "LAUNCH",
    tagline: "Production Deployment & Go-Live",
    description: "We handle domain configuration, cloud hosting setup, app store releases, and seamless production deployments to launch your product.",
    activities: ["Production cloud deployment", "DNS & SSL configuration", "Post-launch smoke testing"]
  },
  {
    number: "07",
    title: "SUPPORT",
    tagline: "Maintenance, Upgrades & Scaling",
    description: "We provide ongoing technical support, feature additions, monitoring, and performance scaling as your business and user base grow.",
    activities: ["Ongoing maintenance & updates", "Feature iteration & scaling", "Dedicated technical support"]
  }
];
