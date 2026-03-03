// src/components/Navbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import NavLink from "./NavLink";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/blog", label: "Blog" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-[#94A3B8]/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold text-[#0E7490] dark:text-[#22C55E] hover:opacity-80 transition-opacity"
          >
            AfriStack
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#0E7490]/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-5 w-5 text-[#0B1220] dark:text-[#F8FAFC]" />
            ) : (
              <Menu className="h-5 w-5 text-[#0B1220] dark:text-[#F8FAFC]" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "max-h-64 border-t border-[#94A3B8]/20 py-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to}>
                <div className="py-2">{item.label}</div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
