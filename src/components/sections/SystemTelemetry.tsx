"use client";

import React, { useState, useEffect } from "react";
import { Activity, ShieldCheck, Server, Radio, Database, Cpu, Terminal, Wifi } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

export const SystemTelemetry: React.FC = () => {
  const [livePing, setLivePing] = useState(24);
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLivePing(Math.floor(21 + Math.random() * 8));
      setPulseTick((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10 relative overflow-hidden">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-emerald animate-ping" />
              <div>
                <span className="font-mono text-xs font-bold text-white tracking-widest uppercase">
                  MRJ ENTERPRISES // SYSTEM STATUS CONSOLE
                </span>
                <span className="font-mono text-[10px] text-slate-400 block mt-0.5">
                  ALL CORE CLUSTERS & EDGE DISTRIBUTION POINTS NOMINAL
                </span>
              </div>
            </div>

            <Badge variant="neutral" size="sm">
              VISUAL SYSTEM SIMULATION
            </Badge>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 my-6">
            <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 font-mono">
              <span className="text-[10px] text-slate-400 uppercase block mb-1">CORE SYSTEMS</span>
              <span className="text-sm font-bold text-brand-emerald flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                ONLINE
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 font-mono">
              <span className="text-[10px] text-slate-400 uppercase block mb-1">API GATEWAY</span>
              <span className="text-sm font-bold text-white flex items-center justify-between">
                <span>OPERATIONAL</span>
                <span className="text-xs text-brand-cyan">{livePing}ms</span>
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 font-mono">
              <span className="text-[10px] text-slate-400 uppercase block mb-1">MULTI-CDN EGRESS</span>
              <span className="text-sm font-bold text-brand-cyan">
                FAILOVER READY
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 font-mono">
              <span className="text-[10px] text-slate-400 uppercase block mb-1">REDIS PUB/SUB</span>
              <span className="text-sm font-bold text-brand-purple">
                SUB-50ms BUS
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 font-mono">
              <span className="text-[10px] text-slate-400 uppercase block mb-1">AI INFERENCE</span>
              <span className="text-sm font-bold text-brand-amber">
                ACTIVE
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 font-mono">
              <span className="text-[10px] text-slate-400 uppercase block mb-1">PERSISTENCE</span>
              <span className="text-sm font-bold text-white">
                ACID LOCKED
              </span>
            </div>
          </div>

          {/* Bottom Diagnostics Line */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
            <span className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-brand-cyan" />
              <span>DIAGNOSTIC HEARTBEAT: HEALTHY • SECURE CIPHER: TLS 1.3 • AES-128 ACTIVE</span>
            </span>
            <span className="text-slate-400">
              BUILD: RELEASE_v1.0.0-PROD
            </span>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
};
