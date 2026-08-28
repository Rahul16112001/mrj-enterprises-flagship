"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, Send, Terminal, CheckCircle2, ArrowUpRight, Sparkles, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const PROJECT_TYPES = [
  "SaaS Platform",
  "AI / ML System",
  "Mobile App (Android)",
  "Web Application",
  "Automation & Bots",
  "Streaming Infrastructure",
  "Custom Software",
];

const STAGES = [
  "New Concept / Idea",
  "Prototype / MVP",
  "Existing Product",
  "Scaling Infrastructure",
  "System Rebuild",
];

const SCOPES = [
  "Full-Stack Development",
  "Architecture & Design",
  "AI / NLP Integration",
  "Backend & APIs",
  "Mobile Engineering",
  "Multi-CDN Streaming",
];

const BUDGET_TIERS = [
  "$3k – $8k",
  "$8k – $20k",
  "$20k – $50k+",
  "Enterprise / Retainer",
];

export const ContactSection: React.FC = () => {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [stage, setStage] = useState(STAGES[0]);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([SCOPES[0]]);
  const [budget, setBudget] = useState(BUDGET_TIERS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.filter((s) => s !== scope)
        : [...prev, scope]
    );
  };

  const constructWhatsAppUrl = () => {
    const text = `Hi Rahul, I'm reaching out from MRJ Enterprises flagship.
Name: ${name || "Potential Partner"}
Company: ${company || "N/A"}
Email: ${email || "N/A"}
Project Type: ${projectType}
Current Stage: ${stage}
Scope Needs: ${selectedScopes.join(", ")}
Budget: ${budget}
Project Brief: ${message || "I want to discuss engineering a complex digital system."}`;
    return `https://wa.me/919220521526?text=${encodeURIComponent(text)}`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const mailtoSubject = encodeURIComponent(`[MRJ Systems Inquiry] ${projectType} - ${name || "Client"}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nProject Type: ${projectType}\nStage: ${stage}\nScope Needs: ${selectedScopes.join(", ")}\nBudget: ${budget}\n\nProject Brief:\n${message}`
    );

    window.location.href = `mailto:mrjenterprises@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Radial Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-cyan/5 blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="INITIATE PROJECT"
          badgeVariant="cyan"
          title="HAVE A COMPLEX PROBLEM? LET'S ENGINEER THE SOLUTION."
          subtitle="Direct access to systems engineering leadership. Configure your technical requirements below to dispatch an inquiry or start an instant conversation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Column: Interactive Engineering Inquiry Terminal */}
          <div className="lg:col-span-8">
            <GlassPanel variant="solid" className="p-6 sm:p-8 md:p-10 bg-surface-100/95 border-white/15 shadow-glass">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-brand-emerald/20 border border-brand-emerald text-brand-emerald flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-mono text-2xl font-bold text-white">
                    INQUIRY DISPATCHED
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto font-sans">
                    Your project parameters have been formatted and prepared. For immediate technical review, you can also connect directly on WhatsApp.
                  </p>
                  <div className="pt-4">
                    <a
                      href={constructWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-emerald text-surface-400 font-mono text-xs font-bold hover:bg-emerald-400 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>CONTINUE ON WHATSAPP (+91 9220521526)</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-8">
                  {/* Step 1: Project Type */}
                  <div>
                    <span className="font-mono text-xs text-brand-cyan uppercase tracking-wider block mb-3">
                      01 // WHAT ARE YOU BUILDING?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-all border ${
                            projectType === type
                              ? "bg-brand-cyan/20 border-brand-cyan text-brand-cyan font-bold"
                              : "bg-surface-200 border-white/5 text-slate-300 hover:text-white hover:bg-surface-50"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Stage & Scope */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <span className="font-mono text-xs text-brand-purple uppercase tracking-wider block mb-3">
                        02 // CURRENT STAGE
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {STAGES.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setStage(s)}
                            className={`px-3 py-1.5 rounded-lg font-mono text-[11px] transition-all border ${
                              stage === s
                                ? "bg-brand-purple/20 border-brand-purple text-brand-purple font-bold"
                                : "bg-surface-200 border-white/5 text-slate-300 hover:text-white"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-xs text-brand-emerald uppercase tracking-wider block mb-3">
                        03 // ESTIMATED BUDGET
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {BUDGET_TIERS.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBudget(b)}
                            className={`px-3 py-1.5 rounded-lg font-mono text-[11px] transition-all border ${
                              budget === b
                                ? "bg-brand-emerald/20 border-brand-emerald text-brand-emerald font-bold"
                                : "bg-surface-200 border-white/5 text-slate-300 hover:text-white"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Required Engineering Needs */}
                  <div>
                    <span className="font-mono text-xs text-slate-300 uppercase tracking-wider block mb-3">
                      04 // REQUIRED ENGINEERING SCOPE (SELECT MULTIPLE)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SCOPES.map((scope) => {
                        const isSelected = selectedScopes.includes(scope);
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => toggleScope(scope)}
                            className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all border flex items-center gap-1.5 ${
                              isSelected
                                ? "bg-white/10 border-white/40 text-white font-bold"
                                : "bg-surface-200 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-brand-cyan" : "bg-slate-400"}`} />
                            <span>{scope}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Contact Inputs */}
                  <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                    <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block">
                      05 // YOUR DETAILS & SPECIFICATION
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="font-mono text-[11px] text-slate-400 block mb-1">
                          YOUR NAME *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Alex Miller"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-surface-200 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-brand-cyan"
                        />
                      </div>

                      <div>
                        <label className="font-mono text-[11px] text-slate-400 block mb-1">
                          WORK EMAIL *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-surface-200 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-brand-cyan"
                        />
                      </div>

                      <div>
                        <label className="font-mono text-[11px] text-slate-400 block mb-1">
                          COMPANY / ORG
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Acme Tech"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-surface-200 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-brand-cyan"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-mono text-[11px] text-slate-400 block mb-1">
                        PROJECT BRIEF / ARCHITECTURAL CHALLENGE
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe the problem, target scale, key integrations, or specific deadlines..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-surface-200 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-brand-cyan resize-none"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                    <div className="flex items-center gap-2 text-slate-400 font-mono text-xs">
                      <ShieldCheck className="w-4 h-4 text-brand-emerald" />
                      <span>Zero spam. Direct engineer response within 24h.</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={constructWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-lg bg-brand-emerald/10 border border-brand-emerald/40 text-brand-emerald font-mono text-xs font-bold hover:bg-brand-emerald/20 flex items-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>CHAT ON WHATSAPP</span>
                      </a>

                      <Button
                        type="submit"
                        variant="cyan-glow"
                        size="md"
                        icon={<ArrowUpRight className="w-4 h-4" />}
                      >
                        SUBMIT INQUIRY
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </GlassPanel>
          </div>

          {/* Right Column: Direct Engineering Channels & SLA */}
          <div className="lg:col-span-4 space-y-6">
            <GlassPanel variant="solid" className="p-6 bg-surface-100/90 border-white/10">
              <span className="font-mono text-xs text-slate-400 uppercase tracking-widest block mb-4">
                DIRECT CHANNELS
              </span>

              <div className="space-y-3 font-mono text-xs">
                <a
                  href="mailto:mrjenterprises@gmail.com"
                  className="p-3.5 rounded-xl bg-surface-200 border border-white/5 hover:border-brand-cyan/40 flex items-center justify-between text-slate-200 hover:text-white transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-brand-cyan" />
                    <span>mrjenterprises@gmail.com</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href="https://wa.me/919220521526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-surface-200 border border-white/5 hover:border-brand-emerald/40 flex items-center justify-between text-slate-200 hover:text-white transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <MessageSquare className="w-4 h-4 text-brand-emerald" />
                    <span>+91 9220521526</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>

              <div className="pt-6 border-t border-white/[0.08] mt-6 space-y-3">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                  ENGAGEMENT COMMITMENT
                </span>
                <div className="space-y-2 text-xs text-slate-300 font-sans leading-relaxed">
                  <p>
                    • Direct communication with Rahul (no account manager overhead).
                  </p>
                  <p>
                    • Transparent architectural roadmaps and fixed sprint scopes.
                  </p>
                  <p>
                    • Full intellectual property and repository ownership upon delivery.
                  </p>
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};
