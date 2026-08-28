"use client";

import React, { useEffect } from "react";
import { X, ExternalLink, ShieldCheck, Cpu, Database, Layers, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { CaseStudy } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  study,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-surface-400/90 backdrop-blur-2xl overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl my-8 bg-surface-200 border border-white/20 rounded-2xl shadow-2xl overflow-hidden text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Command Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-surface-100/95 border-b border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
            <span className="font-mono text-xs font-bold text-slate-300 tracking-wider">
              SYSTEM ARCHITECTURE SPECIFICATION // {study.title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan font-mono text-xs hover:bg-brand-cyan/20 transition-colors"
              >
                <span>VISIT LIVE SYSTEM</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close Case Study Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Container */}
        <div className="p-6 sm:p-8 md:p-10 space-y-10 max-h-[80vh] overflow-y-auto">
          {/* Main Title & Tagline */}
          <div>
            <Badge variant="cyan" dot className="mb-3">
              {study.category}
            </Badge>
            <h2 id="case-study-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-mono tracking-tight">
              {study.title}
            </h2>
            <p className="text-lg text-brand-cyan font-mono mt-1">
              {study.tagline}
            </p>
          </div>

          {/* Problem vs Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-surface-300 border border-rose-500/20">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-rose-400 block mb-2">
                THE PROBLEM
              </span>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {study.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-300 border border-brand-emerald/20">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-emerald block mb-2">
                THE ENGINEERED SOLUTION
              </span>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {study.solution}
              </p>
            </div>
          </div>

          {/* Architecture Pipeline Breakdown */}
          <div>
            <div className="flex items-center gap-2 mb-4 font-mono text-sm text-white font-bold uppercase tracking-wider">
              <Layers className="w-4 h-4 text-brand-purple" />
              <span>END-TO-END ARCHITECTURAL FLOW</span>
            </div>

            <div className="space-y-3">
              {study.architectureDiagram.steps.map((step, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-surface-100 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-brand-cyan/40 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 shrink-0 mt-0.5">
                      {step.layer}
                    </span>
                    <div>
                      <h4 className="font-mono text-sm font-bold text-white">
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-brand-purple bg-surface-300 px-2.5 py-1 rounded border border-white/5 shrink-0 self-start sm:self-center">
                    {step.tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Highlights */}
          <div>
            <div className="flex items-center gap-2 mb-4 font-mono text-sm text-white font-bold uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-brand-cyan" />
              <span>TECHNICAL & ENGINEERING HIGHLIGHTS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {study.engineeringHighlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-100/50 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-300">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Matrix */}
          <div>
            <div className="flex items-center gap-2 mb-4 font-mono text-sm text-white font-bold uppercase tracking-wider">
              <Database className="w-4 h-4 text-brand-emerald" />
              <span>VERIFIED PRODUCTION STACK</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {study.techStack.map((stack, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-surface-100 border border-white/10">
                  <span className="font-mono text-[11px] text-slate-400 uppercase tracking-widest block mb-2">
                    {stack.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.items.map((techItem, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-surface-300 border border-white/10 font-mono text-xs text-slate-300"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-mono text-xs text-slate-400">
              Need a similar architecture engineered for your product?
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={onClose}
              >
                CLOSE
              </Button>
              {study.liveUrl ? (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-surface-400 font-mono text-xs font-bold hover:bg-slate-200 transition-colors"
                >
                  <span>LAUNCH LIVE PRODUCT</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-cyan text-surface-400 font-mono text-xs font-bold hover:bg-cyan-300 transition-colors"
                >
                  <span>ENGINEER WITH MRJ</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
