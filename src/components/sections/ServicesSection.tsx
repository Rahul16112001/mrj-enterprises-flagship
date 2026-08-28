"use client";

import React from "react";
import { Globe, LayoutDashboard, Smartphone, Layers, BrainCircuit, Bot, Cpu, Palette, ArrowRight, CheckCircle2, UserCheck } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Layers,
  BrainCircuit,
  Bot,
  Cpu,
  Palette,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="OUR SERVICES"
          badgeVariant="blue"
          title="EVERYTHING YOU NEED TO BUILD YOUR PRODUCT."
          subtitle="Comprehensive design and software engineering services focused on business outcomes: converting visitors, automating workflows, and scaling reliability."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {SERVICES_DATA.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Globe;

            return (
              <div
                key={service.id}
                className="group rounded-3xl p-8 sm:p-10 bg-surface-100 border border-black/10 dark:border-white/[0.08] hover:border-brand-blue/40 transition-all duration-300 shadow-card flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-black/5 dark:border-white/[0.08] mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-surface-200 border border-black/5 dark:border-white/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                          SERVICE {service.number}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground font-sans">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Tagline & What it is */}
                  <div className="space-y-3 mb-6">
                    <p className="text-sm font-semibold text-brand-blue">
                      {service.tagline}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {service.whatItIs}
                    </p>
                  </div>

                  {/* What We Build */}
                  <div className="py-4 border-t border-b border-black/5 dark:border-white/[0.06] my-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-3">
                      WHAT WE BUILD:
                    </span>
                    <ul className="space-y-2">
                      {service.whatWeBuild.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Who it is for */}
                  <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 bg-surface-200 p-3.5 rounded-xl border border-black/5 dark:border-white/5">
                    <UserCheck className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-foreground block mb-0.5">WHO IT'S FOR:</span>
                      <span>{service.whoItIsFor}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-6 mt-8 border-t border-black/5 dark:border-white/[0.08] flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-mono">
                    CUSTOM SCOPE AVAILABLE
                  </span>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground group-hover:text-brand-blue transition-colors"
                  >
                    <span>DISCUSS THIS SERVICE</span>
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
