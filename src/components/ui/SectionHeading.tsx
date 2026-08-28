import React from "react";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  badgeVariant?: "cyan" | "purple" | "blue" | "emerald" | "amber" | "neutral";
  title: string;
  subtitle?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  badgeVariant = "cyan",
  title,
  subtitle,
  alignment = "center",
  className,
}) => {
  const alignStyles = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div className={cn("flex flex-col mb-12 md:mb-16", alignStyles[alignment], className)}>
      {badge && (
        <Badge variant={badgeVariant} dot size="md" className="mb-4">
          {badge}
        </Badge>
      )}
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase font-sans">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-slate-400 max-w-3xl leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
      <div className="w-12 h-0.5 bg-gradient-to-r from-brand-cyan via-brand-purple to-transparent mt-6 rounded-full" />
    </div>
  );
};
