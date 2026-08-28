import { CaseStudy } from "@/types";

export const FLAGSHIP_PROJECTS: CaseStudy[] = [
  {
    id: "ozzie-vault",
    slug: "ozzie-vault",
    title: "OZZIE VAULT",
    tagline: "Enterprise Video Infrastructure",
    category: "Streaming Infrastructure & Security",
    liveUrl: "https://www.ozzievault.com",
    problem:
      "High-bandwidth video streaming platforms face severe operational risks from single-CDN latency bottlenecks, unauthorized restreaming, excessive egress costs, and lack of real-time viewer telemetry across geo-distributed devices.",
    solution:
      "Architected and deployed a multi-CDN VOD and live streaming infrastructure engineered with real-time stream tokenization, automatic edge failover routing, adaptive HLS bitrate switching, subscriber quota enforcement, and device fingerprint auditing.",
    architectureDiagram: {
      steps: [
        {
          layer: "01. INGEST & VIEWER",
          title: "Global Client Tier",
          tech: "Web / Native / Smart TV",
          description: "Adaptive HLS client with dynamic buffer optimization and cryptographic session token handshake."
        },
        {
          layer: "02. EDGE & CDN",
          title: "Multi-CDN Failover Matrix",
          tech: "Edge Workers / GeoDNS",
          description: "Real-time edge health telemetry switches egress traffic between CDN providers based on latency and packet loss."
        },
        {
          layer: "03. STREAMING CORE",
          title: "Transcoding & Packaging",
          tech: "HLS / WebRTC / FFmpeg",
          description: "Segmented media packaging with AES-128 encryption, adaptive resolution ladders, and low-latency chunk delivery."
        },
        {
          layer: "04. CONTROL PLANE",
          title: "Application API & Auth",
          tech: "Node.js / Prisma / JWT",
          description: "Session fingerprint validation, subscriber quota accounting, and concurrent stream limiter."
        },
        {
          layer: "05. CACHE & PERSISTENCE",
          title: "Data & Telemetry Engine",
          tech: "Redis Cluster / PostgreSQL",
          description: "Sub-millisecond token blacklisting, audit trail logging, and persistent asset metadata store."
        }
      ]
    },
    engineeringHighlights: [
      "Multi-CDN dynamic failover preventing streaming downtime during provider incidents",
      "Per-stream device fingerprinting and concurrent playback quota enforcement",
      "Dynamic AES-128 key rotation preventing unauthorized video URL redistribution",
      "Real-time edge telemetry tracking buffer health, dropped frames, and egress bandwidth",
      "High-concurrency session management backed by distributed Redis clusters"
    ],
    keyFeatures: [
      {
        title: "4K Adaptive Bitrate Delivery",
        description: "Automated ladder encoding delivering seamless 4K to 360p transitions across fluctuating bandwidth."
      },
      {
        title: "Multi-CDN Egress Architecture",
        description: "Zero-lock-in distribution with automated fallback across secondary and tertiary global CDNs."
      },
      {
        title: "Subscriber Quota & Device Control",
        description: "Strict concurrency rules, device fingerprinting, and granular subscriber tier bandwidth quotas."
      },
      {
        title: "Telemetry & Audit Engine",
        description: "Full audit logs of playback sessions, geographic distribution, and security events."
      }
    ],
    techStack: [
      {
        category: "Streaming & Media",
        items: ["HLS", "WebRTC", "FFmpeg Pipelines", "AES-128 Stream Encryption"]
      },
      {
        category: "Backend & Orchestration",
        items: ["Node.js", "TypeScript", "Prisma ORM", "REST / WebSocket APIs"]
      },
      {
        category: "Data & Caching",
        items: ["PostgreSQL", "Redis Cluster", "Distributed Key-Value Store"]
      },
      {
        category: "Infrastructure & Edge",
        items: ["Multi-CDN Routing", "GeoDNS", "Edge Middleware", "Cloud Storage"]
      }
    ],
    metrics: [
      { label: "Delivery Protocol", value: "HLS / WebRTC", verified: true },
      { label: "Security Layer", value: "AES-128 + Fingerprint", verified: true },
      { label: "Data Architecture", value: "PostgreSQL + Redis", verified: true },
      { label: "Production Status", value: "Active Infrastructure", verified: true }
    ],
    interfaceDetails: {
      title: "Stream Control & Telemetry Deck",
      description: "Low-latency playback monitor with real-time stream status and CDN health indicators.",
      previewType: "video-stream"
    }
  },
  {
    id: "mrj-music",
    slug: "mrj-music",
    title: "MRJ MUSIC",
    tagline: "Intelligent Audio Platform",
    category: "AI & Mobile System Engineering",
    problem:
      "Standard mobile music players operate either as rigid offline file browsers or bandwidth-hungry streaming services with repetitive recommendation algorithms that fail when internet connectivity drops.",
    solution:
      "Engineered an intelligent hybrid music platform combining local device indexing, neural-style acoustic mood clustering, real-time BPM analysis, NLP-based natural language search, and resilient offline-first caching via Android Room and IndexedDB.",
    architectureDiagram: {
      steps: [
        {
          layer: "01. USER INTERACTION",
          title: "Audio Interface & Intent",
          tech: "Kotlin Jetpack / PWA",
          description: "Touch gesture navigation, dynamic waveform rendering, and background MediaSession hooks."
        },
        {
          layer: "02. INTELLIGENCE TIER",
          title: "Recommendation & NLP Engine",
          tech: "Acoustic ML / Vector Search",
          description: "Analyzes tempo, energy, and listening patterns to build context-aware dynamic playlists."
        },
        {
          layer: "03. AUDIO PIPELINE",
          title: "ExoPlayer Audio Engine",
          tech: "ExoPlayer / Coroutines",
          description: "Gapless playback, hardware audio decoding, dynamic equalizer, and audio focus management."
        },
        {
          layer: "04. LOCAL DATA LAYER",
          title: "Offline Storage & MediaStore",
          tech: "Room DB / IndexedDB / MediaStore",
          description: "Deterministic metadata indexing, local file caching, and offline-first playlist sync."
        }
      ]
    },
    engineeringHighlights: [
      "BPM and acoustic feature extraction running locally for zero-latency tempo matching",
      "Semantic NLP search allowing queries like 'upbeat instrumental late night focus'",
      "Automated smart-caching predicting next tracks and downloading them before connection drops",
      "Native Android MediaSession integration with lock-screen, Android Auto, and Bluetooth controls",
      "Cross-platform architecture supporting both high-performance native Kotlin and lightweight PWA"
    ],
    keyFeatures: [
      {
        title: "Acoustic AI Recommendation",
        description: "Dynamic recommendation loops driven by real-time listening history, mood radar, and BPM analysis."
      },
      {
        title: "Intelligent Offline Persistence",
        description: "Full offline playback architecture powered by Room database and local MediaStore indexing."
      },
      {
        title: "NLP Natural Language Discovery",
        description: "Semantic query parsing understanding mood, genre blends, and acoustic descriptors."
      },
      {
        title: "High-Performance Playback Core",
        description: "ExoPlayer integration with audio hardware offload, gapless transitions, and custom DSP effects."
      }
    ],
    techStack: [
      {
        category: "Mobile & Core",
        items: ["Kotlin", "Android SDK", "ExoPlayer", "Kotlin Coroutines"]
      },
      {
        category: "Local Persistence",
        items: ["Room DB", "Android MediaStore", "IndexedDB", "Capacitor"]
      },
      {
        category: "AI & Signal Processing",
        items: ["Audio Feature Analysis", "BPM Detection", "NLP Intent Parsing", "Smart Playlists"]
      },
      {
        category: "Web & PWA",
        items: ["React", "TypeScript", "Tailwind CSS", "Web Audio API"]
      }
    ],
    metrics: [
      { label: "Mobile Engine", value: "Native Kotlin / ExoPlayer", verified: true },
      { label: "Persistence", value: "Room DB + IndexedDB", verified: true },
      { label: "Discovery Engine", value: "Acoustic NLP + BPM", verified: true },
      { label: "Architecture", value: "Offline-First", verified: true }
    ],
    interfaceDetails: {
      title: "Interactive Player & Mood Radar",
      description: "Live interactive smartphone interface with real-time mood selector, audio controls, and queue matrix.",
      previewType: "phone-audio"
    }
  },
  {
    id: "qflow",
    slug: "qflow",
    title: "QFLOW",
    tagline: "Multi-Channel Ordering Infrastructure",
    category: "Distributed Commerce & Automation",
    problem:
      "Hospitality venues suffer 18-25% order friction from physical queue bottlenecks, manual phone order errors, and detached third-party delivery apps charging heavy commission fees.",
    solution:
      "Engineered an automated multi-channel transactional system consolidating WhatsApp messaging bots, Telegram ordering bots, and instant QR web ordering into a single high-throughput merchant dashboard and kitchen display system.",
    architectureDiagram: {
      steps: [
        {
          layer: "01. INGESTION CHANNELS",
          title: "Multi-Platform Endpoints",
          tech: "WhatsApp API / Telegram / Web QR",
          description: "Customers order through automated conversational chatbots or instant QR web menus."
        },
        {
          layer: "02. PARSING & VALIDATION",
          title: "QFlow Conversational Engine",
          tech: "Node.js / State Machines / Webhooks",
          description: "Deterministic cart construction, modifier validation, and pricing calculation."
        },
        {
          layer: "03. REAL-TIME DISPATCH",
          title: "Event Hub & WebSocket Bus",
          tech: "Redis Pub/Sub / WebSockets",
          description: "Sub-50ms event dispatch broadcast to merchant terminals and kitchen display systems."
        },
        {
          layer: "04. MERCHANT COMMAND",
          title: "Live Operations Dashboard",
          tech: "React / Tailwind / State Manager",
          description: "One-tap order approvals, live kitchen tickets, inventory adjustments, and customer notifications."
        }
      ]
    },
    engineeringHighlights: [
      "Unified order state machine handling concurrent webhook events across messaging protocols",
      "Sub-50ms WebSocket dispatch ensuring instantaneous kitchen ticket printing and screen updates",
      "Automated WhatsApp status notifications keeping customers informed from 'Prep' to 'Ready'",
      "Multi-tenant merchant architecture with shop-specific bot configuration and menu partitioning",
      "Zero-downtime offline fallback allowing local tablet order queuing during intermittent outages"
    ],
    keyFeatures: [
      {
        title: "Omni-Channel Ingestion",
        description: "Simultaneous automated ordering via WhatsApp bots, Telegram bots, and contactless web QR codes."
      },
      {
        title: "Real-Time Kitchen Display System",
        description: "WebSocket-driven live order board with acoustic alerts, timers, and ticket state transitions."
      },
      {
        title: "Automated Conversational Bots",
        description: "Shop-specific bot flows handling menu navigation, custom item add-ons, and payment collection."
      },
      {
        title: "Merchant Operations Hub",
        description: "Central command center for dynamic menu pricing, live stock toggling, and customer analytics."
      }
    ],
    techStack: [
      {
        category: "Backend & Integrations",
        items: ["Node.js", "TypeScript", "WhatsApp Cloud API", "Telegram Bot API", "Express / Fastify"]
      },
      {
        category: "Real-Time & Bus",
        items: ["Redis Pub/Sub", "WebSockets", "Server-Sent Events", "Event Emitter"]
      },
      {
        category: "Database & Storage",
        items: ["PostgreSQL", "Prisma ORM", "Redis Cache", "Transaction Locks"]
      },
      {
        category: "Merchant Interface",
        items: ["React", "Next.js", "Tailwind CSS", "Audio Alerts API"]
      }
    ],
    metrics: [
      { label: "Ingestion Channels", value: "WhatsApp + Telegram + Web", verified: true },
      { label: "Dispatch Architecture", value: "Redis Pub/Sub + WS", verified: true },
      { label: "State Machine", value: "Deterministic Order Flow", verified: true },
      { label: "Target Sector", value: "Hospitality & QSR", verified: true }
    ],
    interfaceDetails: {
      title: "Live Multi-Channel Order Matrix",
      description: "Interactive simulation triggering automated orders from messaging channels directly into the KDS.",
      previewType: "order-matrix"
    }
  }
];

export const SYSTEMS_LAB_EXPERIMENTS = [
  {
    id: "ai-intent-engine",
    title: "AI Intent & Query Classifier",
    category: "AI / ML & NLP",
    badge: "INTERACTIVE DEMO",
    description: "Neural intent classification engine parsing natural language commercial queries into structured JSON payloads with confidence scoring.",
    tech: ["Python", "FastAPI", "NLP Pipelines", "scikit-learn", "Intent Models"],
    demoType: "intent-classifier"
  },
  {
    id: "bot-orchestrator",
    title: "Distributed Task & Bot Orchestrator",
    category: "Automation & Workflows",
    badge: "INTERACTIVE DEMO",
    description: "High-throughput asynchronous job queue processor handling webhook ingestion, rate-limited external API dispatches, and retry state machines.",
    tech: ["Node.js", "Redis Queue", "BullMQ", "Event Workers", "State Machines"],
    demoType: "bot-scheduler"
  },
  {
    id: "realtime-event-gateway",
    title: "Real-Time WebSocket Gateway",
    category: "Developer Systems",
    badge: "INTERACTIVE DEMO",
    description: "Low-overhead bidirectional event broker managing heartbeat pings, topic subscriptions, and geo-distributed client fanout.",
    tech: ["WebSockets", "Node.js", "Redis Pub/Sub", "Binary Payloads", "Connection Pool"],
    demoType: "realtime-gateway"
  },
  {
    id: "audio-dsp-pipeline",
    title: "Edge Audio Signal Processor",
    category: "Media Systems",
    badge: "INTERACTIVE DEMO",
    description: "In-browser Web Audio API signal decomposition calculating real-time FFT frequency bands, BPM estimates, and visual spectrograms.",
    tech: ["Web Audio API", "FFT Analysis", "BPM Detection", "Canvas DSP", "TypeScript"],
    demoType: "audio-dsp"
  }
];
