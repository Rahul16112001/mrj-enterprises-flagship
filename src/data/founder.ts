export interface Principle {
  id: string;
  number: string;
  title: string;
  statement: string;
  description: string;
  iconName: string;
}

export interface PipelineStage {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  systemArtifact: string;
}

export const WHY_MRJ_PRINCIPLES: Principle[] = [
  {
    id: "system-thinking",
    number: "01",
    title: "System Thinking",
    statement: "We think beyond individual features.",
    description: "Every button, API route, and database query is part of an interdependent ecosystem. We engineer cohesive end-to-end architectures rather than isolated patches.",
    iconName: "Network"
  },
  {
    id: "product-mindset",
    number: "02",
    title: "Product Mindset",
    statement: "We build around real user problems.",
    description: "Code without business context is overhead. Every architectural choice is made to maximize reliability, user delight, and tangible operational leverage.",
    iconName: "Target"
  },
  {
    id: "fullstack-ownership",
    number: "03",
    title: "Full-Stack Ownership",
    statement: "Frontend, backend, data, and infrastructure.",
    description: "No fragmented handoffs or finger-pointing between UI developers and backend teams. We maintain complete domain ownership from UI interaction down to cloud egress.",
    iconName: "Layers"
  },
  {
    id: "ai-native",
    number: "04",
    title: "AI-Native Engineering",
    statement: "AI is integrated where it creates actual value.",
    description: "We avoid superficial chatbot gimmicks. We engineer purposeful intelligence: semantic search, audio classification, NLP intent matching, and predictive caching.",
    iconName: "BrainCircuit"
  },
  {
    id: "engineering-depth",
    number: "05",
    title: "Engineering Depth",
    statement: "Complex systems are treated as engineering problems.",
    description: "Concurrency bottlenecks, multi-CDN failovers, offline persistence, and low-latency WebSockets are solved with rigorous computer science and proven patterns.",
    iconName: "Cpu"
  },
  {
    id: "ship-over-talk",
    number: "06",
    title: "Ship > Talk",
    statement: "Working products matter more than presentations.",
    description: "We measure progress in clean builds, working prototypes, and scalable production deployments that perform reliably under real-world load.",
    iconName: "Rocket"
  }
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: "01",
    title: "DISCOVER",
    tagline: "Deconstruct the Problem Space",
    description: "We analyze technical constraints, user requirements, scale requirements, and data flows to define a clear problem boundary.",
    deliverables: ["System Requirements Spec", "Data Flow Blueprint", "Integration Matrix"],
    systemArtifact: "ARCHITECTURE_BRIEF.md"
  },
  {
    step: "02",
    title: "ARCHITECT",
    tagline: "Design the Complete Topology",
    description: "We map out API contracts, database schemas, caching policies, state machines, and failover topologies before writing production code.",
    deliverables: ["Database Schema (ERD)", "API Contract (OpenAPI)", "Failover Strategy"],
    systemArtifact: "SYSTEM_TOPOLOGY.drawio"
  },
  {
    step: "03",
    title: "ENGINEER",
    tagline: "Build Core Engine & Interfaces",
    description: "We implement robust frontend interfaces, low-latency backend APIs, and native mobile modules using clean, strongly-typed codebases.",
    deliverables: ["TypeScript Core", "High-Performance UI", "Secure Backend Services"],
    systemArtifact: "CORE_SERVICES_SRC"
  },
  {
    step: "04",
    title: "INTELLIGENCE",
    tagline: "Embed AI & Automation Logic",
    description: "We integrate domain-specific AI models, NLP parsers, recommendation loops, and automated webhook event pipelines.",
    deliverables: ["Intent Classifiers", "Recommendation Kernels", "Automated State Machines"],
    systemArtifact: "AI_INFERENCE_PIPELINE"
  },
  {
    step: "05",
    title: "TEST",
    tagline: "Stress-Test & Edge Case Validation",
    description: "We execute automated unit tests, network degradation simulations, concurrency stress testing, and accessibility audits.",
    deliverables: ["End-to-End Test Suite", "Load & Concurrency Benchmarks", "Security Token Audits"],
    systemArtifact: "TEST_VERIFICATION_MATRIX"
  },
  {
    step: "06",
    title: "DEPLOY",
    tagline: "Continuous Edge Distribution",
    description: "We ship to production with automated CI/CD pipelines, multi-CDN edge configurations, health check alarms, and zero-downtime rolls.",
    deliverables: ["Docker Containers", "Multi-CDN Edge Rules", "Automated CI/CD Workflows"],
    systemArtifact: "PRODUCTION_RELEASE_v1"
  },
  {
    step: "07",
    title: "SCALE",
    tagline: "Telemetry, Optimize & Expand",
    description: "We monitor telemetry, optimize query execution plans, refine caching hit rates, and iterate features based on real system feedback.",
    deliverables: ["Real-time Telemetry Dashboard", "Query Performance Optimization", "Dynamic Scalability"],
    systemArtifact: "TELEMETRY_STREAM"
  }
];

export const FOUNDER_MILESTONES = [
  {
    period: "Ongoing Engineering",
    title: "Distributed Commerce & Multi-Channel Ingestion",
    project: "QFlow SaaS Engine",
    description: "Architecting omni-channel messaging bots (WhatsApp/Telegram) and real-time merchant kitchen displays for automated venue workflows."
  },
  {
    period: "Production Deployment",
    title: "Enterprise Video Infrastructure & Multi-CDN",
    project: "Ozzie Vault",
    description: "Designed 4K adaptive video delivery system with WebRTC/HLS transcoding, device fingerprinting, and dynamic edge failover matrix."
  },
  {
    period: "System Architecture",
    title: "AI Audio Engine & Offline Android System",
    project: "MRJ Music",
    description: "Engineered offline-first Kotlin player with ExoPlayer audio core, BPM signal analysis, and acoustic NLP discovery loops."
  },
  {
    period: "Foundation & Core Systems",
    title: "Full-Stack Software & Systems Engineering",
    project: "MRJ Enterprises",
    description: "Established MRJ Enterprises to build high-performance software systems, custom SaaS platforms, and intelligent automation for startups and businesses."
  }
];
