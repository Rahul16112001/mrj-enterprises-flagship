"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Terminal, ArrowUpRight, ShieldCheck, Activity } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "WORK", href: "#work" },
  { label: "SYSTEMS", href: "#what-we-build" },
  { label: "LAB", href: "#lab" },
  { label: "ARCHITECTURE", href: "#architecture" },
  { label: "TECH", href: "#tech" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple intersection tracker
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 lg:px-8",
          isScrolled
            ? "py-3 bg-surface-400/80 backdrop-blur-xl border-b border-white/[0.08] shadow-glass"
            : "py-5 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-brand-cyan rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-lg bg-surface-100 border border-white/20 flex items-center justify-center text-white group-hover:border-brand-cyan group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300">
              <span className="font-mono font-bold text-sm tracking-tighter text-brand-cyan">MRJ</span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs font-bold tracking-widest text-white uppercase group-hover:text-brand-cyan transition-colors">
                MRJ ENTERPRISES
              </span>
              <span className="font-mono text-[9px] tracking-wider text-slate-400">
                SYSTEMS ARCHITECTURE
              </span>
            </div>
          </Link>

          {/* Center Nav Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-1 bg-surface-200/60 border border-white/[0.07] px-3 py-1.5 rounded-full backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full font-mono text-xs tracking-wider transition-all duration-200",
                    isActive
                      ? "text-brand-cyan bg-white/[0.08] shadow-[0_0_10px_rgba(0,240,255,0.2)] font-semibold"
                      : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action & Status Indicator */}
          <div className="hidden md:flex items-center gap-3">
            <StatusIndicator
              status="online"
              label="ONLINE"
              className="hidden xl:inline-flex"
            />
            <Button
              variant="cyan-glow"
              size="sm"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              onClick={(e) => handleNavClick(e as any, "#contact")}
            >
              BUILD WITH US
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-surface-100/80 border border-white/10 text-slate-300 hover:text-white hover:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Command Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-surface-400/95 backdrop-blur-2xl lg:hidden flex flex-col pt-24 px-6 pb-8 animate-fadeIn">
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-brand-cyan" />
              <span className="font-mono text-xs text-slate-300">SYSTEM // NAVIGATION</span>
            </div>
            <StatusIndicator status="online" label="ONLINE" />
          </div>

          <nav className="flex flex-col gap-2 py-8 flex-1 overflow-y-auto">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between p-3.5 rounded-xl bg-surface-100/40 border border-white/5 hover:border-brand-cyan/40 hover:bg-surface-100/80 transition-all font-mono text-sm text-slate-200 hover:text-brand-cyan"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
                  <span className="font-semibold">{link.label}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <Button
              variant="cyan-glow"
              size="lg"
              className="w-full justify-center"
              icon={<ArrowUpRight className="w-4 h-4" />}
              onClick={(e) => handleNavClick(e as any, "#contact")}
            >
              START A PROJECT
            </Button>
            <div className="flex items-center justify-center gap-2 font-mono text-[10px] text-slate-400">
              <Activity className="w-3 h-3 text-brand-emerald" />
              <span>MRJ SYSTEMS ONLINE // ALL SERVICES NOMINAL</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
