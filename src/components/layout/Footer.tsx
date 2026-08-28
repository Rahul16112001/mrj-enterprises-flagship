import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, MessageSquare, ArrowUpRight, Terminal, Shield, Server, Cpu } from "lucide-react";
import { StatusIndicator } from "@/components/ui/StatusIndicator";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-surface-300 border-t border-white/[0.08] pt-16 pb-12 overflow-hidden">
      {/* Subtle Background Grid & Glow */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-cyan/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/[0.08]">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-100 border border-white/20 flex items-center justify-center text-white">
                <span className="font-mono font-bold text-base text-brand-cyan">MRJ</span>
              </div>
              <div>
                <span className="font-mono text-sm font-bold tracking-widest text-white uppercase block">
                  MRJ ENTERPRISES
                </span>
                <span className="font-mono text-[10px] tracking-wider text-slate-400">
                  SYSTEMS ENGINEERING & ARCHITECTURE
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mt-2">
              We design and engineer complete technology systems across AI, SaaS, mobile applications, streaming infrastructure, and automation platforms.
            </p>

            <div className="mt-2">
              <StatusIndicator status="online" label="MRJ SYSTEMS // ONLINE" sublabel="CORE CLUSTER NOMINAL" />
            </div>
          </div>

          {/* Systems Navigation */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Server className="w-3.5 h-3.5 text-brand-cyan" />
              SYSTEMS
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs text-slate-400">
              <li>
                <a href="#work" className="hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                  Ozzie Vault <span className="text-[10px] text-slate-400 font-mono">[VOD Infra]</span>
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                  MRJ Music <span className="text-[10px] text-slate-400 font-mono">[Audio AI]</span>
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                  QFlow <span className="text-[10px] text-slate-400 font-mono">[Ordering SaaS]</span>
                </a>
              </li>
              <li>
                <a href="#lab" className="hover:text-brand-cyan transition-colors">
                  MRJ Systems Lab
                </a>
              </li>
            </ul>
          </div>

          {/* Architecture & Stack Navigation */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-brand-purple" />
              ENGINEERING
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs text-slate-400">
              <li>
                <a href="#architecture" className="hover:text-white transition-colors">
                  System Architecture
                </a>
              </li>
              <li>
                <a href="#tech" className="hover:text-white transition-colors">
                  Technology Constellation
                </a>
              </li>
              <li>
                <a href="#pipeline" className="hover:text-white transition-colors">
                  Idea → Production Pipeline
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-white transition-colors">
                  Engineering Philosophy
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Founder
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-brand-emerald" />
              CHANNELS
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs text-slate-400">
              <li>
                <a
                  href="https://github.com/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-cyan transition-colors inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-cyan transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919220521526?text=Hi%20Rahul%2C%20I%20reviewed%20MRJ%20Enterprises%20and%20would%20like%20to%20discuss%20a%20systems%20engineering%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-cyan transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-brand-emerald" />
                  <span>WhatsApp (+91)</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:mrjenterprises@gmail.com"
                  className="hover:text-brand-cyan transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Direct</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Engineering Creed */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>© 2026 MRJ ENTERPRISES.</span>
            <span>FOUNDER: RAHUL.</span>
            <span className="hidden md:inline">ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-400">
              BUILDING SYSTEMS, NOT JUST SOFTWARE.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
