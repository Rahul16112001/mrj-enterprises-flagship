import React from "react";
import { TrendingUp, Cog, Maximize2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const BusinessValue: React.FC = () => {
  return (
    <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-surface-300/40 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="BUSINESS IMPACT"
          badgeVariant="blue"
          title="TECHNOLOGY SHOULD SOLVE BUSINESS PROBLEMS."
          subtitle="Software is an investment in your company's future. We align every design choice and architectural decision with three core commercial outcomes."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Pillar 1: GROW */}
          <div className="rounded-3xl p-8 bg-surface-100 border border-black/10 dark:border-white/[0.08] hover:border-brand-blue/30 transition-all shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-brand-blue flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>

              <span className="text-xs font-bold font-mono text-brand-blue uppercase tracking-widest block mb-1">
                PILLAR 01
              </span>
              <h3 className="text-2xl font-bold text-foreground font-sans mb-3">
                GROW
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                Digital products engineered to attract visitors, build immediate brand authority, and convert traffic into paying customers.
              </p>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <li>• Blazing fast landing pages & corporate sites</li>
                <li>• Frictionless onboarding & checkout funnels</li>
                <li>• Engaging consumer & mobile app interfaces</li>
              </ul>
            </div>
          </div>

          {/* Pillar 2: OPERATE */}
          <div className="rounded-3xl p-8 bg-surface-100 border border-black/10 dark:border-white/[0.08] hover:border-brand-purple/30 transition-all shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-brand-purple flex items-center justify-center mb-6">
                <Cog className="w-6 h-6" />
              </div>

              <span className="text-xs font-bold font-mono text-brand-purple uppercase tracking-widest block mb-1">
                PILLAR 02
              </span>
              <h3 className="text-2xl font-bold text-foreground font-sans mb-3">
                OPERATE
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                Software that simplifies complex internal operations, automates customer communication, and eliminates manual data entry.
              </p>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <li>• Automated WhatsApp & Telegram ordering bots</li>
                <li>• Real-time merchant & kitchen display consoles</li>
                <li>• Unified customer portals & internal workflows</li>
              </ul>
            </div>
          </div>

          {/* Pillar 3: SCALE */}
          <div className="rounded-3xl p-8 bg-surface-100 border border-black/10 dark:border-white/[0.08] hover:border-brand-cyan/30 transition-all shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-brand-cyan flex items-center justify-center mb-6">
                <Maximize2 className="w-6 h-6" />
              </div>

              <span className="text-xs font-bold font-mono text-brand-cyan uppercase tracking-widest block mb-1">
                PILLAR 03
              </span>
              <h3 className="text-2xl font-bold text-foreground font-sans mb-3">
                SCALE
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                Robust architectures engineered to support 10x traffic growth, high concurrency, and zero downtime without costly rebuilds.
              </p>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <li>• Multi-CDN video delivery with auto failover</li>
                <li>• Scalable PostgreSQL & Redis caching tiers</li>
                <li>• Clean, modular codebases designed to evolve</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
