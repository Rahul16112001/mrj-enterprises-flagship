import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "purple" | "blue" | "emerald" | "amber" | "neutral";
  size?: "sm" | "md";
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "cyan",
  size = "sm",
  className,
  dot = false,
}) => {
  const variantStyles = {
    cyan: "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]",
    purple: "bg-brand-purple/10 text-brand-purple border-brand-purple/30 shadow-[0_0_12px_rgba(139,92,246,0.15)]",
    blue: "bg-brand-blue/10 text-brand-blue border-brand-blue/30 shadow-[0_0_12px_rgba(59,130,246,0.15)]",
    emerald: "bg-brand-emerald/10 text-brand-emerald border-brand-emerald/30 shadow-[0_0_12px_rgba(16,185,129,0.15)]",
    amber: "bg-brand-amber/10 text-brand-amber border-brand-amber/30 shadow-[0_0_12px_rgba(245,158,11,0.15)]",
    neutral: "bg-white/5 text-slate-300 border-white/10",
  };

  const dotColors = {
    cyan: "bg-brand-cyan",
    purple: "bg-brand-purple",
    blue: "bg-brand-blue",
    emerald: "bg-brand-emerald",
    amber: "bg-brand-amber",
    neutral: "bg-slate-400",
  };

  const sizeStyles = {
    sm: "text-xs px-2.5 py-1 tracking-wide font-mono",
    md: "text-xs px-3 py-1.5 tracking-wider font-mono uppercase",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full animate-pulse",
            dotColors[variant]
          )}
        />
      )}
      {children}
    </span>
  );
};
