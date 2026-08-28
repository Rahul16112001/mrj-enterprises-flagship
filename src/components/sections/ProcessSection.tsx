"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { PROCESS_DATA, ProcessStep } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<ProcessStep>(PROCESS_DATA[0]);

  return (
    <section id="process" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="OUR PROCESS"
          badgeVariant="blue"
          title="FROM IDEA TO LAUNCH."
          subtitle="A structured, transparent engineering process ensuring your software product is built on time, within budget, and to the highest technical standards."
        />

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 my-12">
          {PROCESS_DATA.map((step) => {
            const isActive = activeStep.number === step.number;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(step)}
                className={cn(
                  "p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between h-28",
                  isActive
                    ? "bg-surface-100 border-brand-blue shadow-card text-white"
                    : "bg-surface-200/60 border-white/[0.06] text-slate-400 hover:bg-surface-100 hover:text-slate-200"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-xs font-mono font-bold px-2 py-0.5 rounded-md",
                      isActive ? "bg-brand-blue text-white" : "bg-surface-300 text-slate-400"
                    )}
                  >
                    {step.number}
                  </span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-brand-blue" />}
                </div>

                <span className="text-sm font-bold tracking-tight">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card */}
        <div className="rounded-3xl p-8 sm:p-12 bg-surface-200/90 border border-white/[0.08] shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
                  STEP {activeStep.number}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-sans">
                  {activeStep.title} — {activeStep.tagline}
                </h3>
              </div>

              <p className="text-base text-slate-300 leading-relaxed pt-2">
                {activeStep.description}
              </p>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-surface-300 border border-white/10 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                KEY ACTIVITIES & DELIVERABLES:
              </span>
              {activeStep.activities.map((act, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
