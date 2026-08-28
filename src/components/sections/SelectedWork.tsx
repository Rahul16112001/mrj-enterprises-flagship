"use client";

import React, { useState } from "react";
import { ExternalLink, ArrowUpRight, CheckCircle2, Play, Smartphone, ChefHat, MessageSquare, ShieldCheck, RefreshCw, Zap, Disc, Activity, Layers, Sparkles } from "lucide-react";
import { SELECTED_PRODUCTS, CaseStudy } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CaseStudyModal } from "@/components/modals/CaseStudyModal";

export const SelectedWork: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Interactive states for Ozzie Vault
  const [cdnFailover, setCdnFailover] = useState<"CDN-Primary" | "CDN-Failover">("CDN-Primary");
  const [isSwitching, setIsSwitching] = useState(false);

  // Interactive states for MRJ Music
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentBpm, setCurrentBpm] = useState(128);

  // Interactive states for QFlow
  const [qflowStep, setQflowStep] = useState<"IDLE" | "ORDER_SENT" | "KDS_DISPATCHED">("IDLE");

  const handleOpenModal = (study: CaseStudy) => {
    setSelectedStudy(study);
    setModalOpen(true);
  };

  const handleSimulateCdn = () => {
    setIsSwitching(true);
    setTimeout(() => {
      setCdnFailover((prev) => (prev === "CDN-Primary" ? "CDN-Failover" : "CDN-Primary"));
      setIsSwitching(false);
    }, 500);
  };

  const handleSimulateQFlow = () => {
    setQflowStep("ORDER_SENT");
    setTimeout(() => {
      setQflowStep("KDS_DISPATCHED");
    }, 1000);
  };

  const ozzieVault = SELECTED_PRODUCTS[0];
  const mrjMusic = SELECTED_PRODUCTS[1];
  const qflow = SELECTED_PRODUCTS[2];

  return (
    <section id="work" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="PORTFOLIO"
          badgeVariant="blue"
          title="SELECTED WORK"
          subtitle="A showcase of real software products, platforms, and mobile applications we've designed and engineered."
        />

        <div className="space-y-16 mt-12">
          {/* Project 01: OZZIE VAULT */}
          <div className="rounded-3xl bg-surface-200/90 border border-white/[0.08] p-6 sm:p-10 shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <Badge variant="blue" dot>
                    {ozzieVault.badge}
                  </Badge>
                  {ozzieVault.liveUrl && (
                    <a
                      href={ozzieVault.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-brand-blue hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <span>ozzievault.com</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-white font-sans">
                  {ozzieVault.title}
                </h3>
                <p className="text-lg font-medium text-brand-blue">
                  {ozzieVault.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {ozzieVault.whatWeBuilt}
                </p>

                {/* Business Impact Pills */}
                <div className="space-y-2 pt-2">
                  {ozzieVault.businessImpact.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Strip */}
                <div className="pt-4 border-t border-white/10">
                  <span className="text-xs text-slate-400 block mb-2 font-mono">TECHNOLOGY:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {ozzieVault.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-surface-300 border border-white/5 text-xs text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {ozzieVault.liveUrl && (
                    <a
                      href={ozzieVault.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-xs sm:text-sm hover:bg-slate-100 transition-colors shadow-sm"
                    >
                      <span>VISIT LIVE PLATFORM</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => handleOpenModal(ozzieVault)}
                  >
                    EXPLORE ARCHITECTURE SPEC →
                  </Button>
                </div>
              </div>

              {/* Right Interactive Mockup Viewport */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-surface-300 border border-white/10 p-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-white">
                      <Play className="w-3.5 h-3.5 text-brand-blue fill-brand-blue" />
                      4K Video Egress Deck
                    </span>
                    <span className="text-brand-blue font-bold">{cdnFailover}</span>
                  </div>

                  <div className="my-5 p-4 rounded-xl bg-surface-400/90 border border-white/5 space-y-4">
                    <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                      <div className="p-3 rounded-lg bg-surface-200 border border-white/5">
                        <span className="text-[10px] text-slate-400 block">EGRESS CDN ROUTE</span>
                        <span className="font-bold text-white uppercase">{cdnFailover}</span>
                      </div>
                      <div className="p-3 rounded-lg bg-surface-200 border border-white/5">
                        <span className="text-[10px] text-slate-400 block">TOKEN ENCRYPTION</span>
                        <span className="font-bold text-brand-emerald flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          AES-128 SECURE
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400">
                        <span>4K Ultra HD Transcode Buffer</span>
                        <span className="text-white">99.98% Health</span>
                      </div>
                      <div className="w-full bg-surface-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-blue h-full w-5/6 rounded-full" />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSimulateCdn}
                      disabled={isSwitching}
                      className="w-full py-2 rounded-lg bg-surface-200 hover:bg-surface-100 border border-white/10 font-mono text-xs text-brand-blue flex items-center justify-center gap-2 transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSwitching ? "animate-spin" : ""}`} />
                      <span>{isSwitching ? "REROUTING EGRESS..." : "TEST CDN FAILOVER MATRIX"}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                    <span>DATABASE: POSTGRESQL + PRISMA</span>
                    <span className="text-brand-emerald font-semibold">PRODUCTION ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project 02: MRJ MUSIC */}
          <div className="rounded-3xl bg-surface-200/90 border border-white/[0.08] p-6 sm:p-10 shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <Badge variant="purple" dot>
                    {mrjMusic.badge}
                  </Badge>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-white font-sans">
                  {mrjMusic.title}
                </h3>
                <p className="text-lg font-medium text-brand-purple">
                  {mrjMusic.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {mrjMusic.whatWeBuilt}
                </p>

                {/* Business Impact Pills */}
                <div className="space-y-2 pt-2">
                  {mrjMusic.businessImpact.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-brand-purple shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Strip */}
                <div className="pt-4 border-t border-white/10">
                  <span className="text-xs text-slate-400 block mb-2 font-mono">TECHNOLOGY:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {mrjMusic.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-surface-300 border border-white/5 text-xs text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    variant="blue"
                    size="md"
                    onClick={() => handleOpenModal(mrjMusic)}
                  >
                    EXPLORE APP ARCHITECTURE →
                  </Button>
                </div>
              </div>

              {/* Right Interactive Mockup Viewport (Smartphone Frame) */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-sm rounded-3xl bg-surface-300 border-2 border-white/10 p-5 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-white/10">
                    <span className="flex items-center gap-1.5 text-white">
                      <Smartphone className="w-3.5 h-3.5 text-brand-purple" />
                      Android Audio Core
                    </span>
                    <span className="text-brand-purple font-bold">Room DB Cached</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-surface-400/90 border border-white/5 space-y-4 text-center">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-purple/40 to-brand-blue/30 mx-auto flex items-center justify-center border border-white/10">
                      <Activity className={`w-10 h-10 text-white ${isPlayingAudio ? "animate-pulse text-brand-purple" : "opacity-40"}`} />
                    </div>

                    <div>
                      <h4 className="font-bold text-white text-base">Neural Focus Flow</h4>
                      <p className="text-xs text-slate-400">AI Mood Radar • {currentBpm} BPM</p>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setCurrentBpm((prev) => (prev === 128 ? 95 : 128))}
                        className="px-3 py-1.5 rounded-lg bg-surface-200 border border-white/10 font-mono text-xs text-slate-300 hover:text-white"
                      >
                        Change Tempo
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                        className="px-4 py-2 rounded-xl bg-brand-purple text-white font-bold text-xs shadow-md hover:bg-purple-600 transition-colors"
                      >
                        {isPlayingAudio ? "Pause Audio" : "Play Interactive Audio"}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>ENGINE: EXOPLAYER + KOTLIN</span>
                    <span className="text-brand-emerald">OFFLINE SYNC READY</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project 03: QFLOW */}
          <div className="rounded-3xl bg-surface-200/90 border border-white/[0.08] p-6 sm:p-10 shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <Badge variant="emerald" dot>
                    {qflow.badge}
                  </Badge>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-white font-sans">
                  {qflow.title}
                </h3>
                <p className="text-lg font-medium text-brand-emerald">
                  {qflow.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {qflow.whatWeBuilt}
                </p>

                {/* Business Impact Pills */}
                <div className="space-y-2 pt-2">
                  {qflow.businessImpact.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Strip */}
                <div className="pt-4 border-t border-white/10">
                  <span className="text-xs text-slate-400 block mb-2 font-mono">TECHNOLOGY:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {qflow.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-surface-300 border border-white/5 text-xs text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    variant="blue"
                    size="md"
                    onClick={() => handleOpenModal(qflow)}
                  >
                    EXPLORE PLATFORM SPEC →
                  </Button>
                </div>
              </div>

              {/* Right Interactive Mockup Viewport */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-surface-300 border border-white/10 p-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-white">
                      <ChefHat className="w-3.5 h-3.5 text-brand-emerald" />
                      Live Kitchen Display (KDS)
                    </span>
                    <span className="text-brand-emerald font-bold">Sub-50ms WS Bus</span>
                  </div>

                  <div className="my-5 p-4 rounded-xl bg-surface-400/90 border border-white/5 space-y-3">
                    <div className="p-3 rounded-lg bg-surface-200 border border-white/5 flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="font-bold text-white block">Order #QF-8092</span>
                        <span className="text-[10px] text-slate-400">WhatsApp Bot • 2x Wagyu Burger</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        qflowStep === "KDS_DISPATCHED" ? "bg-brand-emerald text-slate-900" : "bg-surface-300 text-slate-400"
                      }`}>
                        {qflowStep === "KDS_DISPATCHED" ? "PREPARING" : "CONFIRMED"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleSimulateQFlow}
                      className="w-full py-2.5 rounded-lg bg-brand-emerald/10 hover:bg-brand-emerald/20 border border-brand-emerald/30 font-mono text-xs text-brand-emerald flex items-center justify-center gap-2 transition-all font-bold"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{qflowStep === "ORDER_SENT" ? "SYNCING VIA WEBSOCKET..." : "SIMULATE WHATSAPP ORDER INGESTION"}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                    <span>DISPATCH: REDIS PUB/SUB + WEBSOCKETS</span>
                    <span className="text-white font-semibold">ZERO ORDER ERRORS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Modal (Optional Technical Deep Dive) */}
      <CaseStudyModal
        study={selectedStudy as any}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};
