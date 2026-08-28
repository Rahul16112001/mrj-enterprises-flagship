"use client";

import React, { useEffect } from "react";
import { X, ExternalLink, ArrowRight } from "lucide-react";
import { CaseStudy } from "@/data/projects";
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
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/70 backdrop-blur-xl overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl my-8 bg-surface-100 border border-black/15 dark:border-white/15 rounded-3xl shadow-2xl overflow-hidden text-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-surface-100/95 border-b border-black/10 dark:border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Badge variant="blue" dot>
              {study.badge}
            </Badge>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">
              {study.title} // PRODUCT CASE STUDY
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-slate-500 hover:text-foreground transition-colors"
            aria-label="Close Case Study"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[75vh] overflow-y-auto">
          <div>
            <h3 id="modal-title" className="text-2xl sm:text-4xl font-bold text-foreground font-sans">
              {study.title}
            </h3>
            <p className="text-base text-brand-blue font-semibold mt-1">
              {study.tagline}
            </p>
          </div>

          {/* Problem vs What We Built */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-200 border border-black/5 dark:border-white/5 space-y-2">
              <span className="text-xs font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider block">
                THE CHALLENGE / PROBLEM
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {study.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-200 border border-black/5 dark:border-white/5 space-y-2">
              <span className="text-xs font-bold text-brand-blue uppercase tracking-wider block">
                WHAT WE ENGINEERED
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {study.whatWeBuilt}
              </p>
            </div>
          </div>

          {/* Key Capabilities */}
          <div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-3">
              KEY PRODUCT FEATURES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {study.keyFeatures.map((feat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-surface-200 border border-black/5 dark:border-white/5">
                  <h4 className="text-sm font-bold text-foreground mb-1">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Pipeline Summary */}
          <div className="p-5 rounded-2xl bg-surface-200 border border-black/10 dark:border-white/10 space-y-2 font-mono">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-sans">
              ENGINEERED DATA FLOW PIPELINE
            </span>
            <p className="text-xs text-brand-blue">
              {study.architectureSummary}
            </p>
          </div>

          {/* Technology Stack */}
          <div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
              TECHNOLOGIES EMPLOYED
            </span>
            <div className="flex flex-wrap gap-2">
              {study.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-surface-200 border border-black/5 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              Need a similar product engineered for your business?
            </div>

            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" onClick={onClose}>
                CLOSE
              </Button>
              {study.liveUrl ? (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-blue text-white text-xs font-bold hover:bg-blue-600 transition-colors shadow-button"
                >
                  <span>LAUNCH LIVE PLATFORM</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-blue text-white text-xs font-bold hover:bg-blue-600 transition-colors"
                >
                  <span>START A PROJECT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
