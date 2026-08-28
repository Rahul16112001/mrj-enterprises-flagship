"use client";

import React, { useState } from "react";
import { ChevronRight, FileCode, CheckCircle2, Terminal, ArrowRight, Rocket } from "lucide-react";
import { PIPELINE_STAGES } from "@/data/founder";
import { PipelineStage } from "@/data/founder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export const PipelineSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<PipelineStage>(PIPELINE_STAGES[0]);

  return (
    <section id="pipeline" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-brand-cyan/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="METHODOLOGY"
          badgeVariant="cyan"
          title="FROM IDEA TO PRODUCTION"
          subtitle="A deterministic 7-stage engineering lifecycle transforming complex product requirements into scalable, fault-tolerant digital systems."
        />

        {/* 7-Step Interactive Pipeline Progress Rail */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 my-10">
          {PIPELINE_STAGES.map((stage) => {
            const isActive = activeStage.step === stage.step;

            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStage(stage)}
                className={cn(
                  "p-3 rounded-xl text-left border font-mono transition-all duration-200 flex flex-col justify-between h-24",
                  isActive
                    ? "bg-surface-100 border-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.2)] text-white"
                    : "bg-surface-200/50 border-white/5 text-slate-400 hover:bg-surface-100 hover:text-slate-200"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-[10px] font-bold px-1.5 py-0.5 rounded",
                      isActive ? "bg-brand-cyan text-surface-400" : "bg-surface-300 text-slate-400"
                    )}
                  >
                    {stage.step}
                  </span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />}
                </div>

                <span className="text-xs font-bold uppercase tracking-wider block">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail Deck */}
        <GlassPanel variant="solid" className="p-6 sm:p-8 md:p-10 bg-surface-100/90 border-white/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="cyan" size="md">
                  STAGE {activeStage.step} // LIFECYCLE
                </Badge>
                <h3 className="text-2xl sm:text-3xl font-mono font-bold text-white">
                  {activeStage.title} — {activeStage.tagline}
                </h3>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
                {activeStage.description}
              </p>

              <div>
                <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block mb-3">
                  CONCRETE STAGE DELIVERABLES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeStage.deliverables.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-surface-200 border border-white/5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                      <span className="font-mono text-xs text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-5 rounded-xl bg-surface-300 border border-white/10 font-mono space-y-4">
              <div className="flex items-center gap-2 text-brand-cyan text-xs">
                <Terminal className="w-4 h-4" />
                <span>SYSTEM ARTIFACT</span>
              </div>

              <div className="p-3 rounded bg-surface-400 border border-white/5 text-xs text-slate-300">
                <code>{activeStage.systemArtifact}</code>
              </div>

              <div className="text-[11px] text-slate-400 pt-2 border-t border-white/5">
                Every stage generates version-controlled specification files ensuring traceability and strict engineering compliance.
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
};
