import React from "react";
import { Globe, LayoutDashboard, Smartphone, Bot, Cpu, Sparkles, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SOLUTIONS_MAPPING = [
  {
    problem: "NEED A DIGITAL PRESENCE?",
    solution: "High-Performance Website",
    outcome: "Attract visitors, build authority, and rank high on search engines.",
    tech: "Next.js / SSR / SEO",
    icon: Globe,
  },
  {
    problem: "NEED A CUSTOMER PORTAL?",
    solution: "Scalable Web Application",
    outcome: "Provide clients with secure logins, real-time analytics, and self-service tools.",
    tech: "React / Node.js / PostgreSQL",
    icon: LayoutDashboard,
  },
  {
    problem: "NEED A MOBILE EXPERIENCE?",
    solution: "Native Mobile App",
    outcome: "Deliver fluid Android and cross-platform apps with offline storage and push notifications.",
    tech: "Kotlin / Android SDK / Room DB",
    icon: Smartphone,
  },
  {
    problem: "NEED TO AUTOMATE MANUAL WORK?",
    solution: "Business Automation Bots",
    outcome: "Automate customer chat orders on WhatsApp and sync orders straight to fulfillment.",
    tech: "WhatsApp API / Webhooks / Queues",
    icon: Bot,
  },
  {
    problem: "NEED YOUR OWN SOFTWARE?",
    solution: "Custom Software Platform",
    outcome: "Tailor-made backend logic and data pipelines designed around your company's workflows.",
    tech: "Custom APIs / Redis / Cloud",
    icon: Cpu,
  },
  {
    problem: "NEED AI INSIDE YOUR PRODUCT?",
    solution: "Intelligent AI Integration",
    outcome: "Automate query classification, recommendation feeds, and semantic search.",
    tech: "Python / NLP / Vectors",
    icon: Sparkles,
  },
];

export const BusinessSolutions: React.FC = () => {
  return (
    <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-surface-300/40 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="BUSINESS SOLUTIONS"
          badgeVariant="blue"
          title="SOFTWARE FOR THE WAY YOUR BUSINESS WORKS."
          subtitle="Every business faces different operational and growth bottlenecks. Here is how we map your core business needs to the right software solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {SOLUTIONS_MAPPING.map((item, idx) => {
            const Icon = item.icon;

            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-surface-100 border border-black/10 dark:border-white/[0.08] shadow-card hover:border-brand-blue/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/5 mb-4">
                    <span className="text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider">
                      {item.problem}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-surface-200 flex items-center justify-center text-brand-blue">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2 font-sans">
                    → {item.solution}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {item.outcome}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">
                    {item.tech}
                  </span>
                  <a
                    href="#contact"
                    className="text-xs font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
                  >
                    <span>Build this</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
