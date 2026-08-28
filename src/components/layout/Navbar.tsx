"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "WORK", href: "#work" },
  { label: "SERVICES", href: "#services" },
  { label: "SOLUTIONS", href: "#solutions" },
  { label: "ENGINEERING", href: "#engineering-in-action" },
  { label: "PROCESS", href: "#process" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 250;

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
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8",
          isScrolled
            ? "py-3.5 bg-surface-400/90 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.08] shadow-sm"
            : "py-5 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo flex items-center justify-center text-white font-bold text-sm shadow-md">
              M
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-foreground font-sans">
                MRJ ENTERPRISES
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                Software Development Studio
              </span>
            </div>
          </Link>

          {/* Center Nav Links - Desktop */}
          <nav className="hidden xl:flex items-center gap-1 bg-surface-200/80 border border-black/[0.06] dark:border-white/[0.08] px-3.5 py-1.5 rounded-full backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200",
                    isActive
                      ? "text-brand-blue dark:text-white bg-black/[0.05] dark:bg-white/10 shadow-sm font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA & Theme Switcher */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-surface-200 border border-black/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-white transition-all hover:scale-105"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400 rotate-0 transition-transform duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 rotate-0 transition-transform duration-300" />
              )}
            </button>

            <div className="hidden sm:flex items-center gap-3">
              <Button
                variant="blue"
                size="sm"
                icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                onClick={(e) => handleNavClick(e as any, "#contact")}
              >
                GET A QUOTE
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-surface-100 border border-black/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-foreground focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-surface-400/98 backdrop-blur-2xl xl:hidden flex flex-col pt-24 px-6 pb-8 animate-fadeIn">
          <nav className="flex flex-col gap-2 py-4 flex-1 overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between p-4 rounded-xl bg-surface-200/60 border border-black/5 dark:border-white/5 text-base font-semibold text-foreground hover:bg-surface-100 transition-all"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-black/10 dark:border-white/10 flex flex-col gap-3">
            <Button
              variant="blue"
              size="lg"
              className="w-full justify-center"
              icon={<ArrowUpRight className="w-4 h-4" />}
              onClick={(e) => handleNavClick(e as any, "#contact")}
            >
              GET A FREE QUOTE
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
