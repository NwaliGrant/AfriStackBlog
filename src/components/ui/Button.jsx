// src/components/ui/Button.jsx
import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-[#0E7490] text-[#F8FAFC] hover:bg-[#0E7490]/90 focus:ring-[#0E7490]",
        primary: "bg-[#0E7490] text-[#F8FAFC] hover:bg-[#0E7490]/90 focus:ring-[#0E7490]",
        accent: "bg-[#22C55E] text-[#0B1220] hover:bg-[#22C55E]/90 focus:ring-[#22C55E]",
        outline: "border-2 border-[#0E7490] text-[#0E7490] hover:bg-[#0E7490] hover:text-[#F8FAFC] focus:ring-[#0E7490] dark:border-[#22C55E] dark:text-[#22C55E] dark:hover:bg-[#22C55E] dark:hover:text-[#0B1220]",
        ghost: "text-[#94A3B8] hover:text-[#0E7490] hover:bg-[#0E7490]/10 dark:hover:text-[#22C55E]",
        dark: "bg-[#0B1220] text-[#F8FAFC] hover:bg-[#0B1220]/90 focus:ring-[#0B1220]",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-6 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const Button = React.forwardRef(({ 
  className, 
  variant, 
  size, 
  children, 
  ...props 
}, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export default Button;
