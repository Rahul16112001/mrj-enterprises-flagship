import React from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "subtle" | "glow-cyan" | "glow-purple" | "solid" | "interactive";
  borderGlow?: boolean;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  variant = "subtle",
  borderGlow = false,
  className,
  ...props
}) => {
  const variantStyles = {
    subtle:
      "bg-surface-200/70 backdrop-blur-xl border border-white/[0.07] shadow-glass",
    "glow-cyan":
      "bg-surface-200/80 backdrop-blur-xl border border-brand-cyan/20 shadow-glow-cyan",
    "glow-purple":
      "bg-surface-200/80 backdrop-blur-xl border border-brand-purple/20 shadow-glow-purple",
    solid:
      "bg-surface-100 border border-white/10",
    interactive:
      "bg-surface-200/60 backdrop-blur-xl border border-white/[0.08] hover:border-brand-cyan/40 hover:bg-surface-100/80 transition-all duration-300 shadow-glass",
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden transition-all duration-300",
        variantStyles[variant],
        borderGlow && "before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/10 before:to-transparent before:pointer-events-none",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
