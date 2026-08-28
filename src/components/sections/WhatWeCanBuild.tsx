"use client";

import React from "react";
import { Globe, LayoutDashboard, Smartphone, Layers, BrainCircuit, Bot, Cpu, ShoppingBag, ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import { CAPABILITIES_DATA, CapabilityCard } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Layers,
  BrainCircuit,
  Bot,
  Cpu,
  ShoppingBag,
};

const renderPreviewMockup = (type: CapabilityCard["previewType"]) => {
  switch (type) {
    case "website":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 space-y-2">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-rose-500/80" />
            <div className="w-2 h-2 rounded-full bg-amber-500/80" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-[9px] font-mono text-slate-500">company.com</span>
          </div>
          <div className="p-2 rounded bg-surface-100 space-y-1">
            <div className="w-20 h-2 bg-brand-blue/50 rounded" />
            <div className="w-32 h-1.5 bg-slate-400/30 rounded" />
          </div>
        </div>
      );
    case "web-app":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold text-foreground">Analytics Console</span>
            <span className="text-brand-emerald font-bold">+24%</span>
          </div>
          <div className="flex items-end gap-1 h-8 pt-1 border-t border-black/5 dark:border-white/5">
            {[40, 70, 55, 90, 65, 100].map((h, i) => (
              <div key={i} className="flex-1 bg-brand-blue rounded-t-sm" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case "mobile":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-purple/20 text-brand-purple flex items-center justify-center font-bold text-xs">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-foreground block">Mobile App</span>
              <span className="text-[9px] text-slate-500">Android & iOS</span>
            </div>
          </div>
          <span className="text-[9px] font-mono text-brand-emerald bg-emerald-500/10 px-1.5 py-0.5 rounded">60 FPS</span>
        </div>
      );
    case "saas":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 flex items-center justify-between">
          <div>
            <span className="text-[9px] text-slate-500 uppercase font-mono block">PRO TIER</span>
            <span className="text-sm font-bold text-foreground">$49/mo</span>
          </div>
          <span className="text-[10px] font-semibold text-brand-blue bg-blue-500/10 px-2 py-0.5 rounded-full">Stripe Active</span>
        </div>
      );
    case "ai":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 space-y-1.5 text-[10px]">
          <div className="flex items-center gap-1.5 text-brand-blue font-bold">
            <Sparkles className="w-3 h-3" />
            <span>AI Inference Engine</span>
          </div>
          <p className="text-slate-600 dark:text-slate-300 bg-surface-100 p-1.5 rounded text-[10px] leading-snug">
            "Intent classified with 98.4% precision."
          </p>
        </div>
      );
    case "automation":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 flex items-center justify-between text-[10px] font-mono">
          <span className="text-brand-emerald font-bold">WhatsApp Bot</span>
          <span>→</span>
          <span className="text-foreground">Kitchen Display</span>
        </div>
      );
    case "custom":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 font-mono text-[10px] text-slate-600 dark:text-slate-300 space-y-1">
          <div className="flex justify-between text-brand-purple font-bold">
            <span>POST /api/v2/stream</span>
            <span>200 OK</span>
          </div>
          <span className="text-slate-500 block text-[9px]">PostgreSQL • Multi-CDN Egress</span>
        </div>
      );
    case "ecommerce":
      return (
        <div className="rounded-xl bg-surface-300 border border-black/5 dark:border-white/10 p-3 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-foreground block">Artisan Product</span>
            <span className="text-[10px] text-brand-blue font-mono font-semibold">$89.00</span>
          </div>
          <span className="text-[10px] font-semibold text-white bg-brand-blue px-2.5 py-1 rounded-lg">Buy Now</span>
        </div>
      );
    default:
      return null;
  }
};

export const WhatWeCanBuild: React.FC = () => {
  return (
    <section id="solutions" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="WHAT WE BUILD"
          badgeVariant="blue"
          title="WHAT CAN WE BUILD FOR YOU?"
          subtitle="Tell us your business vision. We have the engineering depth and design chops to take your product from concept to high-performance launch."
        />

        {/* 8 Grid Cards with Visual Miniature Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {CAPABILITIES_DATA.map((card) => {
            const Icon = ICON_MAP[card.iconName] || Globe;

            return (
              <div
                key={card.number}
                className="group relative rounded-3xl p-6 bg-surface-100 border border-black/10 dark:border-white/[0.08] hover:border-brand-blue/50 hover:shadow-card-hover transition-all duration-300 shadow-card flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/[0.08] mb-4">
                    <div className="w-10 h-10 rounded-xl bg-surface-200 border border-black/5 dark:border-white/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {card.number}
                    </span>
                  </div>

                  {/* Title & Badge */}
                  <div className="mb-2">
                    <span className="text-[10px] font-semibold text-brand-blue uppercase tracking-wider block mb-1">
                      {card.badge}
                    </span>
                    <h3 className="text-lg font-bold text-foreground font-sans">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {card.description}
                  </p>

                  {/* Miniature Product Preview Mockup */}
                  <div className="mb-4">
                    {renderPreviewMockup(card.previewType)}
                  </div>

                  {/* Feature Bullets */}
                  <div className="space-y-1.5 pt-3 border-t border-black/5 dark:border-white/5">
                    {card.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="w-3 h-3 text-brand-blue shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Link */}
                <div className="pt-4 mt-4 border-t border-black/5 dark:border-white/[0.08]">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground group-hover:text-brand-blue transition-colors"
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
