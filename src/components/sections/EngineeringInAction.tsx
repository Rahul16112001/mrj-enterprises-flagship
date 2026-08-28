"use client";

import React, { useState } from "react";
import { Globe, Smartphone, Layers, BrainCircuit, Bot, Play, CheckCircle2, ArrowRight, Activity, Terminal, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

interface PipelineScenario {
  id: string;
  name: string;
  badge: string;
  icon: React.ElementType;
  description: string;
  nodes: {
    title: string;
    tech: string;
    event: string;
  }[];
  samplePayload: string;
}

const SCENARIOS: PipelineScenario[] = [
  {
    id: "web-app",
    name: "WEB APP",
    badge: "Full-Stack Architecture",
    icon: Globe,
    description: "How a user action travels from a high-performance Next.js interface through secure API routes down to ACID-compliant PostgreSQL.",
    nodes: [
      { title: "USER ACTION", tech: "React / Next.js", event: "Click 'Submit Order'" },
      { title: "EDGE GATEWAY", tech: "GeoDNS / TLS 1.3", event: "Token Decryption (2ms)" },
      { title: "API ENDPOINT", tech: "Node.js / Express", event: "Schema Validation" },
      { title: "BUSINESS LOGIC", tech: "State Machine", event: "Inventory Check" },
      { title: "DATABASE", tech: "PostgreSQL / Prisma", event: "ACID Write Transaction" },
      { title: "CLIENT SYNC", tech: "WebSockets", event: "200 OK + UI Update" },
    ],
    samplePayload: `{
  "action": "ORDER_SUBMIT",
  "auth": "Bearer jwt_valid_session",
  "status": 200,
  "transaction_id": "tx_998124",
  "latency_ms": 28
}`
  },
  {
    id: "mobile-app",
    name: "MOBILE APP",
    badge: "Android & Offline Sync",
    icon: Smartphone,
    description: "How a native Android Kotlin application processes background audio, queues offline actions, and syncs with cloud backends.",
    nodes: [
      { title: "MOBILE UI", tech: "Kotlin Jetpack", event: "Touch Playback Trigger" },
      { title: "OFFLINE CACHE", tech: "Room Database", event: "Instant Local Read (1ms)" },
      { title: "AUDIO ENGINE", tech: "ExoPlayer Core", event: "Hardware DSP Decode" },
      { title: "CLOUD API", tech: "REST / Coroutines", event: "Playback Telemetry" },
      { title: "SYNC SERVICE", tech: "Background Worker", event: "Queue Reconciliation" },
    ],
    samplePayload: `{
  "device": "Android Native",
  "storage": "Room_SQLite_v3",
  "cached_tracks": 128,
  "offline_ready": true,
  "dsp_playback": "GAPLESS_60FPS"
}`
  },
  {
    id: "saas",
    name: "SAAS PLATFORM",
    badge: "Multi-Tenant Cloud",
    icon: Layers,
    description: "How multi-tenant SaaS architecture isolates customer accounts, verifies subscription entitlements, and balances tenant quotas.",
    nodes: [
      { title: "TENANT AUTH", tech: "OAuth / JWT", event: "Org ID Extraction" },
      { title: "QUOTA ENGINE", tech: "Redis Cluster", event: "Usage Rate Check" },
      { title: "DATA LAYER", tech: "Partitioned Postgres", event: "Tenant Schema Lock" },
      { title: "BILLING SYNC", tech: "Stripe Webhooks", event: "Plan Verification" },
      { title: "DASHBOARD", tech: "Tailwind UI", event: "Real-time Metrics" },
    ],
    samplePayload: `{
  "tenant_id": "org_enterprise_09",
  "plan": "Scale_Tier_Active",
  "quota_limit": "100k req/min",
  "db_isolation": "ROW_LEVEL_SECURITY",
  "status": "APPROVED"
}`
  },
  {
    id: "ai",
    name: "AI & NLP",
    badge: "Intelligent Pipeline",
    icon: BrainCircuit,
    description: "How natural language queries are tokenized, transformed into high-dimensional vectors, and evaluated for domain intent in sub-50ms.",
    nodes: [
      { title: "USER QUERY", tech: "Natural Text", event: "Input 'Need 4K streaming'" },
      { title: "TOKENIZER", tech: "NLP Parser", event: "Entity Extraction" },
      { title: "INFERENCE", tech: "Python / scikit-learn", event: "Vector Dot Product" },
      { title: "INTENT ENGINE", tech: "FastAPI Core", event: "Confidence 98.6%" },
      { title: "RESPONSE", tech: "JSON Schema", event: "Structured Action" },
    ],
    samplePayload: `{
  "intent": "ENTERPRISE_STREAMING_REQUEST",
  "confidence": 0.986,
  "extracted_entities": {
    "resolution": "4K",
    "delivery": "multi-cdn"
  },
  "inference_time_ms": 18
}`
  },
  {
    id: "automation",
    name: "AUTOMATION BOTS",
    badge: "Webhook & Messaging",
    icon: Bot,
    description: "How customer messages from WhatsApp and Telegram are validated via cryptographic HMAC, dispatched via queues, and updated in real time.",
    nodes: [
      { title: "MESSAGING INGEST", tech: "WhatsApp Cloud API", event: "Incoming Webhook" },
      { title: "HMAC VERIFY", tech: "Crypto Middleware", event: "Signature Match" },
      { title: "JOB QUEUE", tech: "Redis BullMQ", event: "Asynchronous Worker" },
      { title: "MERCHANT DISPATCH", tech: "WebSockets Bus", event: "Sub-50ms KDS Push" },
      { title: "AUTO NOTIFY", tech: "WhatsApp Outbound", event: "Send 'Order Confirmed'" },
    ],
    samplePayload: `{
  "channel": "WhatsApp_Bot",
  "order_id": "QF-8092",
  "webhook_verified": true,
  "queue_latency": "12ms",
  "merchant_notified": true
}`
  },
];

export const EngineeringInAction: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<PipelineScenario>(SCENARIOS[0]);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const handleScenarioChange = (scenario: PipelineScenario) => {
    setSelectedScenario(scenario);
    setActiveStepIndex(0);
  };

  return (
    <section id="engineering-in-action" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-300/40 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="ENGINEERING IN ACTION"
          badgeVariant="blue"
          title="SEE WHAT HAPPENS BEHIND THE PRODUCTS."
          subtitle="Software isn't just visual design — it's an orchestration of secure APIs, low-latency queues, databases, and automated workflows."
        />

        {/* Tab Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {SCENARIOS.map((scenario) => {
            const Icon = scenario.icon;
            const isSelected = selectedScenario.id === scenario.id;

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => handleScenarioChange(scenario)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isSelected
                    ? "bg-brand-blue text-white border-brand-blue shadow-button"
                    : "bg-surface-100 border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{scenario.name}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Visual Pipeline Box */}
        <div className="rounded-3xl p-6 sm:p-10 bg-surface-100 border border-black/10 dark:border-white/10 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/10 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="blue" size="sm">
                  {selectedScenario.badge}
                </Badge>
                <span className="text-xs font-mono text-slate-500">
                  REAL-TIME PIPELINE SIMULATION
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                {selectedScenario.name} Flow Orchestration
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
              {selectedScenario.description}
            </p>
          </div>

          {/* Animated Pipeline Nodes */}
          <div className="space-y-4 mb-8">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              EXECUTION NODES (CLICK A NODE TO INSPECT):
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
              {selectedScenario.nodes.map((node, idx) => {
                const isActive = activeStepIndex === idx;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between h-28 relative overflow-hidden ${
                      isActive
                        ? "bg-brand-blue/10 border-brand-blue text-brand-blue dark:text-white shadow-md scale-102"
                        : "bg-surface-200 border-black/5 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-brand-blue/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-surface-300">
                        0{idx + 1}
                      </span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />}
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-foreground block truncate">
                        {node.title}
                      </h4>
                      <span className="text-[10px] text-slate-500 block truncate">
                        {node.tech}
                      </span>
                    </div>

                    <div className="text-[9px] font-mono text-brand-blue truncate font-semibold">
                      {node.event}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Data Payload Terminal */}
          <div className="p-5 rounded-2xl bg-surface-300/80 border border-black/5 dark:border-white/10 font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 w-full">
              <div className="flex items-center justify-between text-slate-500 pb-2 border-b border-black/5 dark:border-white/5">
                <span className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-brand-blue" />
                  DATA PACKET INSPECTOR
                </span>
                <span className="text-brand-emerald font-semibold">200 OK • VERIFIED</span>
              </div>
              <pre className="text-brand-blue overflow-x-auto pt-2 text-[11px] leading-relaxed">
                {selectedScenario.samplePayload}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
