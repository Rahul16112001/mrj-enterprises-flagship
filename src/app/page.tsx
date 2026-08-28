import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhatWeCanBuild } from "@/components/sections/WhatWeCanBuild";
import { BusinessValue } from "@/components/sections/BusinessValue";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyMRJSection } from "@/components/sections/WhyMRJSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { BehindTheProducts } from "@/components/sections/BehindTheProducts";
import { FounderSection } from "@/components/sections/FounderSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-400 text-slate-100 relative selection:bg-brand-blue/20 selection:text-white font-sans">
      {/* Navigation Header */}
      <Navbar />

      {/* 01. Hero — Software Company Value Proposition */}
      <Hero />

      {/* 02. What We Can Build For You (6 Clean Cards) */}
      <WhatWeCanBuild />

      {/* 03. Business Value (Grow • Operate • Scale) */}
      <BusinessValue />

      {/* 04. Selected Work — Real Products (Ozzie Vault, MRJ Music, QFlow) */}
      <SelectedWork />

      {/* 05. Everything You Need — 8 Software Services */}
      <ServicesSection />

      {/* 06. How We Work — 7-Step Client Process */}
      <ProcessSection />

      {/* 07. Why Companies Build with MRJ */}
      <WhyMRJSection />

      {/* 08. Modern Technology Stack */}
      <TechStackSection />

      {/* 09. Behind The Products — Optional Technical Architecture & Depth */}
      <BehindTheProducts />

      {/* 10. Founder — Built By People Who Care About The Product */}
      <FounderSection />

      {/* 11. Final CTA & Simple Contact Form */}
      <ContactSection />

      {/* Global Studio Footer */}
      <Footer />
    </main>
  );
}
