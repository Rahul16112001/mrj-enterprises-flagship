import React from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Terminal, ShieldAlert, Cpu, Sparkles } from "lucide-react";

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="relative py-28 md:py-36 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06] overflow-hidden">
      {/* Radial Dark Matter Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-cyan/5 blur-[160px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="cyan" dot size="md" className="mb-4">
            ENGINEERING PHILOSOPHY
          </Badge>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white font-mono tracking-tight uppercase leading-tight">
            COMPLEXITY
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">
              IS OUR PLAYGROUND.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <GlassPanel variant="solid" className="p-8 bg-surface-100/80 border-white/10 hover:border-brand-cyan/40 transition-all duration-300">
            <span className="font-mono text-xs text-brand-cyan uppercase tracking-widest block mb-3">
              01 // SYSTEMS OVER SURFACES
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-mono mb-3">
              We don't just build interfaces. We build the systems behind them.
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              A visually stunning UI is meaningless if the underlying API bottlenecks under load or the database deadlocks on concurrent transactions. We engineer the complete system from the bottom up.
            </p>
          </GlassPanel>

          <GlassPanel variant="solid" className="p-8 bg-surface-100/80 border-white/10 hover:border-brand-purple/40 transition-all duration-300">
            <span className="font-mono text-xs text-brand-purple uppercase tracking-widest block mb-3">
              02 // FUNCTIONAL INTELLIGENCE
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-mono mb-3">
              We don't just integrate AI. We engineer useful intelligence into products.
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              No generic wrapper hype. We engineer bespoke NLP intent parsers, acoustic signal classifiers, and predictive caching kernels that solve tangible domain problems.
            </p>
          </GlassPanel>

          <GlassPanel variant="solid" className="p-8 bg-surface-100/80 border-white/10 hover:border-brand-emerald/40 transition-all duration-300">
            <span className="font-mono text-xs text-brand-emerald uppercase tracking-widest block mb-3">
              03 // REAL-WORLD STRESS RESILIENCE
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-mono mb-3">
              We don't just launch software. We design it for real-world usage.
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              Mobile connections drop. CDN nodes degrade. Webhooks timeout. We design offline-first SQLite caches, multi-CDN failover routes, and exponential backoff retry state machines.
            </p>
          </GlassPanel>

          <GlassPanel variant="solid" className="p-8 bg-surface-100/80 border-white/10 hover:border-brand-amber/40 transition-all duration-300">
            <span className="font-mono text-xs text-brand-amber uppercase tracking-widest block mb-3">
              04 // BEYOND MVP
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-mono mb-3">
              We don't stop at MVP. We think about architecture, reliability, data, and scale.
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              Quick prototypes often become technical debt. We write strictly typed TypeScript, modular services, and index-optimized relational schemas that can scale from day one.
            </p>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
};
