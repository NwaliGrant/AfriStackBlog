// src/components/NavLink.jsx
import { NavLink as RouterNavLink } from "react-router-dom";
import { cn } from "../lib/utils";

export default function NavLink({ to, children, className = "" }) {
  return (
    <RouterNavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "px-3 py-2 text-sm font-medium transition-colors duration-200",
          isActive 
            ? "text-[#0E7490] dark:text-[#22C55E]" 
            : "text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E]",
          className
        )
      }
    >
      {children}
    </RouterNavLink>
  );
}
