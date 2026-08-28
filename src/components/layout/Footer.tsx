import React from "react";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-surface-200 border-t border-black/[0.08] dark:border-white/[0.08] pt-16 pb-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo flex items-center justify-center text-white font-bold text-sm">
                M
              </div>
              <span className="text-base font-bold tracking-tight text-foreground font-sans">
                MRJ ENTERPRISES
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              We design and build digital products, custom software, mobile apps, SaaS platforms, and AI integrations that help businesses grow, operate, and scale.
            </p>
          </div>

          {/* Services Links */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground block">
              SERVICES
            </span>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><a href="#services" className="hover:text-foreground transition-colors">Website Development</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Web Applications</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Mobile App Development</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">SaaS Platforms</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">AI & Automation Bots</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Custom Software</a></li>
            </ul>
          </div>

          {/* Solutions & Work Links */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground block">
              PORTFOLIO & SOLUTIONS
            </span>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><a href="#work" className="hover:text-foreground transition-colors">Ozzie Vault (Streaming)</a></li>
              <li><a href="#work" className="hover:text-foreground transition-colors">MRJ Music (AI Audio)</a></li>
              <li><a href="#work" className="hover:text-foreground transition-colors">QFlow (Commerce SaaS)</a></li>
              <li><a href="#engineering-in-action" className="hover:text-foreground transition-colors">Engineering in Action</a></li>
              <li><a href="#process" className="hover:text-foreground transition-colors">Our 7-Step Process</a></li>
              <li><a href="#about" className="hover:text-foreground transition-colors">About Founder</a></li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground block">
              DIRECT CHANNELS
            </span>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="https://github.com/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub (@rahul16112001)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919220521526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-brand-emerald" />
                  <span>WhatsApp (+91 9220521526)</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:mrjenterprises@gmail.com"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>mrjenterprises@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 MRJ Enterprises. Founder: Rahul. All rights reserved.
          </div>
          <div className="font-medium text-slate-600 dark:text-slate-400">
            Digital products. Software. AI. Automation.
          </div>
        </div>
      </div>
    </footer>
  );
};
