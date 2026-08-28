"use client";

import React, { useState } from "react";
import { Github, ChevronRight, ExternalLink } from "lucide-react";
import { ARCHITECTURE_LAYERS } from "@/data/architectureLayers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export const BehindTheProducts: React.FC = () => {
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(0);
  const currentLayer = ARCHITECTURE_LAYERS[selectedLayerIndex];

  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="ENGINEERING DEPTH"
          badgeVariant="purple"
          title="BEHIND THE PRODUCTS"
          subtitle="Beautiful interfaces are only the surface. Here's what powers them underneath."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left: Interactive Architecture Tier Selector */}
          <div className="lg:col-span-5 space-y-2">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block mb-3 px-1">
              SYSTEM ARCHITECTURE TIERS
            </span>

            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isSelected = selectedLayerIndex === idx;

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerIndex(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between font-sans ${
                    isSelected
                      ? "bg-surface-100 border-brand-purple text-foreground shadow-md"
                      : "bg-surface-200 border-black/5 dark:border-white/[0.06] text-slate-500 hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      isSelected ? "bg-brand-purple text-white" : "bg-surface-300 text-slate-500"
                    }`}>
                      {layer.number}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-foreground block">
                        {layer.name}
                      </h4>
                      <span className="text-xs text-slate-500 block truncate max-w-[200px] sm:max-w-xs">
                        {layer.subtitle}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? "text-brand-purple translate-x-1" : "text-slate-400"}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Architectural Tier Inspector & GitHub Link */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl p-8 bg-surface-100 border border-black/10 dark:border-white/[0.08] shadow-card space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-brand-purple flex items-center justify-center font-bold text-sm font-mono">
                    {currentLayer.number}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest block">
                      ARCHITECTURE TIER SPEC
                    </span>
                    <h3 className="text-xl font-bold text-foreground font-sans">
                      {currentLayer.name}
                    </h3>
                  </div>
                </div>

                <Badge variant="purple" size="sm">
                  {currentLayer.latencyBudget || "PRODUCTION"}
                </Badge>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
                  SYSTEM FUNCTION
                </span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {currentLayer.role}
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                  TECHNOLOGIES APPLIED
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentLayer.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-surface-200 border border-black/5 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/5 dark:border-white/[0.06] text-xs text-slate-500">
                <span className="font-semibold text-foreground block mb-1">Fault Tolerance Model:</span>
                <p>{currentLayer.resilienceModel}</p>
              </div>
            </div>

            {/* GitHub Explorer Link Box */}
            <div className="p-6 rounded-2xl bg-surface-100 border border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-200 border border-black/5 dark:border-white/10 flex items-center justify-center text-foreground">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Public Codebases on GitHub</h4>
                  <p className="text-xs text-slate-500">Review open-source code and engineering samples by Rahul.</p>
                </div>
              </div>

              <a
                href="https://github.com/rahul16112001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-200 border border-black/10 dark:border-white/15 text-xs font-semibold text-foreground hover:bg-surface-300 transition-colors shrink-0"
              >
                <span>github.com/rahul16112001</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
