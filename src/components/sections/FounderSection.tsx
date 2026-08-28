import React from "react";
import { Github, Linkedin, Mail, MessageSquare, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const FounderSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="FOUNDER-LED"
          badgeVariant="blue"
          title="BUILT BY PEOPLE WHO CARE ABOUT THE PRODUCT."
          subtitle="Businesses shouldn't have to choose between beautiful design and strong engineering. We build both."
        />

        <div className="rounded-3xl p-8 sm:p-12 bg-surface-100 border border-black/10 dark:border-white/[0.08] shadow-card mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Founder Summary */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-brand-blue via-brand-indigo to-brand-purple flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                R
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground font-sans">
                  RAHUL
                </h3>
                <p className="text-sm font-semibold text-brand-blue mt-0.5">
                  Founder & Lead Software Engineer
                </p>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
                Full-stack software engineer specializing in scalable web applications, native Android development, SaaS platforms, and AI automation.
              </p>

              {/* Direct Links */}
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href="https://github.com/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-foreground transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="https://linkedin.com/in/rahul16112001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-foreground transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href="https://wa.me/919220521526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-emerald transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>

                <a
                  href="mailto:mrjenterprises@gmail.com"
                  className="p-2.5 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-blue transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right: Story & Philosophy */}
            <div className="lg:col-span-8 space-y-6 lg:border-l lg:border-black/10 lg:dark:border-white/10 lg:pl-10">
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <p className="text-foreground font-semibold text-lg leading-snug">
                  "When companies hire an agency, they often get caught between slow development agencies using bloated templates or freelance teams that lack architecture depth. We started MRJ Enterprises to offer a better way."
                </p>

                <p>
                  At MRJ Enterprises, every digital product is engineered with care — from the user interface down to database indexes and cloud deployment. Whether you are a startup launching your initial MVP or an established business digitizing your operations, we provide the dedicated technical expertise to build it right the first time.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-black/5 dark:border-white/[0.08]">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Direct founder communication</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Transparent fixed-scope sprints</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>100% code & IP ownership</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Continuous post-launch support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
