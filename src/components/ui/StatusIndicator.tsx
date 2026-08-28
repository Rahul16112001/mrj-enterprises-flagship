import React from "react";
import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status?: "online" | "degraded" | "offline" | "processing";
  label?: string;
  sublabel?: string;
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status = "online",
  label = "MRJ SYSTEMS // ONLINE",
  sublabel,
  className,
}) => {
  const statusColors = {
    online: "bg-brand-emerald text-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.6)]",
    processing: "bg-brand-cyan text-brand-cyan shadow-[0_0_10px_rgba(0,240,255,0.6)]",
    degraded: "bg-brand-amber text-brand-amber shadow-[0_0_10px_rgba(245,158,11,0.6)]",
    offline: "bg-rose-500 text-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface-200/90 border border-white/10 backdrop-blur-md font-mono text-xs text-slate-300",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            statusColors[status]
          )}
        />
        <span
          className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            statusColors[status]
          )}
        />
      </span>
      <span className="font-semibold tracking-wider text-[11px] text-white/90">
        {label}
      </span>
      {sublabel && (
        <span className="text-[10px] text-slate-400 border-l border-white/10 pl-2">
          {sublabel}
        </span>
      )}
    </div>
  );
};
