"use client";

import React, { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight, Cpu, Layers, Terminal, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";

const SPECIALIZATIONS = [
  "AI SYSTEMS",
  "SAAS PLATFORMS",
  "STREAMING INFRASTRUCTURE",
  "ANDROID PRODUCTS",
  "AUTOMATION PIPELINES",
  "FULL-STACK SOFTWARE",
];

const ARCHITECTURE_FLOW = [
  { step: "01", name: "USER" },
  { step: "02", name: "CLIENT" },
  { step: "03", name: "API" },
  { step: "04", name: "LOGIC" },
  { step: "05", name: "AI / ML" },
  { step: "06", name: "CACHE" },
  { step: "07", name: "DATABASE" },
  { step: "08", name: "INFRA" },
];

export const Hero: React.FC = () => {
  const [specIndex, setSpecIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const specInterval = setInterval(() => {
      setSpecIndex((prev) => (prev + 1) % SPECIALIZATIONS.length);
    }, 2400);

    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ARCHITECTURE_FLOW.length);
    }, 1200);

    return () => {
      clearInterval(specInterval);
      clearInterval(stepInterval);
    };
  }, []);

  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-surface-400">
      {/* Background Interactive Topology */}
      <HeroCanvas />

      {/* Atmospheric Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-cyan/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[400px] h-[300px] bg-brand-purple/10 blur-[130px] pointer-events-none" />

      {/* Top Status & Telemetry Header */}
      <div className="relative max-w-7xl mx-auto w-full flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <StatusIndicator
            status="online"
            label="MRJ SYSTEMS // ONLINE"
            sublabel="BUILD • DEPLOY • SCALE"
          />
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-slate-400 bg-surface-200/60 border border-white/5 px-3 py-1 rounded-full backdrop-blur-sm">
          <Terminal className="w-3 h-3 text-brand-cyan" />
          <span>SYS_ARCH // PRODUCTION_READY</span>
        </div>
      </div>

      {/* Central Hero Typography */}
      <div className="relative max-w-7xl mx-auto w-full flex flex-col items-start justify-center my-auto py-12 z-10">
        {/* Brand Tagline */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-xs text-brand-cyan tracking-widest uppercase mb-6 backdrop-blur-sm">
          <Cpu className="w-3.5 h-3.5 animate-pulse" />
          <span>MRJ ENTERPRISES • FOUNDED BY RAHUL</span>
        </div>

        {/* Massive Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white uppercase font-sans leading-[1.05]">
          WE ENGINEER
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
            DIGITAL SYSTEMS.
          </span>
        </h1>

        {/* Dynamic Rotating Specialization Badge */}
        <div className="flex items-center gap-3 mt-6 mb-8 font-mono">
          <span className="text-xs sm:text-sm text-slate-400 uppercase tracking-widest">
            ENGINEERING:
          </span>
          <div className="relative inline-flex h-8 items-center px-3.5 rounded-lg bg-surface-100/90 border border-brand-cyan/40 shadow-glow-cyan text-brand-cyan text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300">
            <span key={specIndex} className="animate-fadeIn">
              {SPECIALIZATIONS[specIndex]}
            </span>
          </div>
        </div>

        {/* Subtitle Positioning Statement */}
        <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed font-normal mb-10">
          Full-stack software, AI systems, SaaS platforms, mobile products, streaming infrastructure, and automation — engineered from architecture to deployment.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="cyan-glow"
            size="lg"
            icon={<ArrowUpRight className="w-4 h-4" />}
            onClick={() => handleScrollTo("work")}
          >
            EXPLORE OUR SYSTEMS
          </Button>

          <Button
            variant="secondary"
            size="lg"
            icon={<ChevronRight className="w-4 h-4" />}
            onClick={() => handleScrollTo("contact")}
          >
            BUILD WITH MRJ
          </Button>
        </div>
      </div>

      {/* Abstract Full-Stack Architecture Pipeline Stream */}
      <div className="relative max-w-7xl mx-auto w-full pt-8 border-t border-white/[0.07] z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Layers className="w-3.5 h-3.5 text-brand-purple" />
            <span className="text-white font-semibold">DISTRIBUTED TOPOLOGY:</span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-wrap w-full md:w-auto">
            {ARCHITECTURE_FLOW.map((node, idx) => {
              const isCurrent = idx === activeStep;
              return (
                <React.Fragment key={node.step}>
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded font-mono text-[11px] transition-all duration-300 ${
                      isCurrent
                        ? "bg-brand-cyan/20 border border-brand-cyan text-brand-cyan shadow-[0_0_10px_rgba(0,240,255,0.4)] scale-105"
                        : "bg-surface-200/50 border border-white/5 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span className="text-[9px] opacity-60">{node.step}</span>
                    <span className="font-semibold">{node.name}</span>
                  </div>
                  {idx < ARCHITECTURE_FLOW.length - 1 && (
                    <span className="text-slate-400 text-xs hidden sm:inline">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleScrollTo("what-we-build")}
            className="hidden lg:flex items-center gap-1 font-mono text-xs text-slate-400 hover:text-brand-cyan transition-colors"
            aria-label="Scroll to What We Build"
          >
            <span>SCROLL</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};
