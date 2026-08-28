"use client";

import React, { useState } from "react";
import { Code2, Server, Database, Smartphone, Brain, ShieldCheck, Layers, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { TECH_CONSTELLATION } from "@/data/techStack";
import { TechItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "ALL TECHNOLOGIES" },
  { id: "frontend", label: "FRONTEND" },
  { id: "backend", label: "BACKEND" },
  { id: "database", label: "DATABASE & CACHE" },
  { id: "mobile", label: "MOBILE" },
  { id: "ai", label: "AI / ML" },
  { id: "infrastructure", label: "INFRASTRUCTURE" },
];

export const TechConstellation: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTech, setActiveTech] = useState<TechItem>(TECH_CONSTELLATION[0]);

  const filteredItems = selectedCategory === "all"
    ? TECH_CONSTELLATION
    : TECH_CONSTELLATION.filter((item) => item.category === selectedCategory);

  return (
    <section id="tech" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-brand-purple/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="TECHNOLOGY CONSTELLATION"
          badgeVariant="purple"
          title="INTERACTIVE TECHNOLOGY STACK"
          subtitle="A purposeful engineering stack chosen for deterministic concurrency, low-overhead execution, and proven production reliability."
        />

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-full font-mono text-xs tracking-wider transition-all duration-200 border",
                selectedCategory === cat.id
                  ? "bg-brand-purple/20 border-brand-purple text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] font-bold"
                  : "bg-surface-200/60 border-white/5 text-slate-400 hover:text-white hover:bg-surface-100"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tech Grid + Detail Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Tech Constellation Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {filteredItems.map((tech) => {
              const isActive = activeTech.id === tech.id;

              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setActiveTech(tech)}
                  className={cn(
                    "p-4 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between h-36 relative overflow-hidden group",
                    isActive
                      ? "bg-surface-100 border-brand-purple/60 shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                      : "bg-surface-200/50 border-white/[0.06] hover:bg-surface-100/60 hover:border-white/20"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-sm font-bold text-white group-hover:text-brand-purple transition-colors">
                      {tech.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-300 border border-white/5 text-slate-400 uppercase">
                      {tech.level}
                    </span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] text-slate-400 block mb-1">
                      VERIFIED IN:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {tech.usedIn.slice(0, 2).map((sys, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 truncate max-w-[120px]"
                        >
                          {sys}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Tech Inspection Card */}
          <div className="lg:col-span-4">
            <GlassPanel variant="solid" className="p-6 bg-surface-100/90 border-white/10 sticky top-28">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="font-mono text-[10px] text-brand-purple uppercase tracking-widest block">
                    TECHNOLOGY PROFILE
                  </span>
                  <h3 className="font-mono text-xl font-bold text-white">
                    {activeTech.name}
                  </h3>
                </div>
                <Badge variant="purple" size="sm">
                  {activeTech.category.toUpperCase()}
                </Badge>
              </div>

              <div className="py-4 border-b border-white/[0.08]">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block mb-1.5">
                  ARCHITECTURAL ROLE
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {activeTech.description}
                </p>
              </div>

              <div className="py-4 border-b border-white/[0.08]">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block mb-2">
                  VERIFIED PRODUCTION SYSTEMS
                </span>
                <div className="space-y-1.5">
                  {activeTech.usedIn.map((systemName, idx) => (
                    <div key={idx} className="flex items-center gap-2 font-mono text-xs text-white">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
                      <span>{systemName}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>MATURITY: <strong className="text-white">{activeTech.level}</strong></span>
                <a href="#contact" className="text-brand-purple hover:underline">
                  ENGINEER WITH THIS
                </a>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};
