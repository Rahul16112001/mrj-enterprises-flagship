"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Globe, Smartphone, Layers, Bot, Sparkles, TrendingUp, Cpu, Server, Database, CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const BUILD_PIPELINE = [
  { label: "IDEA", status: "Validated" },
  { label: "DESIGN", status: "Figma UI/UX" },
  { label: "FRONTEND", status: "Next.js / Kotlin" },
  { label: "BACKEND", status: "Node.js / Python" },
  { label: "DATABASE", status: "PostgreSQL / Redis" },
  { label: "AI / LOGIC", status: "Inference Loop" },
  { label: "DEPLOY", status: "Edge Multi-CDN" },
  { label: "LIVE PRODUCT", status: "Production Active" },
];

export const Hero: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % BUILD_PIPELINE.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-surface-400">
      {/* Subtle Atmospheric Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-blue/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-brand-indigo/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Value Proposition & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Studio Badge */}
          <Badge variant="blue" dot className="mb-6">
            SOFTWARE DEVELOPMENT COMPANY
          </Badge>

          {/* Large Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.08] font-sans">
            WE BUILD DIGITAL
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-slate-600 dark:via-slate-200 to-slate-400">
              PRODUCTS FOR
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-indigo">
              BUSINESS.
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed font-normal">
            We design and build websites, web applications, mobile apps, SaaS platforms, AI systems and custom software that help businesses operate, grow and scale.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Button
              variant="blue"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={() => handleScrollTo("contact")}
            >
              START A PROJECT
            </Button>

            <Button
              variant="secondary"
              size="lg"
              icon={<ArrowUpRight className="w-4 h-4" />}
              onClick={() => handleScrollTo("work")}
            >
              VIEW OUR WORK
            </Button>
          </div>

          {/* Real-time Assembly Pipeline Ribbon */}
          <div className="mt-10 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] w-full">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="font-semibold uppercase tracking-wider">PRODUCT ENGINEERING PIPELINE</span>
              <span className="font-mono text-[11px] text-brand-blue">STAGE: {BUILD_PIPELINE[activeStage].label}</span>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
              {BUILD_PIPELINE.map((stage, idx) => {
                const isCurrent = idx === activeStage;
                return (
                  <div
                    key={stage.label}
                    className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono transition-all duration-300 ${
                      isCurrent
                        ? "bg-brand-blue text-white font-bold shadow-md scale-105"
                        : "bg-surface-200 border border-black/5 dark:border-white/5 text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    <span>{stage.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Product Studio Composition Visual */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-md">
            {/* Main Central Product Dashboard Window */}
            <div className="rounded-2xl bg-surface-100 border border-black/10 dark:border-white/15 p-5 shadow-card relative z-10 backdrop-blur-xl">
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-black/5 dark:border-white/10 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-surface-200 px-2.5 py-0.5 rounded-full border border-black/5 dark:border-white/5">
                  app.client-platform.com
                </span>
              </div>

              {/* Dashboard Content Mockup */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">Monthly Active Volume</span>
                    <span className="text-2xl font-bold text-foreground">$148,920</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-emerald bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    <TrendingUp className="w-3.5 h-3.5" />
                    +24.8%
                  </span>
                </div>

                {/* Simulated Chart Bars */}
                <div className="flex items-end gap-2 h-20 pt-2 border-b border-black/5 dark:border-white/5">
                  {[45, 60, 75, 50, 85, 65, 95, 80, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-brand-blue/30 to-brand-blue rounded-t-sm"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                {/* Key Status Metrics */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-xl bg-surface-200 border border-black/5 dark:border-white/5">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Live Orders</span>
                    <span className="text-xs font-bold text-foreground">1,420 Completed</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-surface-200 border border-black/5 dark:border-white/5">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">System Uptime</span>
                    <span className="text-xs font-bold text-brand-emerald">99.98% Healthy</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Mobile App Preview Card */}
            <div className="absolute -bottom-8 -left-6 sm:-left-10 w-52 rounded-2xl bg-surface-100 border border-black/10 dark:border-white/20 p-4 shadow-card-hover z-20 backdrop-blur-xl animate-fadeIn">
              <div className="flex items-center gap-2 mb-2.5">
                <div className="w-7 h-7 rounded-lg bg-brand-purple/20 border border-brand-purple/40 flex items-center justify-center text-brand-purple">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-foreground block">Mobile App</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">iOS & Android</span>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-surface-200 text-[11px] text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Offline Sync</span>
                <span className="text-brand-emerald font-semibold">Active</span>
              </div>
            </div>

            {/* Floating AI Automation Card */}
            <div className="absolute -top-6 -right-4 sm:-right-8 w-56 rounded-2xl bg-surface-100 border border-black/10 dark:border-white/20 p-4 shadow-card-hover z-20 backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-md bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center text-brand-blue">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-foreground">AI Automation</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                "Order received on WhatsApp → auto synced to kitchen display."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
