"use client";

import React from "react";
import { Globe, LayoutDashboard, Smartphone, Layers, BrainCircuit, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";
import { CAPABILITIES_DATA } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Layers,
  BrainCircuit,
  Cpu,
};

export const WhatWeCanBuild: React.FC = () => {
  return (
    <section id="solutions" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="CAPABILITIES"
          badgeVariant="blue"
          title="WHAT WE CAN BUILD FOR YOU"
          subtitle="Tell us your goals. We have the engineering and design capabilities to take your concept from idea to production-ready software."
        />

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {CAPABILITIES_DATA.map((card) => {
            const Icon = ICON_MAP[card.iconName] || Globe;

            return (
              <div
                key={card.number}
                className="group relative rounded-2xl p-6 sm:p-8 bg-surface-200/70 border border-white/[0.08] hover:border-brand-blue/40 hover:bg-surface-100/90 transition-all duration-300 shadow-card hover:shadow-card-hover flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-6">
                    <div className="w-12 h-12 rounded-xl bg-surface-300 border border-white/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {card.number}
                    </span>
                  </div>

                  <div className="mb-2">
                    <span className="text-[11px] font-semibold text-brand-blue uppercase tracking-wider block mb-1">
                      {card.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white font-sans">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed my-4">
                    {card.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {card.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.08]">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white group-hover:text-brand-blue transition-colors"
                  >
                    <span>Discuss this product</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
