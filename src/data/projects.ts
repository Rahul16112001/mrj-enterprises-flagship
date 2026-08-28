export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  subtitle: string;
  liveUrl?: string;
  githubUrl?: string;
  problem: string;
  whatWeBuilt: string;
  businessImpact: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  previewType: 'video-stream' | 'phone-audio' | 'order-matrix';
  architectureSummary: string;
}

export const SELECTED_PRODUCTS: CaseStudy[] = [
  {
    id: "ozzie-vault",
    slug: "ozzie-vault",
    title: "OZZIE VAULT",
    badge: "Enterprise Video Platform",
    tagline: "4K Video Delivery & Streaming Infrastructure",
    subtitle: "A high-performance video-on-demand and streaming platform engineered for seamless 4K playback, multi-CDN redundancy, and airtight subscriber security.",
    liveUrl: "https://www.ozzievault.com",
    problem: "Distributing high-resolution 4K video at scale frequently causes slow buffering, single-CDN downtime, unauthorized stream URL copying, and runaway bandwidth costs.",
    whatWeBuilt: "We engineered a complete enterprise video streaming platform featuring automated multi-CDN failover, dynamic HLS adaptive bitrate transcoding, cryptographic stream token protection, subscriber quota management, and a sleek modern web dashboard.",
    businessImpact: [
      "Zero-downtime streaming with automatic multi-provider CDN failover",
      "99.98% playback reliability across geo-distributed viewers",
      "Protected revenue via per-stream device fingerprinting and AES-128 encryption",
      "Granular subscription tier and bandwidth quota controls"
    ],
    keyFeatures: [
      {
        title: "4K Adaptive Video Player",
        description: "Smooth instant playback adapting dynamically from 4K to 360p based on viewer connection."
      },
      {
        title: "Multi-CDN Egress Architecture",
        description: "Eliminates vendor lock-in by balancing traffic across global CDN providers with sub-second failover."
      },
      {
        title: "Subscriber & Device Management",
        description: "Monitors active concurrent sessions, enforces account quotas, and prevents account sharing."
      },
      {
        title: "Real-Time Telemetry Dashboard",
        description: "Live view of bandwidth usage, viewer engagement, video buffer health, and security logs."
      }
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "HLS / WebRTC", "Redis", "PostgreSQL", "Prisma", "Multi-CDN"],
    previewType: "video-stream",
    architectureSummary: "Client Ingest → Edge GeoDNS → Multi-CDN Ladder → Node.js API → Redis Session Limiter → PostgreSQL Metadata Store"
  },
  {
    id: "mrj-music",
    slug: "mrj-music",
    title: "MRJ MUSIC",
    badge: "AI-Powered Mobile App",
    tagline: "Intelligent Audio Experience & Player",
    subtitle: "A smart Android and web audio player built with on-device acoustic BPM analysis, AI mood recommendations, and offline-first Room database sync.",
    liveUrl: "https://mrj-music.vercel.app/",
    problem: "Most music apps consume excessive cellular data, fail when internet drops, and offer repetitive recommendation algorithms that ignore local device audio libraries.",
    whatWeBuilt: "We designed and developed an intelligent hybrid audio platform combining native Kotlin ExoPlayer performance, on-device audio signal processing, semantic NLP search, and automatic offline caching.",
    businessImpact: [
      "Instant, buffer-free playback even in low-connectivity or airplane mode",
      "Dynamic acoustic recommendation loops based on tempo and listening mood",
      "Polished native mobile user experience with lock-screen and Bluetooth controls",
      "Cross-platform architecture supporting both Android APK and Progressive Web App"
    ],
    keyFeatures: [
      {
        title: "Acoustic AI & Mood Radar",
        description: "Clusters tracks by energy, BPM, and acoustic vibe for personalized dynamic playlists."
      },
      {
        title: "Intelligent Offline Persistence",
        description: "Predictive caching stores favorite tracks in Android Room DB and IndexedDB for seamless offline listening."
      },
      {
        title: "Natural Language Search",
        description: "Search using natural queries like 'upbeat instrumental focus' or 'late night lo-fi chill'."
      },
      {
        title: "Hardware Audio Decoders",
        description: "Low-level ExoPlayer DSP integration with custom equalizer, gapless transitions, and audio focus management."
      }
    ],
    techStack: ["Kotlin", "Android SDK", "ExoPlayer", "Room DB", "Coroutines", "TypeScript", "IndexedDB", "Web Audio"],
    previewType: "phone-audio",
    architectureSummary: "Native UI Thread → NLP Intent Parser → Acoustic Vector Matrix → ExoPlayer Engine → Room DB / MediaStore"
  },
  {
    id: "qflow",
    slug: "qflow",
    title: "QFLOW",
    badge: "Commerce & Ordering SaaS",
    tagline: "Multi-Channel Ordering & Venue Automation Platform",
    subtitle: "An automated transactional SaaS platform connecting WhatsApp bots, Telegram bots, and contactless QR web menus to real-time restaurant kitchen displays.",
    problem: "Restaurants and quick-service businesses lose 15-25% of potential revenue due to long checkout queues, manual phone order mistakes, and third-party delivery apps charging heavy commissions.",
    whatWeBuilt: "We created QFlow — a unified multi-channel commerce platform where customers order directly via automated WhatsApp bots, Telegram, or tabletop QR codes, instantly syncing to a live merchant kitchen display.",
    businessImpact: [
      "Eliminates counter line bottlenecks with self-service mobile ordering",
      "Sub-50ms instant kitchen ticket dispatch via WebSocket bus",
      "Automated customer status updates sent directly to their WhatsApp chat",
      "Zero commission fees with direct merchant payment collection"
    ],
    keyFeatures: [
      {
        title: "Omni-Channel Ordering Bots",
        description: "Customers browse menus, customize items, and place orders directly in WhatsApp or Telegram."
      },
      {
        title: "Live Kitchen Display System (KDS)",
        description: "Real-time tablet dashboard for kitchen staff with acoustic alerts, timers, and ticket state transitions."
      },
      {
        title: "Contactless Web QR Menus",
        description: "Fast mobile web ordering with zero app download required for dine-in and takeaway customers."
      },
      {
        title: "Merchant Operations Command",
        description: "Manage live item availability, update prices, track sales analytics, and configure shop bots in seconds."
      }
    ],
    techStack: ["React", "Next.js", "Node.js", "WhatsApp Cloud API", "Telegram Bot API", "Redis Pub/Sub", "WebSockets", "PostgreSQL"],
    previewType: "order-matrix",
    architectureSummary: "WhatsApp/Telegram Webhook → QFlow State Engine → Redis Pub/Sub → Sub-50ms WebSocket Broadcast → Merchant KDS"
  }
];
