import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  premiumGradient?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  description,
  align = "center",
  premiumGradient = true,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "flex flex-col mb-12",
        {
          "items-start text-left": align === "left",
          "items-center text-center": align === "center",
          "items-end text-right": align === "right",
        },
        className
      )}
      {...props}
    >
      {/* Subtitle */}
      {subtitle && (
        <span className="font-sans font-bold text-xs tracking-[0.2em] text-gold-400 uppercase mb-3 block">
          {subtitle}
        </span>
      )}

      {/* Main Title */}
      <h2
        className={cn(
          "font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 max-w-3xl leading-tight text-white",
          premiumGradient ? "text-gradient-premium" : ""
        )}
      >
        {title}
      </h2>

      {/* Decorative Gold Line */}
      <div
        className={cn("flex items-center gap-1.5 mb-5", {
          "justify-start": align === "left",
          "justify-center": align === "center",
          "justify-end": align === "right",
        })}
      >
        <span className="w-2 h-2 rounded-full bg-gold-400 block shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
        <span className="w-12 h-[2px] bg-gradient-to-r from-gold-400 to-transparent block" />
      </div>

      {/* Description */}
      {description && (
        <p className="font-sans text-white/60 text-sm sm:text-base max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
