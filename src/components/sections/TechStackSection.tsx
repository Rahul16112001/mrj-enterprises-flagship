import React from "react";
import { Code2, Server, Database, Smartphone, Brain, Cloud, Terminal, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TECH_ITEMS = [
  { name: "React / Next.js", category: "Frontend Framework", desc: "Fast, SEO-optimized web applications and hybrid SSR/SSG portals." },
  { name: "TypeScript", category: "Type Safety", desc: "Strict type safety across API contracts, UI state, and backend services." },
  { name: "Node.js & Express", category: "Backend Services", desc: "Asynchronous, high-throughput microservices and real-time APIs." },
  { name: "Python & FastAPI", category: "AI & Data Engines", desc: "High-performance inference backends, data extraction, and ML pipelines." },
  { name: "PostgreSQL & Prisma", category: "Relational Database", desc: "ACID-compliant relational data modeling with complex queries and migrations." },
  { name: "Redis", category: "In-Memory Caching", desc: "Sub-millisecond session caching, rate limiting, and Pub/Sub event messaging." },
  { name: "Kotlin & Android SDK", category: "Native Mobile", desc: "Polished Android apps with ExoPlayer audio core and Room DB local sync." },
  { name: "WebSockets & Webhooks", category: "Real-Time Bus", desc: "Instant bidirectional messaging, live merchant notifications, and bot hooks." },
  { name: "AI & NLP Models", category: "Machine Intelligence", desc: "Intent classification, acoustic signal analysis, and recommendation engines." },
  { name: "Multi-CDN & Cloud", category: "Infrastructure", desc: "Global edge distribution, automated failovers, and containerized deployments." },
  { name: "Tailwind CSS", category: "Modern Styling", desc: "Custom design systems with accessible responsive layouts." },
  { name: "REST & GraphQL APIs", category: "API Architecture", desc: "Secure, versioned endpoints with strict OpenAPI documentation." },
];

export const TechStackSection: React.FC = () => {
  return (
    <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-surface-300/40 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="TECH STACK"
          badgeVariant="blue"
          title="BUILT WITH MODERN TECHNOLOGY."
          subtitle="We select battle-tested, high-performance tools that guarantee fast load times, rock-solid security, and effortless maintainability."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12">
          {TECH_ITEMS.map((tech, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-surface-200/90 border border-white/[0.08] hover:border-brand-blue/30 transition-all"
            >
              <span className="text-[10px] font-mono font-bold text-brand-blue uppercase tracking-wider block mb-1">
                {tech.category}
              </span>
              <h4 className="text-base font-bold text-white font-sans mb-1.5">
                {tech.name}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {tech.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
