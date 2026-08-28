import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { FlagshipOzzieVault } from "@/components/sections/FlagshipOzzieVault";
import { FlagshipMRJMusic } from "@/components/sections/FlagshipMRJMusic";
import { FlagshipQFlow } from "@/components/sections/FlagshipQFlow";
import { SystemsLab } from "@/components/sections/SystemsLab";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { TechConstellation } from "@/components/sections/TechConstellation";
import { PipelineSection } from "@/components/sections/PipelineSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { GitHubExplorer } from "@/components/sections/GitHubExplorer";
import { SystemTelemetry } from "@/components/sections/SystemTelemetry";
import { AboutFounder } from "@/components/sections/AboutFounder";
import { WhyMRJ } from "@/components/sections/WhyMRJ";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-400 text-slate-100 relative selection:bg-brand-cyan/20 selection:text-white">
      {/* Dynamic Sticky Header */}
      <Navbar />

      {/* 01. The Hero — Digital Operating System */}
      <Hero />

      {/* 02. What We Build — Interactive 5-Domain System Ecosystem */}
      <WhatWeBuild />

      {/* 03. Flagship System 01 — Ozzie Vault (Enterprise Video Infrastructure) */}
      <FlagshipOzzieVault />

      {/* 04. Flagship System 02 — MRJ Music (Intelligent Audio Experience) */}
      <FlagshipMRJMusic />

      {/* 05. Flagship System 03 — QFlow (Multi-Channel Ordering Infrastructure) */}
      <FlagshipQFlow />

      {/* 06. MRJ Systems Lab — Experimental Engineering & Demos */}
      <SystemsLab />

      {/* 07. How We Engineer Systems — 8-Tier Architecture Blueprint */}
      <ArchitectureSection />

      {/* 08. Technology Constellation — Interactive Tech Stack */}
      <TechConstellation />

      {/* 09. Methodology — From Idea to Production 7-Step Pipeline */}
      <PipelineSection />

      {/* 10. Engineering Philosophy — Complexity is our Playground */}
      <PhilosophySection />

      {/* 11. Code Explorer — GitHub API Integration */}
      <GitHubExplorer />

      {/* 12. Live System Status Console */}
      <SystemTelemetry />

      {/* 13. Founder Profile — Rahul (Systems Architect) */}
      <AboutFounder />

      {/* 14. Why MRJ — 6 Engineering Principles */}
      <WhyMRJ />

      {/* 15. Engineering Inquiry Terminal — Contact & WhatsApp */}
      <ContactSection />

      {/* Global Command Footer */}
      <Footer />
    </main>
  );
}
