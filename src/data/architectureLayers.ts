import { ArchitectureLayer } from "@/types";

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "01-client",
    number: "01",
    name: "Client Interfaces",
    subtitle: "Native Android • Responsive Web • PWA • Messaging Bots",
    technologies: ["Kotlin / Jetpack", "React / Next.js", "PWA / Service Workers", "WhatsApp / Telegram"],
    role: "Delivers zero-jank user interactions, offline data buffering, touch feedback, and real-time audio/video rendering.",
    latencyBudget: "< 16ms (60-120fps UI thread)",
    resilienceModel: "Offline-first persistence with local optimistic UI state updates and automatic background synchronization.",
    keyProtocols: ["HTTPS", "WSS", "WebRTC", "MediaSession API"]
  },
  {
    id: "02-gateway",
    number: "02",
    name: "Edge & Application Gateway",
    subtitle: "GeoDNS • TLS 1.3 • Edge Routing • DDoS Shielding",
    technologies: ["GeoDNS", "Edge Workers", "TLS 1.3 Termination", "Reverse Proxy"],
    role: "Terminates incoming client connections at the closest global edge node, validates cryptographic tokens, and shields upstream services.",
    latencyBudget: "< 10ms at Edge",
    resilienceModel: "Multi-region DNS failover with automatic circuit breaking for degraded origin clusters.",
    keyProtocols: ["HTTP/3", "QUIC", "TLS 1.3", "GeoIP Routing"]
  },
  {
    id: "03-api",
    number: "03",
    name: "API & Event Ingestion Layer",
    subtitle: "REST Endpoints • Webhook Receivers • WebSocket Hub",
    technologies: ["Node.js / Express", "FastAPI", "WebSockets Server", "OpenAPI"],
    role: "Ingests client requests, authenticates JWT session tokens, validates JSON schema contracts, and dispatches webhook payloads.",
    latencyBudget: "< 25ms execution",
    resilienceModel: "Token bucket rate-limiting and asynchronous webhook ingestion with exponential backoff retries.",
    keyProtocols: ["REST / JSON", "WebSockets", "Webhook HMAC-SHA256"]
  },
  {
    id: "04-logic",
    number: "04",
    name: "Business Logic & State Machines",
    subtitle: "Deterministic Workflows • Transactional Boundaries • Rules Engine",
    technologies: ["TypeScript Core", "Finite State Machines", "Prisma Middleware", "Policy Evaluator"],
    role: "Executes core domain logic: order state transitions, subscriber quota enforcement, entitlement checks, and payment reconciliations.",
    latencyBudget: "< 40ms transaction cycle",
    resilienceModel: "Strict transactional isolation with distributed optimistic concurrency locks to prevent double-commit hazards.",
    keyProtocols: ["ACID Transactions", "State Machine Emitter", "Domain Events"]
  },
  {
    id: "05-intelligence",
    number: "05",
    name: "Intelligence & Signal Processing",
    subtitle: "NLP Intent Parsing • Acoustic Audio DSP • Recommendation Clustering",
    technologies: ["Python", "scikit-learn", "NLP Tokenizers", "Web Audio DSP / FFT"],
    role: "Analyzes unstructured text for intent classification, calculates acoustic similarity vectors for music discovery, and personalizes feeds.",
    latencyBudget: "< 60ms inference / async batch",
    resilienceModel: "Graceful fallback to heuristic and rule-based clustering when high-load thresholds are exceeded.",
    keyProtocols: ["Vector Embeddings", "Audio FFT", "Cosine Similarity Matrix"]
  },
  {
    id: "06-cache-bus",
    number: "06",
    name: "Cache & Distributed Event Bus",
    subtitle: "In-Memory Key-Value • Pub/Sub Messaging • Session Blacklists",
    technologies: ["Redis Cluster", "Redis Pub/Sub", "BullMQ Job Queues", "Distributed Locks"],
    role: "Enables sub-millisecond session validation, real-time message fanout across merchant terminals, and job scheduling.",
    latencyBudget: "< 2ms memory lookup",
    resilienceModel: "Redis sentinel clustering with automatic master-replica failover and memory eviction policies.",
    keyProtocols: ["RESP Protocol", "In-Memory Pub/Sub", "Distributed Lock (Redlock)"]
  },
  {
    id: "07-data",
    number: "07",
    name: "Data Persistence Layer",
    subtitle: "Relational ACID DB • On-Device SQLite • Audit Telemetry Store",
    technologies: ["PostgreSQL", "Room DB (Android)", "IndexedDB (Browser)", "Prisma Client"],
    role: "Provides durable storage for relational records, customer accounts, order histories, device catalogs, and audit logs.",
    latencyBudget: "< 15ms indexed queries",
    resilienceModel: "Write-ahead logging, automated point-in-time recovery, and multi-tenant schema partitioning.",
    keyProtocols: ["PostgreSQL Wire", "SQLite C Bindings", "Encrypted Data at Rest"]
  },
  {
    id: "08-storage-cdn",
    number: "08",
    name: "Storage & Global Delivery",
    subtitle: "Multi-CDN Egress • HLS Chunk Packaging • Object Storage",
    technologies: ["Multi-CDN Matrix", "Object Storage (S3-compatible)", "HLS Segmenter", "AES-128 Encryption"],
    role: "Stores master media assets, serves cached video segments with sub-second time-to-first-frame, and balances egress across providers.",
    latencyBudget: "< 80ms TTFB globally",
    resilienceModel: "Automated multi-CDN switching during upstream provider degradation with fallback origin caching.",
    keyProtocols: ["HLS (m3u8/ts)", "Signed URLs", "Range Requests", "HTTP/2"]
  }
];
