"use client";

import React, { useState } from "react";
import { ExternalLink, ShieldCheck, Activity, Video, Server, RefreshCw, Cpu, Layers, CheckCircle2, Play, Lock } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CaseStudyModal } from "@/components/modals/CaseStudyModal";

export const FlagshipOzzieVault: React.FC = () => {
  const project = FLAGSHIP_PROJECTS[0]; // Ozzie Vault
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCDN, setActiveCDN] = useState<"primary" | "secondary" | "edge">("primary");
  const [isSimulatingFailover, setIsSimulatingFailover] = useState(false);
  const [streamBitrate, setStreamBitrate] = useState<"4K (2160p)" | "1080p60" | "720p">("4K (2160p)");
  const [tokenSecured, setTokenSecured] = useState(true);

  const handleSimulateFailover = () => {
    setIsSimulatingFailover(true);
    setTimeout(() => {
      setActiveCDN((prev) => (prev === "primary" ? "secondary" : "primary"));
      setIsSimulatingFailover(false);
    }, 600);
  };

  return (
    <section id="work" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-brand-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center justify-between mb-8 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan font-bold">
              FLAGSHIP 01
            </span>
            <span className="font-mono text-xs text-slate-400">
              STREAMING INFRASTRUCTURE // LIVE CASE STUDY
            </span>
          </div>

          <a
            href="https://www.ozzievault.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-brand-cyan hover:text-white transition-colors"
          >
            <span>LIVE PLATFORM: OZZIEVAULT.COM</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Project Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-mono tracking-tight uppercase">
              OZZIE VAULT
            </h2>
            <p className="text-lg sm:text-xl text-brand-cyan font-mono mt-2">
              Enterprise Video Infrastructure & Multi-CDN Distribution Matrix
            </p>
            <p className="text-slate-300 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
              Engineered to eliminate single-CDN failover vulnerability, prevent unauthorized stream restreaming, and manage high-concurrency subscriber bandwidth quotas with sub-second time-to-first-frame.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
            <Button
              variant="cyan-glow"
              size="md"
              className="w-full"
              onClick={() => setModalOpen(true)}
            >
              EXPLORE ARCHITECTURE SPEC →
            </Button>
            <a
              href="https://www.ozzievault.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-surface-100 border border-white/15 text-slate-200 hover:text-white hover:bg-surface-50 font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <span>LAUNCH OZZIEVAULT.COM</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Cinematic Split: Architecture Flow + Live Interactive Telemetry Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Architectural Verification Pipeline */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <GlassPanel variant="solid" className="p-6 border-white/10 bg-surface-100/90 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <Layers className="w-4 h-4 text-brand-cyan" />
                    STREAMING TOPOLOGY
                  </span>
                  <Badge variant="cyan" size="sm">HLS / WebRTC</Badge>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded-lg bg-surface-200 border border-white/5 flex items-center justify-between">
                    <span className="text-slate-400">01. INGEST / SOURCE</span>
                    <span className="text-white font-semibold">Master 4K / FFmpeg</span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-200 border border-white/5 flex items-center justify-between">
                    <span className="text-slate-400">02. PACKAGING</span>
                    <span className="text-brand-cyan font-semibold">HLS / AES-128 DRM</span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-200 border border-brand-cyan/30 flex items-center justify-between bg-brand-cyan/5">
                    <span className="text-brand-cyan font-bold">03. EGRESS ROUTING</span>
                    <span className="text-white font-semibold">Multi-CDN Failover</span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-200 border border-white/5 flex items-center justify-between">
                    <span className="text-slate-400">04. TELEMETRY & CACHE</span>
                    <span className="text-brand-purple font-semibold">Redis + PostgreSQL</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/[0.08]">
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block mb-3">
                    CORE ENGINEERING CAPABILITIES
                  </span>
                  <div className="space-y-2">
                    {project.engineeringHighlights.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] mt-6 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>DATABASE & ORM:</span>
                <span className="text-white">PostgreSQL • Prisma • Redis</span>
              </div>
            </GlassPanel>
          </div>

          {/* Right Column: Interactive Video & CDN Routing Simulator */}
          <div className="lg:col-span-7">
            <GlassPanel variant="glow-cyan" className="p-6 sm:p-8 bg-surface-100/95 border-brand-cyan/20 h-full flex flex-col justify-between">
              <div>
                {/* Console Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <Video className="w-5 h-5 text-brand-cyan" />
                    <span className="font-mono text-sm font-bold text-white tracking-wider">
                      STREAM TELEMETRY DECK // SIMULATION
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-emerald animate-ping" />
                    <span className="font-mono text-xs text-brand-emerald font-bold">
                      STREAM ONLINE
                    </span>
                  </div>
                </div>

                {/* Simulated Player Viewport */}
                <div className="relative mt-5 rounded-xl bg-surface-300 border border-white/10 p-5 overflow-hidden">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 border-b border-white/5">
                    <span className="flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5 text-brand-cyan fill-brand-cyan" />
                      4K VOD TEST PIPELINE
                    </span>
                    <span className="text-brand-cyan">{streamBitrate}</span>
                  </div>

                  {/* Dynamic Stream Telemetry Matrix */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                    <div className="p-2.5 rounded bg-surface-200 border border-white/5">
                      <span className="text-[10px] font-mono text-slate-400 block">EGRESS ROUTE</span>
                      <span className="text-xs font-mono font-bold text-white uppercase">
                        {activeCDN === "primary" ? "CDN-ALPHA (ORIGIN)" : "CDN-BETA (FAILOVER)"}
                      </span>
                    </div>

                    <div className="p-2.5 rounded bg-surface-200 border border-white/5">
                      <span className="text-[10px] font-mono text-slate-400 block">AVG LATENCY</span>
                      <span className="text-xs font-mono font-bold text-brand-cyan">
                        {activeCDN === "primary" ? "24ms" : "31ms"}
                      </span>
                    </div>

                    <div className="p-2.5 rounded bg-surface-200 border border-white/5">
                      <span className="text-[10px] font-mono text-slate-400 block">TOKEN STATE</span>
                      <span className="text-xs font-mono font-bold text-brand-emerald flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        {tokenSecured ? "ENCRYPTED" : "OPEN"}
                      </span>
                    </div>

                    <div className="p-2.5 rounded bg-surface-200 border border-white/5">
                      <span className="text-[10px] font-mono text-slate-400 block">QUOTA ENGINE</span>
                      <span className="text-xs font-mono font-bold text-white">
                        REDIS CLUSTER
                      </span>
                    </div>
                  </div>

                  {/* Buffer Progress Bar */}
                  <div className="w-full bg-surface-200 h-2 rounded-full overflow-hidden relative">
                    <div className="bg-brand-cyan h-full w-4/5 rounded-full shadow-glow-cyan" />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                    <span>BUFFER HEALTH: 98.4%</span>
                    <span>DROPPED FRAMES: 0</span>
                  </div>
                </div>

                {/* Interactive Controls */}
                <div className="mt-5 space-y-3">
                  <span className="font-mono text-xs text-slate-400 block">
                    INTERACTIVE TELEMETRY CONTROLS:
                  </span>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleSimulateFailover}
                      disabled={isSimulatingFailover}
                      className="px-3.5 py-2 rounded-lg bg-surface-200 border border-white/15 hover:border-brand-cyan text-slate-200 hover:text-white font-mono text-xs flex items-center gap-2 transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSimulatingFailover ? "animate-spin text-brand-cyan" : ""}`} />
                      <span>{isSimulatingFailover ? "REROUTING EGRESS..." : "TRIGGER CDN FAILOVER"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStreamBitrate((prev) => (prev === "4K (2160p)" ? "1080p60" : prev === "1080p60" ? "720p" : "4K (2160p)"))}
                      className="px-3.5 py-2 rounded-lg bg-surface-200 border border-white/15 hover:border-brand-purple text-slate-200 hover:text-white font-mono text-xs flex items-center gap-2 transition-all"
                    >
                      <Video className="w-3.5 h-3.5 text-brand-purple" />
                      <span>TOGGLE BITRATE ({streamBitrate})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setTokenSecured(!tokenSecured)}
                      className="px-3.5 py-2 rounded-lg bg-surface-200 border border-white/15 hover:border-brand-emerald text-slate-200 hover:text-white font-mono text-xs flex items-center gap-2 transition-all"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                      <span>{tokenSecured ? "SECURITY: AES-128 ACTIVE" : "SECURITY: BYPASS"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Verification Stamp */}
              <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
                <span className="font-mono text-[11px] text-slate-400">
                  SYSTEM STATUS: <strong className="text-white font-mono">DEPLOYED & OPERATIONAL</strong>
                </span>
                <span className="font-mono text-[11px] text-brand-cyan">
                  99.98% UPTIME SPEC
                </span>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>

      <CaseStudyModal
        study={project}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};
