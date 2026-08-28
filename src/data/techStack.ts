import { TechItem } from "@/types";

export const TECH_CONSTELLATION: TechItem[] = [
  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    iconName: "Code2",
    description: "Component-driven user interface architecture with concurrent rendering and custom state hooks.",
    usedIn: ["Ozzie Vault", "QFlow Dashboard", "MRJ Web Platform"],
    level: "Core"
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    iconName: "Globe",
    description: "Hybrid SSR / SSG framework with edge API routes, server components, and streaming metadata.",
    usedIn: ["MRJ Web Platform", "QFlow Web Engine"],
    level: "Core"
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    iconName: "FileCode",
    description: "Strict compile-time type safety across full-stack contracts, API models, and client state.",
    usedIn: ["Ozzie Vault", "QFlow", "Systems Lab"],
    level: "Core"
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    iconName: "Palette",
    description: "Utility-first design tokens powering responsive, accessible, and high-performance interfaces.",
    usedIn: ["Ozzie Vault", "QFlow", "MRJ Music PWA"],
    level: "Core"
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    iconName: "Server",
    description: "Asynchronous event-driven I/O engine for high-concurrency microservices, WebSockets, and bots.",
    usedIn: ["Ozzie Vault API", "QFlow Engine", "Webhook Hub"],
    level: "Core"
  },
  {
    id: "python",
    name: "Python",
    category: "backend",
    iconName: "Terminal",
    description: "Data extraction pipelines, mathematical modeling, and AI/ML model inference backends.",
    usedIn: ["Systems Lab AI", "Recommendation Pipelines"],
    level: "Core"
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "backend",
    iconName: "Zap",
    description: "High-throughput asynchronous Python framework with auto-generated OpenAPI documentation.",
    usedIn: ["AI Intent Classifier", "ML Microservices"],
    level: "Specialized"
  },
  {
    id: "websockets",
    name: "WebSockets",
    category: "backend",
    iconName: "Radio",
    description: "Bidirectional persistent streaming channels for live merchant notifications and telemetric streams.",
    usedIn: ["QFlow KDS", "Ozzie Vault Telemetry Deck"],
    level: "Production"
  },

  // Database & Caching
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    iconName: "Database",
    description: "ACID-compliant relational database with complex indexing, JSONB storage, and transactional safety.",
    usedIn: ["Ozzie Vault", "QFlow Store", "Platform Accounts"],
    level: "Core"
  },
  {
    id: "redis",
    name: "Redis",
    category: "database",
    iconName: "Layers",
    description: "In-memory key-value cache, distributed session lock manager, and Pub/Sub event messaging bus.",
    usedIn: ["Ozzie Vault Quota Limiter", "QFlow Realtime Dispatch"],
    level: "Core"
  },
  {
    id: "room-db",
    name: "Room DB",
    category: "database",
    iconName: "HardDrive",
    description: "Type-safe SQLite abstraction layer for persistent on-device caching in native Android applications.",
    usedIn: ["MRJ Music Native"],
    level: "Production"
  },
  {
    id: "indexeddb",
    name: "IndexedDB",
    category: "database",
    iconName: "Archive",
    description: "Client-side structured NoSQL database for browser-based offline media storage and telemetry buffering.",
    usedIn: ["MRJ Music PWA", "Web Client Cache"],
    level: "Production"
  },

  // Mobile
  {
    id: "kotlin",
    name: "Kotlin",
    category: "mobile",
    iconName: "Smartphone",
    description: "Modern expressive JVM language powering robust, crash-free Android applications and background services.",
    usedIn: ["MRJ Music Android"],
    level: "Core"
  },
  {
    id: "android-sdk",
    name: "Android SDK",
    category: "mobile",
    iconName: "Cpu",
    description: "Native platform APIs for MediaSession controls, foreground audio services, and hardware audio decoders.",
    usedIn: ["MRJ Music Android"],
    level: "Core"
  },
  {
    id: "exoplayer",
    name: "ExoPlayer",
    category: "mobile",
    iconName: "PlayCircle",
    description: "Extensible low-level Android media playback engine supporting DASH, SmoothStreaming, and HLS protocols.",
    usedIn: ["MRJ Music Audio Core"],
    level: "Specialized"
  },
  {
    id: "coroutines",
    name: "Kotlin Coroutines",
    category: "mobile",
    iconName: "Activity",
    description: "Structured concurrency for non-blocking asynchronous audio indexing and background file operations.",
    usedIn: ["MRJ Music Android"],
    level: "Production"
  },

  // AI & Intelligence
  {
    id: "nlp-intent",
    name: "NLP & Intent Engines",
    category: "ai",
    iconName: "Brain",
    description: "Semantic query tokenization, entity extraction, and conversational intent matching.",
    usedIn: ["MRJ Music Search", "QFlow Bot Parsing", "Systems Lab"],
    level: "Production"
  },
  {
    id: "rec-systems",
    name: "Recommendation Systems",
    category: "ai",
    iconName: "Compass",
    description: "Collaborative and content-based acoustic feature vector matching for personalized audio clustering.",
    usedIn: ["MRJ Music Discovery Core"],
    level: "Production"
  },
  {
    id: "scikit-learn",
    name: "scikit-learn",
    category: "ai",
    iconName: "Sparkles",
    description: "Machine learning algorithms for feature clustering, classification, and statistical data modeling.",
    usedIn: ["Audio Signal Analysis", "Systems Lab Lab"],
    level: "Production"
  },

  // Infrastructure & Cloud
  {
    id: "multi-cdn",
    name: "Multi-CDN Architecture",
    category: "infrastructure",
    iconName: "ShieldCheck",
    description: "Dynamic edge failover matrix balancing egress bandwidth across redundant global content networks.",
    usedIn: ["Ozzie Vault Video Distribution"],
    level: "Specialized"
  },
  {
    id: "rest-apis",
    name: "REST & Webhook APIs",
    category: "infrastructure",
    iconName: "Network",
    description: "Deterministic versioned endpoints with rate limiting, signature verification, and OpenAPI specs.",
    usedIn: ["Ozzie Vault", "QFlow", "Systems Lab"],
    level: "Core"
  },
  {
    id: "hls-streaming",
    name: "HLS / WebRTC Streaming",
    category: "infrastructure",
    iconName: "Video",
    description: "Adaptive bitrate live & VOD streaming protocols with segmented media manifests and tokenized DRM keys.",
    usedIn: ["Ozzie Vault"],
    level: "Specialized"
  },
  {
    id: "github-actions",
    name: "CI/CD & DevOps",
    category: "infrastructure",
    iconName: "GitBranch",
    description: "Automated linting, unit testing, container compilation, and continuous edge deployment pipelines.",
    usedIn: ["All Production Repositories"],
    level: "Core"
  }
];
