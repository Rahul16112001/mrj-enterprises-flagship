"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, CheckCircle2, ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const PRODUCT_CHOICES = [
  "Website / Landing Page",
  "Web Application / Portal",
  "Mobile App (Android/Cross)",
  "SaaS Platform",
  "AI & Automation Bot",
  "Custom Software",
];

export const ContactSection: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(PRODUCT_CHOICES[0]);
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const constructWhatsAppUrl = () => {
    const text = `Hi Rahul, I'd like to discuss a software project with MRJ Enterprises.
Name: ${name || "Client"}
Company: ${company || "N/A"}
Email: ${email || "N/A"}
Looking to build: ${selectedProduct}
Project overview: ${message || "I'd like to discuss requirements and get an estimate."}`;
    return `https://wa.me/919220521526?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const subject = encodeURIComponent(`[MRJ Project Inquiry] ${selectedProduct} - ${name || "Client"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nProduct Type: ${selectedProduct}\n\nProject Details:\n${message}`
    );

    window.location.href = `mailto:mrjenterprises@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-black/[0.06] dark:border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="GET IN TOUCH"
          badgeVariant="blue"
          title="HAVE AN IDEA? LET'S BUILD IT."
          subtitle="Whether you need a new website, mobile app, SaaS platform, AI solution or custom software — tell us about your project and let's get started."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-12">
          {/* Left: Clean High-Conversion Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-8 sm:p-10 bg-surface-100 border border-black/10 dark:border-white/[0.08] shadow-card">
              {isSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-brand-emerald flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground font-sans">
                    THANK YOU FOR REACHING OUT
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                    We'll review your project details and get back to you within 24 hours. For an immediate response, feel free to message on WhatsApp.
                  </p>
                  <div className="pt-4">
                    <a
                      href={constructWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-emerald text-slate-900 font-bold text-xs hover:bg-emerald-400 transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>CHAT ON WHATSAPP (+91 9220521526)</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-2.5 uppercase tracking-wider">
                      WHAT ARE YOU LOOKING TO BUILD?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {PRODUCT_CHOICES.map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => setSelectedProduct(choice)}
                          className={`p-3 rounded-xl text-left text-xs font-medium border transition-all ${
                            selectedProduct === choice
                              ? "bg-brand-blue/15 border-brand-blue text-brand-blue font-semibold"
                              : "bg-surface-200 border-black/5 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-foreground hover:bg-surface-300"
                          }`}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-foreground block mb-1.5">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-foreground text-sm focus:outline-none focus:border-brand-blue"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground block mb-1.5">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-foreground text-sm focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1.5">
                      COMPANY / ORGANIZATION (OPTIONAL)
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full px-4 py-3 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-foreground text-sm focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1.5">
                      PROJECT DETAILS & TIMELINE
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the project goals, key features, target deadline, or any questions..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-200 border border-black/10 dark:border-white/10 text-foreground text-sm focus:outline-none focus:border-brand-blue resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <a
                      href={constructWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-brand-emerald font-semibold text-xs hover:bg-emerald-500/20 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WHATSAPP US (+91 9220521526)</span>
                    </a>

                    <Button
                      type="submit"
                      variant="blue"
                      size="md"
                      icon={<ArrowRight className="w-4 h-4" />}
                    >
                      START THE CONVERSATION
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Direct Information & Response Guarantee */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl p-8 bg-surface-100 border border-black/10 dark:border-white/[0.08] space-y-5 shadow-card">
              <h3 className="text-xl font-bold text-foreground font-sans">
                Direct Engineering Channels
              </h3>

              <div className="space-y-3 text-sm">
                <a
                  href="mailto:mrjenterprises@gmail.com"
                  className="p-4 rounded-xl bg-surface-200 border border-black/5 dark:border-white/5 hover:border-brand-blue/40 flex items-center justify-between text-slate-700 dark:text-slate-200 hover:text-foreground transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-brand-blue" />
                    <span>mrjenterprises@gmail.com</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href="https://wa.me/919220521526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-surface-200 border border-black/5 dark:border-white/5 hover:border-brand-emerald/40 flex items-center justify-between text-slate-700 dark:text-slate-200 hover:text-foreground transition-all"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-brand-emerald" />
                    <span>+91 9220521526 (WhatsApp)</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>

              <div className="pt-6 border-t border-black/5 dark:border-white/[0.08] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Clock className="w-4 h-4 text-brand-blue" />
                  <span>24-Hour Response Guarantee</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Every inquiry is reviewed directly by our founder and technical lead. We will provide an initial scope assessment and availability within one business day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
