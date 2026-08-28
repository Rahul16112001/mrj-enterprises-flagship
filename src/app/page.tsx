import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhatWeCanBuild } from "@/components/sections/WhatWeCanBuild";
import { BusinessSolutions } from "@/components/sections/BusinessSolutions";
import { BusinessValue } from "@/components/sections/BusinessValue";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { EngineeringInAction } from "@/components/sections/EngineeringInAction";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyMRJSection } from "@/components/sections/WhyMRJSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { BehindTheProducts } from "@/components/sections/BehindTheProducts";
import { FounderSection } from "@/components/sections/FounderSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-brand-blue/20 selection:text-white font-sans transition-colors duration-200">
      {/* 00. Navigation Header with Theme Switcher */}
      <Navbar />

      {/* 01. Hero — Software Company Value Proposition + Real-Time Assembly Pipeline */}
      <Hero />

      {/* 02. What Can We Build For You? (8 Cards with UI Preview Mockups) */}
      <WhatWeCanBuild />

      {/* 03. Business Solutions — Software For The Way Your Business Works */}
      <BusinessSolutions />

      {/* 04. Commercial Impact — Grow • Operate • Scale */}
      <BusinessValue />

      {/* 05. Selected Work — Real Products with Direct Live Links (Ozzie Vault, MRJ Music, QFlow) */}
      <SelectedWork />

      {/* 06. Engineering in Action — Interactive Animated Architecture Pipelines */}
      <EngineeringInAction />

      {/* 07. Everything You Need — 8 Software Services */}
      <ServicesSection />

      {/* 08. How We Work — 7-Step Client Process */}
      <ProcessSection />

      {/* 09. Why Companies Build with MRJ */}
      <WhyMRJSection />

      {/* 10. Modern Technology Stack */}
      <TechStackSection />

      {/* 11. Behind The Products — Optional Technical Architecture & Depth */}
      <BehindTheProducts />

      {/* 12. Founder — Built By People Who Care About The Product */}
      <FounderSection />

      {/* 13. Final CTA & Simple Inquiry Form */}
      <ContactSection />

      {/* 14. Global Studio Footer */}
      <Footer />
    </main>
  );
}
