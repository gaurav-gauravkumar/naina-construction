import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "outline" | "ghost" | "navy";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "gold", size = "md", fullWidth = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-sans font-semibold tracking-wide rounded-full transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2",
          // Variants
          {
            "bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 hover:from-gold-300 hover:via-gold-400 hover:to-gold-600 text-navy-950 shadow-gold hover:shadow-gold-lg hover:-translate-y-[2px]":
              variant === "gold",
            "border-2 border-gold-400 text-gold-400 hover:bg-gold-500/10 hover:shadow-gold hover:-translate-y-[2px] bg-transparent":
              variant === "outline",
            "text-white/80 hover:text-gold-400 hover:bg-white/5": variant === "ghost",
            "bg-navy-800 text-white hover:bg-navy-700 hover:shadow-navy border border-white/10 hover:-translate-y-[2px]":
              variant === "navy",
          },
          // Sizes
          {
            "px-4 py-2 text-xs": size === "sm",
            "px-6 py-3 text-sm": size === "md",
            "px-8 py-4 text-base": size === "lg",
          },
          fullWidth ? "w-full" : "",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
