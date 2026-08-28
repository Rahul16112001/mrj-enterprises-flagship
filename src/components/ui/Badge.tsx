import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "purple" | "cyan" | "emerald" | "amber" | "neutral";
  size?: "sm" | "md";
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "blue",
  size = "sm",
  className,
  dot = false,
}) => {
  const variantStyles = {
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/25",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/25",
    cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/25",
    neutral: "bg-white/[0.06] text-slate-300 border-white/10",
  };

  const dotColors = {
    blue: "bg-blue-400",
    purple: "bg-purple-400",
    cyan: "bg-cyan-400",
    emerald: "bg-emerald-400",
    amber: "bg-amber-400",
    neutral: "bg-slate-400",
  };

  const sizeStyles = {
    sm: "text-xs px-3 py-1 font-medium",
    md: "text-xs px-3.5 py-1.5 font-medium tracking-wide uppercase",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            dotColors[variant]
          )}
        />
      )}
      {children}
    </span>
  );
};
