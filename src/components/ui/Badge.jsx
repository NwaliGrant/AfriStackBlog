// src/components/ui/Badge.jsx
import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#0E7490] text-[#F8FAFC] hover:bg-[#0E7490]/80 focus:ring-[#0E7490]",
        primary: "border-transparent bg-[#0E7490] text-[#F8FAFC] hover:bg-[#0E7490]/80 focus:ring-[#0E7490]",
        accent: "border-transparent bg-[#22C55E] text-[#0B1220] hover:bg-[#22C55E]/80 focus:ring-[#22C55E]",
        success: "border-transparent bg-[#22C55E] text-[#0B1220] hover:bg-[#22C55E]/80 focus:ring-[#22C55E]",
        dark: "border-transparent bg-[#0B1220] text-[#F8FAFC] hover:bg-[#0B1220]/80 focus:ring-[#0B1220]",
        outline: "border-[#94A3B8] text-[#94A3B8] hover:bg-[#94A3B8]/10",
        ghost: "border-transparent text-[#94A3B8] hover:bg-[#94A3B8]/10",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-0.5 text-sm",
        lg: "px-3 py-1 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export default function Badge({ 
  className, 
  variant, 
  size, 
  children, 
  ...props 
}) {
  return (
    <div 
      className={cn(badgeVariants({ variant, size }), className)} 
      {...props}
    >
      {children}
    </div>
  );
}
