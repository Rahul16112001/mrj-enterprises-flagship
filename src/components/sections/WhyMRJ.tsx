import React from "react";
import { WHY_MRJ_PRINCIPLES } from "@/data/founder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Network, Target, Layers, BrainCircuit, Cpu, Rocket } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Network,
  Target,
  Layers,
  BrainCircuit,
  Cpu,
  Rocket,
};

export const WhyMRJ: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Ambience */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-brand-cyan/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="DIFFERENTIATORS"
          badgeVariant="cyan"
          title="WHY BUILD WITH MRJ?"
          subtitle="Six foundational engineering principles governing how we design, architect, implement, and deploy production software systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {WHY_MRJ_PRINCIPLES.map((principle) => {
            const Icon = ICON_MAP[principle.iconName] || Network;

            return (
              <GlassPanel
                key={principle.id}
                variant="solid"
                className="p-6 sm:p-8 bg-surface-100/80 border-white/10 hover:border-brand-cyan/40 hover:bg-surface-100 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
                    <span className="font-mono text-xs font-bold text-brand-cyan">
                      {principle.number}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-surface-200 border border-white/10 flex items-center justify-center text-slate-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-mono text-lg font-bold text-white mb-2">
                    {principle.title}
                  </h3>

                  <p className="font-mono text-xs text-brand-cyan mb-3">
                    "{principle.statement}"
                  </p>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {principle.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 mt-6 font-mono text-[10px] text-slate-400">
                  MRJ CORE ENGINEERING PRINCIPLE
                </div>
              </GlassPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
};
