import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "navy" | "gold" | "light" | "plain";
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  className,
  variant = "navy",
  hoverEffect = true,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "rounded-[20px] transition-all duration-500 overflow-hidden",
        {
          // Navy variant
          "bg-navy-950/65 backdrop-blur-[16px] border border-gold-500/15 shadow-card":
            variant === "navy",
          // Gold variant
          "bg-gold-500/5 backdrop-blur-[16px] border border-gold-500/25 shadow-gold/10":
            variant === "gold",
          // Light variant
          "bg-white/5 backdrop-blur-[12px] border border-white/10": variant === "light",
          // Plain card
          "bg-navy-900 border border-white/5 shadow-md": variant === "plain",
        },
        hoverEffect && variant !== "plain"
          ? "hover:border-gold-500/35 hover:-translate-y-1 hover:shadow-card-hover"
          : "",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
