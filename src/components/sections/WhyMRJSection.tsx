import React from "react";
import { Sliders, Layers, Target, BrainCircuit, MessageCircle, ShieldCheck } from "lucide-react";
import { WHY_MRJ_DATA } from "@/data/whyMRJ";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<string, React.ElementType> = {
  Sliders,
  Layers,
  Target,
  BrainCircuit,
  MessageCircle,
  ShieldCheck,
};

export const WhyMRJSection: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="OUR ADVANTAGE"
          badgeVariant="blue"
          title="WHY COMPANIES BUILD WITH MRJ"
          subtitle="We combine product strategy, clean UI/UX design, and rigorous full-stack software engineering to build software that scales."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {WHY_MRJ_DATA.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Sliders;

            return (
              <div
                key={item.number}
                className="rounded-3xl p-8 bg-surface-100 border border-black/10 dark:border-white/[0.08] hover:border-brand-blue/40 transition-all duration-300 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-black/5 dark:border-white/[0.08] mb-6">
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-surface-200 border border-black/5 dark:border-white/10 flex items-center justify-center text-brand-blue">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-foreground font-sans mb-1">
                    {item.title}
                  </h3>

                  <p className="text-xs font-semibold text-brand-blue mb-3">
                    "{item.statement}"
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-black/5 dark:border-white/[0.06] text-[11px] font-mono text-slate-500">
                  MRJ ENGINEERING PRINCIPLE
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
