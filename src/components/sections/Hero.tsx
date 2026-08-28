"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Globe, Smartphone, Layers, Bot, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const Hero: React.FC = () => {
  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-surface-400">
      {/* Soft Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-blue/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-brand-indigo/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Core Positioning Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Studio Badge */}
          <Badge variant="blue" dot className="mb-6">
            SOFTWARE DEVELOPMENT COMPANY
          </Badge>

          {/* Massive Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] font-sans">
            WE BUILD DIGITAL
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
              PRODUCTS FOR
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-indigo">
              BUSINESS.
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed font-normal">
            From marketing websites and web applications to native mobile apps, SaaS platforms, AI systems and custom software — we design, build and deploy technology around your business.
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
              icon={<ArrowUpRight className="w-4 h-4 text-slate-400" />}
              onClick={() => handleScrollTo("work")}
            >
              VIEW OUR WORK
            </Button>
          </div>

          {/* Capabilities Line */}
          <div className="mt-12 pt-8 border-t border-white/[0.08] w-full">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 block mb-3">
              WHAT WE BUILD
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-slate-300">
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Globe className="w-3.5 h-3.5 text-brand-blue" />
                Websites & Web Apps
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Smartphone className="w-3.5 h-3.5 text-brand-purple" />
                Mobile Apps
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Layers className="w-3.5 h-3.5 text-brand-cyan" />
                SaaS Platforms
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Bot className="w-3.5 h-3.5 text-brand-emerald" />
                AI & Automation
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Product Studio Composition Visual */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-md">
            {/* Main Central Product Dashboard Window */}
            <div className="rounded-2xl bg-surface-200 border border-white/15 p-5 shadow-card relative z-10 backdrop-blur-xl">
              {/* Window Controls */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 bg-surface-300 px-2.5 py-0.5 rounded-full border border-white/5">
                  app.client-platform.com
                </span>
              </div>

              {/* Dashboard Content Mockup */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Monthly Active Volume</span>
                    <span className="text-xl font-bold text-white">$148,920</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-emerald bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                    <TrendingUp className="w-3.5 h-3.5" />
                    +24.8%
                  </span>
                </div>

                {/* Simulated Chart Bars */}
                <div className="flex items-end gap-2 h-20 pt-2 border-b border-white/5">
                  {[45, 60, 75, 50, 85, 65, 95, 80, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-brand-blue/30 to-brand-blue rounded-t-sm"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                {/* Key Status Tags */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-xl bg-surface-300 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Live Orders</span>
                    <span className="text-xs font-bold text-white">1,420 Completed</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-surface-300 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">System Uptime</span>
                    <span className="text-xs font-bold text-brand-emerald">99.98% Healthy</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Mobile App Preview Card */}
            <div className="absolute -bottom-8 -left-6 sm:-left-10 w-52 rounded-2xl bg-surface-100 border border-white/20 p-4 shadow-card-hover z-20 backdrop-blur-xl animate-fadeIn">
              <div className="flex items-center gap-2 mb-2.5">
                <div className="w-7 h-7 rounded-lg bg-brand-purple/20 border border-brand-purple/40 flex items-center justify-center text-brand-purple">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Mobile App</span>
                  <span className="text-[10px] text-slate-400">iOS & Android</span>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-surface-300 text-[11px] text-slate-300 flex items-center justify-between">
                <span>Push Sync</span>
                <span className="text-brand-emerald font-semibold">Active</span>
              </div>
            </div>

            {/* Floating AI Assistant Snippet */}
            <div className="absolute -top-6 -right-4 sm:-right-8 w-56 rounded-2xl bg-surface-100 border border-white/20 p-4 shadow-card-hover z-20 backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-md bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center text-brand-blue">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-white">AI Automation</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                "Order received on WhatsApp → auto synced to kitchen display."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
