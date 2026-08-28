"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "blue";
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
      "inline-flex items-center justify-center font-medium font-sans text-sm transition-all duration-200 rounded-xl select-none focus:outline-none focus:ring-2 focus:ring-brand-blue/50 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

    const variantStyles = {
      primary:
        "bg-white text-slate-900 font-semibold hover:bg-slate-100 hover:shadow-lg shadow-sm border border-white/20",
      blue:
        "bg-brand-blue text-white font-semibold hover:bg-blue-600 shadow-button border border-blue-400/30",
      secondary:
        "bg-surface-100 text-slate-200 border border-white/10 hover:bg-surface-50 hover:border-white/20 hover:text-white",
      outline:
        "bg-transparent text-slate-300 border border-white/20 hover:border-white/40 hover:text-white hover:bg-white/[0.04]",
      ghost:
        "bg-transparent text-slate-400 hover:text-white hover:bg-white/5",
    };

    const sizeStyles = {
      sm: "px-3.5 py-1.5 gap-1.5 text-xs",
      md: "px-5 py-2.5 gap-2 text-sm",
      lg: "px-6 py-3.5 gap-2.5 text-base font-semibold",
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
