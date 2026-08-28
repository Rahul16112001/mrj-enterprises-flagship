"use client";

import React, { useState } from "react";
import { Cpu, Smartphone, Server, Bot, Layout, ArrowUpRight, Zap, Database, CheckCircle2, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface Domain {
  id: string;
  title: string;
  categoryTag: string;
  icon: React.ElementType;
  color: "cyan" | "purple" | "blue" | "emerald" | "amber";
  accentColorClass: string;
  summary: string;
  capabilities: string[];
  sampleArchitecture: string;
  productionDeliverables: string[];
}

const DOMAINS: Domain[] = [
  {
    id: "ai-ml",
    title: "AI & INTELLIGENCE",
    categoryTag: "MACHINE INTELLIGENCE",
    icon: Cpu,
    color: "cyan",
    accentColorClass: "text-brand-cyan border-brand-cyan/40 shadow-[0_0_20px_rgba(0,240,255,0.2)]",
    summary:
      "Purposeful machine intelligence embedded directly into product workflows — from acoustic signal classification to high-throughput NLP intent parsers.",
    capabilities: [
      "Vector Similarity & Recommendation Engines",
      "NLP Intent Parsing & Query Tokenization",
      "Acoustic Audio Signal Analysis & BPM Extraction",
      "Predictive Caching & User Pre-fetch Loops",
      "Domain-Specific ML Model Serving"
    ],
    sampleArchitecture: "Query → NLP Tokenizer → Feature Vectorizer → Cosine Matrix → Scored Intent",
    productionDeliverables: ["Inference API", "Recommendation Kernels", "Fine-Tuned Classifiers"]
  },
  {
    id: "applications",
    title: "APPLICATIONS & SAAS",
    categoryTag: "CLIENT PLATFORMS",
    icon: Smartphone,
    color: "purple",
    accentColorClass: "text-brand-purple border-brand-purple/40 shadow-[0_0_20px_rgba(139,92,246,0.2)]",
    summary:
      "Full-stack SaaS platforms, native Android applications, and progressive web apps engineered for extreme performance, offline capability, and resilience.",
    capabilities: [
      "Native Android Development (Kotlin, Coroutines, ExoPlayer)",
      "Multi-Tenant SaaS Dashboards (Next.js, React, Tailwind)",
      "Offline-First Progressive Web Applications (PWA)",
      "Real-Time Merchant & Kitchen Display Systems",
      "Cross-Platform Capacitor Hybrid Wrappers"
    ],
    sampleArchitecture: "Native UI Thread → Background Coroutine → Room DB Cache → Sync Queue → Cloud API",
    productionDeliverables: ["Android APK / Bundle", "Responsive Web App", "Operations Console"]
  },
  {
    id: "infrastructure",
    title: "INFRASTRUCTURE & STREAMING",
    categoryTag: "DISTRIBUTED BACKEND",
    icon: Server,
    color: "blue",
    accentColorClass: "text-brand-blue border-brand-blue/40 shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    summary:
      "High-bandwidth media streaming backends, multi-CDN distribution matrices, low-latency WebSockets, and ACID-compliant relational data stores.",
    capabilities: [
      "4K Adaptive Bitrate Video Delivery (HLS, WebRTC)",
      "Multi-CDN Dynamic Egress & Failover Routing",
      "In-Memory Caching & Session Limiting (Redis Cluster)",
      "Relational Data Modeling & Migrations (PostgreSQL, Prisma)",
      "Automated Continuous Integration & Edge Deployments"
    ],
    sampleArchitecture: "Client Ingest → Edge GeoDNS → Multi-CDN Ladder → Node.js API → Redis / PostgreSQL",
    productionDeliverables: ["Streaming Gateway", "PostgreSQL Data Schema", "Multi-CDN Topology"]
  },
  {
    id: "automation",
    title: "AUTOMATION & WORKFLOWS",
    categoryTag: "EVENT PIPELINES",
    icon: Bot,
    color: "emerald",
    accentColorClass: "text-brand-emerald border-brand-emerald/40 shadow-[0_0_20px_rgba(16,185,129,0.2)]",
    summary:
      "Conversational messaging bots (WhatsApp/Telegram), webhook ingestion brokers, and event-driven state machines that eliminate operational friction.",
    capabilities: [
      "Automated WhatsApp & Telegram Commerce Bots",
      "High-Throughput Asynchronous Job Queues (BullMQ)",
      "Webhook Ingestion with HMAC Verification & Retries",
      "State-Machine Workflow Execution & Audits",
      "Third-Party SaaS & Payment Gateway Integrations"
    ],
    sampleArchitecture: "Webhook Event → HMAC Verify → Job Queue → State Machine → Merchant Push",
    productionDeliverables: ["WhatsApp Cloud API Bot", "Job Worker Daemon", "Audit Trail Engine"]
  },
  {
    id: "experience",
    title: "EXPERIENCE & INTERACTION",
    categoryTag: "PRODUCT DESIGN",
    icon: Layout,
    color: "amber",
    accentColorClass: "text-brand-amber border-brand-amber/40 shadow-[0_0_20px_rgba(245,158,11,0.2)]",
    summary:
      "High-density data visualization consoles, custom audio/video players, and accessible interaction design built to feel immediate and precise.",
    capabilities: [
      "Interactive Telemetry & Real-Time Waveform Displays",
      "Custom Audio/Video Players with DSP Equalizers",
      "High-Density Real-Time Operations Terminals",
      "Accessible Design Systems with Dark-Mode First Principles",
      "Zero-Jank 60-120fps Gesture Interfaces"
    ],
    sampleArchitecture: "User Gesture → Optimistic State → Canvas Waveform → Hardware DSP Callback",
    productionDeliverables: ["Custom Design System", "Interactive Audio Deck", "Data Telemetry Console"]
  }
];

export const WhatWeBuild: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<Domain>(DOMAINS[0]);

  return (
    <section id="what-we-build" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="WHAT WE BUILD"
          badgeVariant="cyan"
          title="INTERACTIVE SYSTEM ECOSYSTEM"
          subtitle="We do not build generic isolated components. We engineer complete, interconnected digital systems across five core engineering domains."
        />

        {/* Interactive Ecosystem Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Column: Interactive Domain Selector Matrix */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center justify-between px-2 pb-2 font-mono text-xs text-slate-400 border-b border-white/[0.08]">
              <span>SELECT SYSTEM DOMAIN</span>
              <span>05 MODULES ACTIVE</span>
            </div>

            {DOMAINS.map((domain, index) => {
              const isSelected = selectedDomain.id === domain.id;
              const Icon = domain.icon;

              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={cn(
                    "group relative w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between border",
                    isSelected
                      ? `bg-surface-100/90 border-white/20 shadow-glass ${domain.accentColorClass}`
                      : "bg-surface-200/40 border-white/[0.06] hover:bg-surface-100/50 hover:border-white/15 text-slate-300"
                  )}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center border transition-all",
                        isSelected
                          ? "bg-white/10 border-white/30"
                          : "bg-surface-300 border-white/10 group-hover:border-white/20"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-slate-400">0{index + 1}</span>
                        <h3 className="font-mono text-sm font-bold tracking-wider text-white">
                          {domain.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        {domain.categoryTag}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                    )}
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        isSelected ? "text-white translate-x-1" : "text-slate-400 group-hover:text-slate-400"
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Architectural Deep Dive Inspector for Selected Domain */}
          <div className="lg:col-span-7">
            <GlassPanel variant="solid" className="p-6 sm:p-8 border-white/10 bg-surface-100/90 relative overflow-hidden">
              {/* Subtle Top Glow */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-brand-cyan/5 blur-3xl pointer-events-none" />

              {/* Header Details */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-surface-200 border border-white/20 flex items-center justify-center text-brand-cyan">
                    <selectedDomain.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-brand-cyan uppercase">
                      SYSTEM CAPABILITY SPECIFICATION
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-mono">
                      {selectedDomain.title}
                    </h3>
                  </div>
                </div>

                <Badge variant={selectedDomain.color} dot>
                  {selectedDomain.categoryTag}
                </Badge>
              </div>

              {/* Summary */}
              <div className="py-6 border-b border-white/[0.08]">
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {selectedDomain.summary}
                </p>
              </div>

              {/* Core Engineering Capabilities List */}
              <div className="py-6 border-b border-white/[0.08]">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-4">
                  CORE ENGINEERING CAPABILITIES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedDomain.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-300 font-mono">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Architecture Pipeline Flow */}
              <div className="py-6 border-b border-white/[0.08]">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-2">
                  SAMPLE ARCHITECTURE PIPELINE
                </span>
                <div className="p-3.5 rounded-lg bg-surface-300 border border-white/10 font-mono text-xs text-brand-cyan overflow-x-auto">
                  <code>{selectedDomain.sampleArchitecture}</code>
                </div>
              </div>

              {/* Production Deliverables */}
              <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] text-slate-400 block mb-1.5">
                    VERIFIED PRODUCTION DELIVERABLES:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedDomain.productionDeliverables.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 font-mono text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-cyan hover:text-white transition-colors"
                >
                  <span>ENGINEER WITH THIS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};
