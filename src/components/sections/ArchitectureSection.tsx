"use client";

import React, { useState } from "react";
import { Layers, ShieldCheck, Clock, Network, Cpu, ArrowRight, CheckCircle2, ChevronRight, HardDrive, Terminal } from "lucide-react";
import { ARCHITECTURE_LAYERS } from "@/data/architectureLayers";
import { ArchitectureLayer } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export const ArchitectureSection: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<ArchitectureLayer>(ARCHITECTURE_LAYERS[0]);

  return (
    <section id="architecture" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand-cyan/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="ENGINEERING ARCHITECTURE"
          badgeVariant="cyan"
          title="HOW WE ENGINEER SYSTEMS"
          subtitle="Most agencies list tools. We engineer complete multi-tiered architectures designed for fault tolerance, deterministic state transitions, and sub-millisecond data flow."
        />

        {/* 8-Tier Interactive Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Column: 8-Tier Stack Navigator */}
          <div className="lg:col-span-6 flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-2 pb-2 font-mono text-xs text-slate-400 border-b border-white/[0.08]">
              <span>SYSTEM TOPOLOGY TIERS</span>
              <span>08 TIERS DEFINED</span>
            </div>

            {ARCHITECTURE_LAYERS.map((layer) => {
              const isSelected = selectedLayer.id === layer.id;

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayer(layer)}
                  className={cn(
                    "group relative w-full text-left p-3.5 rounded-xl transition-all duration-200 flex items-center justify-between border font-mono",
                    isSelected
                      ? "bg-surface-100/95 border-brand-cyan/50 text-white shadow-[0_0_20px_rgba(0,240,255,0.15)]"
                      : "bg-surface-200/50 border-white/[0.06] hover:bg-surface-100/60 hover:border-white/15 text-slate-300"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "w-7 h-7 rounded flex items-center justify-center text-xs font-bold transition-colors",
                        isSelected
                          ? "bg-brand-cyan text-surface-400"
                          : "bg-surface-300 text-slate-400 group-hover:text-white"
                      )}
                    >
                      {layer.number}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-bold text-white tracking-wide">
                          {layer.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 block truncate max-w-[240px] sm:max-w-xs">
                        {layer.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {layer.latencyBudget && (
                      <span className="hidden sm:inline text-[10px] text-slate-400 bg-surface-300 px-2 py-0.5 rounded border border-white/5">
                        {layer.latencyBudget}
                      </span>
                    )}
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 transition-transform",
                        isSelected ? "text-brand-cyan translate-x-1" : "text-slate-400 group-hover:text-slate-400"
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep Layer Inspection Console */}
          <div className="lg:col-span-6">
            <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 blur-3xl pointer-events-none" />

              {/* Layer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-200 border border-brand-cyan/30 flex items-center justify-center font-mono font-bold text-brand-cyan text-sm">
                    {selectedLayer.number}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-brand-cyan uppercase tracking-widest block">
                      ARCHITECTURAL TIER SPECIFICATION
                    </span>
                    <h3 className="font-mono text-lg sm:text-xl font-bold text-white">
                      {selectedLayer.name}
                    </h3>
                  </div>
                </div>

                <Badge variant="cyan" size="sm">
                  {selectedLayer.latencyBudget || "LOW LATENCY"}
                </Badge>
              </div>

              {/* Architectural Role */}
              <div className="py-5 border-b border-white/[0.08]">
                <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider block mb-2">
                  TIER FUNCTION & DOMAIN ROLE
                </span>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                  {selectedLayer.role}
                </p>
              </div>

              {/* Technologies Applied in this Tier */}
              <div className="py-5 border-b border-white/[0.08]">
                <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider block mb-2.5">
                  TECHNOLOGIES & FRAMEWORKS EMPLOYED
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedLayer.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded bg-surface-200 border border-white/10 font-mono text-xs text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Resilience & Fault Tolerance Strategy */}
              <div className="py-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 font-mono text-[11px] text-brand-purple uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>RESILIENCE & FAULT TOLERANCE MODEL</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedLayer.resilienceModel}
                </p>
              </div>

              {/* Communication Protocols */}
              <div className="pt-5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">
                    KEY PROTOCOLS:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLayer.keyProtocols.map((proto, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 text-[11px]"
                      >
                        {proto}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  <span>DISCUSS TIER DESIGN</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};
