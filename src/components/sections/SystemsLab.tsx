"use client";

import React, { useState } from "react";
import { FlaskConical, Terminal, Play, Cpu, Bot, Radio, Activity, Sparkles, Check, ArrowRight, CornerDownLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { SYSTEMS_LAB_EXPERIMENTS } from "@/data/projects";

export const SystemsLab: React.FC = () => {
  // Demo 1: AI Intent Classifier State
  const [queryInput, setQueryInput] = useState("I need to deploy a high concurrency video streaming infrastructure");
  const [classifiedResult, setClassifiedResult] = useState<{
    intent: string;
    confidence: number;
    entities: Record<string, string>;
    routingTag: string;
  }>({
    intent: "INFRASTRUCTURE_DEPLOYMENT_REQUEST",
    confidence: 0.984,
    entities: { domain: "video-streaming", scale: "high-concurrency" },
    routingTag: "EDGE_ENGINEERING_CORE"
  });

  const handleClassify = (text: string) => {
    setQueryInput(text);
    const lower = text.toLowerCase();
    if (lower.includes("video") || lower.includes("stream") || lower.includes("cdn")) {
      setClassifiedResult({
        intent: "STREAMING_INFRA_QUERY",
        confidence: 0.988,
        entities: { category: "media-distribution", protocol: "HLS/WebRTC" },
        routingTag: "OZZIE_VAULT_CORE"
      });
    } else if (lower.includes("order") || lower.includes("food") || lower.includes("whatsapp") || lower.includes("burger")) {
      setClassifiedResult({
        intent: "COMMERCE_ORDER_TRANSACTION",
        confidence: 0.976,
        entities: { channel: "WhatsApp/Telegram", context: "venue-order" },
        routingTag: "QFLOW_TRANSACTION_ENGINE"
      });
    } else if (lower.includes("music") || lower.includes("audio") || lower.includes("song") || lower.includes("bpm")) {
      setClassifiedResult({
        intent: "AUDIO_PLAYLIST_DISCOVERY",
        confidence: 0.965,
        entities: { context: "acoustic-nlp", mode: "offline-first" },
        routingTag: "MRJ_MUSIC_AI_RADAR"
      });
    } else {
      setClassifiedResult({
        intent: "GENERAL_SYSTEMS_INQUIRY",
        confidence: 0.942,
        entities: { type: "custom-software", architecture: "full-stack" },
        routingTag: "SYSTEMS_DESIGN_GATEWAY"
      });
    }
  };

  // Demo 2: Job Scheduler State
  const [jobQueue, setJobQueue] = useState([
    { id: "JOB-9102", name: "CDN Cache Invalidation", state: "COMPLETED", progress: 100, latency: "14ms" },
    { id: "JOB-9103", name: "WhatsApp Webhook HMAC", state: "PROCESSING", progress: 68, latency: "22ms" },
    { id: "JOB-9104", name: "BPM Acoustic Indexing", state: "QUEUED", progress: 0, latency: "Pending" },
  ]);

  const handleTriggerNewJob = () => {
    const newId = `JOB-${Math.floor(9105 + Math.random() * 800)}`;
    setJobQueue((prev) => [
      { id: newId, name: "Webhook Dispatch Hub", state: "PROCESSING", progress: 45, latency: "18ms" },
      ...prev.slice(0, 2),
    ]);
  };

  return (
    <section id="lab" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-brand-cyan/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="MRJ SYSTEMS LAB"
          badgeVariant="purple"
          title="EXPERIMENTAL ENGINEERING & INTERNAL PROTOTYPES"
          subtitle="A dedicated research laboratory exploring domain-specific AI models, asynchronous job orchestrators, edge audio processing, and real-time distributed gateways."
        />

        {/* 2x2 Experimental Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {/* Lab 01: AI Intent & Query Classifier */}
          <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-200 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-base font-bold text-white">
                      AI Intent & Query Classifier
                    </h3>
                    <span className="font-mono text-[10px] text-slate-400">NLP MODEL // INTERACTIVE DEMO</span>
                  </div>
                </div>
                <Badge variant="cyan" size="sm">INTERACTIVE DEMO</Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 my-4 leading-relaxed">
                Evaluates incoming natural language requests and deterministically extracts system intents, routing targets, and entity parameters.
              </p>

              {/* Sample Queries */}
              <div className="space-y-2 mb-4">
                <span className="font-mono text-[10px] text-slate-400 block uppercase">
                  TEST WITH SAMPLE INTENTS:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Deploy 4K video multi-CDN streaming",
                    "Order 2 wagyu burgers on WhatsApp",
                    "Search high BPM electronic music",
                    "Engineer custom full-stack SaaS"
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleClassify(preset)}
                      className="px-2.5 py-1 rounded bg-surface-200 hover:bg-surface-50 border border-white/10 font-mono text-[11px] text-slate-300 hover:text-white transition-colors"
                    >
                      "{preset}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Classification Output Deck */}
              <div className="p-4 rounded-xl bg-surface-300 border border-white/10 font-mono text-xs space-y-2">
                <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-white/5">
                  <span>DETECTED INTENT:</span>
                  <span className="text-brand-cyan font-bold">{classifiedResult.intent}</span>
                </div>

                <div className="flex items-center justify-between text-slate-400">
                  <span>CONFIDENCE SCORE:</span>
                  <span className="text-brand-emerald font-bold">
                    {(classifiedResult.confidence * 100).toFixed(1)}%
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-400">
                  <span>SYSTEM ROUTING:</span>
                  <span className="text-brand-purple">{classifiedResult.routingTag}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>STACK: Python • scikit-learn • FastAPI</span>
              <span className="text-brand-cyan">SUB-20ms INFERENCE</span>
            </div>
          </GlassPanel>

          {/* Lab 02: Distributed Task & Bot Scheduler */}
          <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-200 border border-brand-purple/30 flex items-center justify-center text-brand-purple">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-base font-bold text-white">
                      Distributed Task & Bot Orchestrator
                    </h3>
                    <span className="font-mono text-[10px] text-slate-400">QUEUE ENGINE // INTERACTIVE DEMO</span>
                  </div>
                </div>
                <Badge variant="purple" size="sm">INTERACTIVE DEMO</Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 my-4 leading-relaxed">
                Asynchronous job execution engine managing concurrent webhook worker pools, state transitions, and rate-limited external dispatches.
              </p>

              {/* Live Queue Monitor */}
              <div className="space-y-2.5 mb-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 px-1">
                  <span>ACTIVE QUEUE WORKERS</span>
                  <span>REDIS BULLMQ BUS</span>
                </div>

                {jobQueue.map((job) => (
                  <div
                    key={job.id}
                    className="p-3 rounded-lg bg-surface-200 border border-white/5 flex items-center justify-between font-mono text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-brand-purple font-bold">{job.id}</span>
                      <span className="text-white text-xs">{job.name}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-slate-400">{job.latency}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          job.state === "COMPLETED"
                            ? "bg-brand-emerald/20 text-brand-emerald border border-brand-emerald/30"
                            : job.state === "PROCESSING"
                            ? "bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30 animate-pulse"
                            : "bg-surface-300 text-slate-400"
                        }`}
                      >
                        {job.state}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleTriggerNewJob}
                className="w-full py-2.5 rounded-lg bg-surface-200 hover:bg-surface-50 border border-white/10 font-mono text-xs text-brand-purple hover:text-white flex items-center justify-center gap-2 transition-all"
              >
                <Play className="w-3.5 h-3.5" />
                <span>SPAWN ASYNC WORKER TASK</span>
              </button>
            </div>

            <div className="pt-4 border-t border-white/[0.08] mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>STACK: Node.js • Redis • BullMQ</span>
              <span className="text-brand-purple">CONCURRENCY SAFE</span>
            </div>
          </GlassPanel>

          {/* Lab 03: Real-Time WebSocket Gateway */}
          <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-200 border border-brand-emerald/30 flex items-center justify-center text-brand-emerald">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-base font-bold text-white">
                      Real-Time WebSocket Gateway
                    </h3>
                    <span className="font-mono text-[10px] text-slate-400">EVENT BROKER // INTERACTIVE DEMO</span>
                  </div>
                </div>
                <Badge variant="emerald" size="sm">INTERACTIVE DEMO</Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 my-4 leading-relaxed">
                Persistent event multiplexer managing thousands of concurrent bidirectional channels for real-time kitchen displays and telemetry streaming.
              </p>

              <div className="p-4 rounded-xl bg-surface-300 border border-white/10 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">CONNECTION POOL:</span>
                  <span className="text-brand-emerald font-bold">128 SUBSCRIBED TOPICS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">HEARTBEAT CADENCE:</span>
                  <span className="text-white">5000ms PING/PONG</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">MESSAGE SERIALIZER:</span>
                  <span className="text-brand-cyan">Binary / JSON Packet</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>STACK: WebSockets • Redis Pub/Sub</span>
              <span className="text-brand-emerald">LOW OVERHEAD</span>
            </div>
          </GlassPanel>

          {/* Lab 04: Edge Audio Signal Processor */}
          <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-200 border border-brand-amber/30 flex items-center justify-center text-brand-amber">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-base font-bold text-white">
                      Edge Audio Signal Processor
                    </h3>
                    <span className="font-mono text-[10px] text-slate-400">DSP ANALYSIS // INTERACTIVE DEMO</span>
                  </div>
                </div>
                <Badge variant="amber" size="sm">INTERACTIVE DEMO</Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 my-4 leading-relaxed">
                Extracts acoustic frequency energy and BPM tempo estimates in-browser and on native clients for real-time recommendation clustering.
              </p>

              <div className="p-4 rounded-xl bg-surface-300 border border-white/10 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">FFT SIZE:</span>
                  <span className="text-brand-amber font-bold">2048 SAMPLES</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">TEMPO ESTIMATOR:</span>
                  <span className="text-white">Autocorrelation Peak Filter</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">DSP ENGINE:</span>
                  <span className="text-brand-cyan">Web Audio API / Native C++</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>STACK: Web Audio API • FFT • TypeScript</span>
              <span className="text-brand-amber">REAL-TIME DSP</span>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
};
