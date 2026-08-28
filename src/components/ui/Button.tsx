"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cyan-glow";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      children,
      icon,
      iconPosition = "right",
      isLoading = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium font-mono text-xs md:text-sm tracking-wider uppercase transition-all duration-200 rounded-lg select-none focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

    const variantStyles = {
      primary:
        "bg-white text-surface-400 font-semibold hover:bg-slate-100 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] border border-white/20",
      "cyan-glow":
        "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/40 hover:bg-brand-cyan/20 hover:border-brand-cyan hover:shadow-glow-cyan",
      secondary:
        "bg-surface-100 text-slate-200 border border-white/10 hover:bg-surface-50 hover:border-white/20 hover:text-white",
      outline:
        "bg-transparent text-slate-300 border border-white/20 hover:border-brand-cyan hover:text-brand-cyan",
      ghost:
        "bg-transparent text-slate-400 hover:text-white hover:bg-white/5",
    };

    const sizeStyles = {
      sm: "px-3 py-1.5 gap-1.5 text-xs",
      md: "px-5 py-2.5 gap-2 text-xs md:text-sm",
      lg: "px-7 py-3.5 gap-2.5 text-sm md:text-base",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {isLoading && (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        )}
        {!isLoading && icon && iconPosition === "left" && (
          <span className="shrink-0">{icon}</span>
        )}
        <span>{children}</span>
        {!isLoading && icon && iconPosition === "right" && (
          <span className="shrink-0">{icon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
