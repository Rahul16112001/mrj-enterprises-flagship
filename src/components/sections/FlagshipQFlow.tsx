"use client";

import React, { useState } from "react";
import { MessageSquare, Send, CheckCircle2, Clock, Bell, RefreshCw, ChefHat, ArrowUpRight, Zap, Layers, Store } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CaseStudyModal } from "@/components/modals/CaseStudyModal";

type OrderState = "IDLE" | "INGESTING" | "VALIDATING" | "MERCHANT_DISPATCH" | "CONFIRMED_KDS";

export const FlagshipQFlow: React.FC = () => {
  const project = FLAGSHIP_PROJECTS[2]; // QFlow
  const [modalOpen, setModalOpen] = useState(false);
  const [orderState, setOrderState] = useState<OrderState>("IDLE");
  const [selectedChannel, setSelectedChannel] = useState<"WhatsApp" | "Telegram" | "Web QR">("WhatsApp");
  const [simulatedTickets, setSimulatedTickets] = useState([
    { id: "QF-8091", channel: "WhatsApp", items: "2x Wagyu Burger, Truffle Fries", status: "KITCHEN_PREP", time: "2m ago" },
    { id: "QF-8090", channel: "Web QR", items: "1x Cold Brew, Artisan Croissant", status: "COMPLETED", time: "8m ago" },
  ]);

  const handleSimulateOrder = (channel: "WhatsApp" | "Telegram" | "Web QR") => {
    setSelectedChannel(channel);
    setOrderState("INGESTING");

    setTimeout(() => {
      setOrderState("VALIDATING");
    }, 500);

    setTimeout(() => {
      setOrderState("MERCHANT_DISPATCH");
    }, 1100);

    setTimeout(() => {
      setOrderState("CONFIRMED_KDS");
      const newId = `QF-${Math.floor(8100 + Math.random() * 900)}`;
      setSimulatedTickets((prev) => [
        {
          id: newId,
          channel: channel,
          items: "1x Smoked Salmon Bowl, Matcha Iced",
          status: "NEW_ORDER",
          time: "Just now",
        },
        ...prev.slice(0, 2),
      ]);
    }, 1800);
  };

  const handleResetSimulation = () => {
    setOrderState("IDLE");
  };

  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-emerald/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Flagship Header Tag */}
        <div className="flex items-center justify-between mb-8 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-brand-emerald/10 border border-brand-emerald/30 text-brand-emerald font-bold">
              FLAGSHIP 03
            </span>
            <span className="font-mono text-xs text-slate-400">
              MULTI-CHANNEL COMMERCE SAAS INFRASTRUCTURE
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Store className="w-3.5 h-3.5 text-brand-emerald" />
            <span>OMNI-CHANNEL BOT AUTOMATION</span>
          </div>
        </div>

        {/* Project Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-mono tracking-tight uppercase">
              QFLOW
            </h2>
            <p className="text-lg sm:text-xl text-brand-emerald font-mono mt-2">
              Multi-Channel Ordering Infrastructure & Real-Time Kitchen Dispatch
            </p>
            <p className="text-slate-300 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
              Consolidates WhatsApp messaging bots, Telegram conversational ordering, and contactless web QR menus into a single high-throughput order state machine and live merchant command center.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <Button
              variant="secondary"
              size="md"
              className="w-full border-brand-emerald/40 hover:border-brand-emerald text-brand-emerald hover:text-white"
              onClick={() => setModalOpen(true)}
            >
              EXPLORE COMMERCE ARCHITECTURE →
            </Button>
          </div>
        </div>

        {/* Visual Split: Architecture Specs + Interactive Live State Machine Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Architectural Topology */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 h-full flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-slate-400 uppercase tracking-widest block mb-4">
                  DISTRIBUTED TRANSACTION FLOW
                </span>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-emerald font-bold">01</span>
                      <span className="text-white">Multi-Channel Ingest</span>
                    </div>
                    <span className="text-slate-400">WhatsApp / Telegram / Web QR</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-emerald font-bold">02</span>
                      <span className="text-white">QFlow State Engine</span>
                    </div>
                    <span className="text-slate-400">Cart & Pricing Validator</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-emerald font-bold">03</span>
                      <span className="text-white">Redis Pub/Sub Event Bus</span>
                    </div>
                    <span className="text-slate-400">Sub-50ms WS Broadcast</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-emerald font-bold">04</span>
                      <span className="text-white">Merchant KDS & Printing</span>
                    </div>
                    <span className="text-slate-400">Kitchen Display Ticket</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-2.5">
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block mb-2">
                    CORE SYSTEM METRICS
                  </span>
                  {project.engineeringHighlights.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] mt-6 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>BACKEND STACK:</span>
                <span className="text-white">Node.js • Redis Pub/Sub • WebSockets</span>
              </div>
            </GlassPanel>
          </div>

          {/* Right Column: Live Interactive Order Simulator & Merchant Dashboard */}
          <div className="lg:col-span-7">
            <GlassPanel variant="subtle" className="p-6 sm:p-8 bg-surface-100/95 border-brand-emerald/20 h-full flex flex-col justify-between">
              <div>
                {/* Console Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <ChefHat className="w-5 h-5 text-brand-emerald" />
                    <span className="font-mono text-sm font-bold text-white tracking-wider">
                      MERCHANT TERMINAL // LIVE DISPATCH SIMULATOR
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-emerald animate-ping" />
                    <span className="font-mono text-xs text-brand-emerald font-bold">
                      WS DISPATCH ACTIVE
                    </span>
                  </div>
                </div>

                {/* State Machine Flow Indicator */}
                <div className="my-5 p-4 rounded-xl bg-surface-300 border border-white/5">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block mb-2">
                    ORDER TRANSACTION STATE MACHINE
                  </span>

                  <div className="grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
                    <div
                      className={`p-2 rounded border transition-all ${
                        orderState === "INGESTING"
                          ? "bg-brand-emerald/20 border-brand-emerald text-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.3)] font-bold"
                          : "bg-surface-200 border-white/5 text-slate-400"
                      }`}
                    >
                      01. INGEST
                    </div>

                    <div
                      className={`p-2 rounded border transition-all ${
                        orderState === "VALIDATING"
                          ? "bg-brand-emerald/20 border-brand-emerald text-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.3)] font-bold"
                          : "bg-surface-200 border-white/5 text-slate-400"
                      }`}
                    >
                      02. VALIDATE
                    </div>

                    <div
                      className={`p-2 rounded border transition-all ${
                        orderState === "MERCHANT_DISPATCH"
                          ? "bg-brand-emerald/20 border-brand-emerald text-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.3)] font-bold"
                          : "bg-surface-200 border-white/5 text-slate-400"
                      }`}
                    >
                      03. DISPATCH
                    </div>

                    <div
                      className={`p-2 rounded border transition-all ${
                        orderState === "CONFIRMED_KDS"
                          ? "bg-brand-emerald/20 border-brand-emerald text-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.3)] font-bold"
                          : "bg-surface-200 border-white/5 text-slate-400"
                      }`}
                    >
                      04. KDS PRINT
                    </div>
                  </div>
                </div>

                {/* Simulated Live Merchant Tickets List */}
                <div className="space-y-2 mb-5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
                    <span>LIVE KITCHEN DISPLAY TICKETS (KDS)</span>
                    <span>SUB-50ms WEBSOCKET BUS</span>
                  </div>

                  {simulatedTickets.map((ticket, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between text-xs font-mono transition-all hover:border-brand-emerald/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-0.5 rounded bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 font-bold">
                          {ticket.id}
                        </span>
                        <div>
                          <span className="text-white block font-medium">
                            {ticket.items}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Channel: {ticket.channel} • {ticket.time}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2 py-1 rounded text-[10px] font-bold ${
                          ticket.status === "NEW_ORDER"
                            ? "bg-brand-emerald text-surface-400 animate-pulse"
                            : ticket.status === "KITCHEN_PREP"
                            ? "bg-brand-amber/20 text-brand-amber border border-brand-amber/30"
                            : "bg-white/5 text-slate-400"
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Trigger Buttons */}
                <div className="space-y-2">
                  <span className="font-mono text-xs text-slate-400 block">
                    TRIGGER ORDER VIA PROTOCOL:
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleSimulateOrder("WhatsApp")}
                      disabled={orderState !== "IDLE" && orderState !== "CONFIRMED_KDS"}
                      className="px-3.5 py-2 rounded-lg bg-surface-200 border border-white/10 hover:border-brand-emerald text-slate-200 hover:text-white font-mono text-xs flex items-center gap-2 transition-all disabled:opacity-50"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-brand-emerald" />
                      <span>ORDER VIA WHATSAPP BOT</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSimulateOrder("Web QR")}
                      disabled={orderState !== "IDLE" && orderState !== "CONFIRMED_KDS"}
                      className="px-3.5 py-2 rounded-lg bg-surface-200 border border-white/10 hover:border-brand-cyan text-slate-200 hover:text-white font-mono text-xs flex items-center gap-2 transition-all disabled:opacity-50"
                    >
                      <Zap className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>ORDER VIA WEB QR</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetSimulation}
                      className="px-3 py-2 rounded-lg bg-surface-200 border border-white/5 text-slate-400 hover:text-white font-mono text-xs transition-all"
                      title="Reset state machine"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Timestamp */}
              <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>TARGET DOMAIN: HOSPITALITY & QSR</span>
                <span className="text-brand-emerald">MERCHANT ENGINE ONLINE</span>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>

      <CaseStudyModal
        study={project}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};
