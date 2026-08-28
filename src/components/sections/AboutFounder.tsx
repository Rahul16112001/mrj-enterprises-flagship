import React from "react";
import { Github, Linkedin, Mail, MessageSquare, ExternalLink, Cpu, Terminal, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { FOUNDER_MILESTONES } from "@/data/founder";

export const AboutFounder: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Subtle Ambience */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-cyan/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="FOUNDER & ARCHITECT"
          badgeVariant="cyan"
          title="ENGINEERING LEADERSHIP"
          subtitle="MRJ Enterprises is founded and led by Rahul — a systems architect and software engineer focused on building complex digital platforms, intelligent applications, and scalable backend infrastructure."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Column: Founder Profile Card & Verified Disciplines */}
          <div className="lg:col-span-5 space-y-6">
            <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10">
              <div className="flex items-center gap-4 pb-6 border-b border-white/[0.08]">
                <div className="w-16 h-16 rounded-2xl bg-surface-200 border border-brand-cyan/40 flex items-center justify-center text-white shadow-glow-cyan">
                  <span className="font-mono text-2xl font-bold text-brand-cyan">R</span>
                </div>
                <div>
                  <h3 className="font-mono text-2xl font-bold text-white">
                    RAHUL
                  </h3>
                  <p className="font-mono text-xs text-brand-cyan mt-0.5">
                    Founder • Software Engineer • Systems Architect
                  </p>
                </div>
              </div>

              <div className="py-6 border-b border-white/[0.08]">
                <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block mb-3">
                  PRIMARY ENGINEERING DISCIPLINES
                </span>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs text-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>Full-Stack Systems</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
                    <span>AI & ML Pipelines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald" />
                    <span>Android Native (Kotlin)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-amber" />
                    <span>Multi-CDN Streaming</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>Distributed SaaS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
                    <span>Messaging Automation</span>
                  </div>
                </div>
              </div>

              {/* Direct Verified Links */}
              <div className="pt-6 space-y-2.5 font-mono text-xs">
                <span className="text-slate-400 uppercase text-[10px] block mb-2">
                  VERIFIED DIRECT CHANNELS
                </span>

                <a
                  href="https://github.com/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-200 border border-white/5 text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    github.com/rahul16112001
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href="https://linkedin.com/in/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-200 border border-white/5 text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4" />
                    linkedin.com/in/rahul16112001
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href="https://wa.me/919220521526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-200 border border-white/5 text-slate-300 hover:text-brand-emerald hover:border-brand-emerald/30 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-brand-emerald" />
                    WhatsApp: +91 9220521526
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href="mailto:mrjenterprises@gmail.com"
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-200 border border-white/5 text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    mrjenterprises@gmail.com
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </GlassPanel>
          </div>

          {/* Right Column: Visual Timeline of Systems Built */}
          <div className="lg:col-span-7">
            <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10">
              <span className="font-mono text-xs text-slate-400 uppercase tracking-widest block mb-6">
                SYSTEMS & ENGINEERING MILESTONES
              </span>

              <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                {FOUNDER_MILESTONES.map((milestone, idx) => (
                  <div key={idx} className="relative pl-8 space-y-1.5 group">
                    {/* Timeline Node */}
                    <div className="absolute left-1.5 top-1.5 w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-surface-300 border-2 border-brand-cyan group-hover:bg-brand-cyan group-hover:shadow-[0_0_10px_rgba(0,240,255,0.6)] transition-all" />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-brand-cyan font-bold">
                        {milestone.project}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 px-2 py-0.5 rounded bg-surface-200 border border-white/5">
                        {milestone.period}
                      </span>
                    </div>

                    <h4 className="font-mono text-base font-bold text-white">
                      {milestone.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {milestone.description}
                    </p>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};
