"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronDown, Menu, X, ArrowUpRight, Sun, Moon
} from "lucide-react";

interface DropdownItem {
  name: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  items: DropdownItem[];
}

const navConfig: NavItem[] = [
  {
    label: "Properties",
    href: "/properties",
    items: [
      { name: "Buy", href: "/properties?type=buy" },
      { name: "Rent", href: "/properties?type=rent" },
      { name: "Commercial", href: "/properties?type=commercial" }
    ]
  },
  {
    label: "Living",
    href: "/living",
    items: [
      { name: "Short stays", href: "/living" },
      { name: "Experiences", href: "/living" },
      { name: "Concierge", href: "/living" }
    ]
  },
  {
    label: "Management",
    href: "/services",
    items: [
      { name: "Airbnb Management", href: "/services#airbnb" },
      { name: "Property Management", href: "/services#property-management" }
    ]
  },
  {
    label: "Investments",
    href: "/services",
    items: [
      { name: "Advisory", href: "/services#advisory" },
      { name: "Off-plan", href: "/properties?type=off-plan" },
      { name: "ROI Reports", href: "/insights" }
    ]
  },
  {
    label: "Insights",
    href: "/insights",
    items: [
      { name: "Market News", href: "/insights" },
      { name: "Reports", href: "/insights" },
      { name: "Research", href: "/insights" }
    ]
  }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const toggleMobileDropdown = (label: string) => {
    if (activeMobileDropdown === label) {
      setActiveMobileDropdown(null);
    } else {
      setActiveMobileDropdown(label);
    }
  };

  const isTransparent = !hasScrolled && pathname === "/";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 py-3.5 px-4 md:px-8 ${
      isTransparent 
        ? "bg-transparent border-b border-transparent" 
        : "bg-white/80 dark:bg-[#0A0A0A]/80 border-b border-zinc-200/40 dark:border-zinc-800/40 shadow-sm backdrop-blur-md"
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-1.5 z-50 group">
          <span className={`font-extrabold text-lg uppercase tracking-widest transition-colors ${
            isTransparent ? "text-white" : "text-[#122221] dark:text-white"
          }`}>
            BIJOU
          </span>
        </Link>

        {/* Desktop Navigation Link Pills with Hover Dropdowns */}
        <nav className={`hidden xl:flex items-center gap-1 rounded-full p-1 border transition-all duration-300 ${
          isTransparent 
            ? "bg-white/10 dark:bg-white/5 border-white/10 backdrop-blur-sm" 
            : "bg-zinc-100/50 dark:bg-zinc-900/40 border-zinc-200/40 dark:border-zinc-800/40"
        }`}>
          {navConfig.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <div key={item.label} className="relative group py-1">
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 px-4.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 z-10 ${
                    isActive
                      ? "text-[#122221] dark:text-zinc-100"
                      : isTransparent 
                        ? "text-white/80 hover:text-white" 
                        : "text-zinc-550 dark:text-zinc-400 hover:text-[#122221] dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                  <ChevronDown className="h-3 w-3 text-zinc-400 transition-transform group-hover:rotate-180" />
                </Link>

                {/* Dropdown Card */}
                <div className="absolute top-full left-0 pt-2 w-56 z-50 invisible group-hover:visible opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-300">
                  <div className="rounded-2xl bg-white dark:bg-[#121212] border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl p-3">
                    <div className="flex flex-col gap-1">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold text-zinc-650 dark:text-zinc-400 hover:text-[#122221] dark:hover:text-zinc-100 hover:bg-zinc-100/65 dark:hover:bg-zinc-800/50 transition-all"
                        >
                          {subItem.name}
                          <ArrowUpRight className="h-2.5 w-2.5 text-zinc-300 dark:text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Right Section Actions & Theme Toggle */}
        <div className="hidden xl:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${
              isTransparent 
                ? "text-white hover:bg-white/10" 
                : "text-[#122221] dark:text-zinc-400 hover:text-[#122221] dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/60"
            }`}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          <Link
            href="/contact"
            className="px-6 py-2.5 bg-[#122221] dark:bg-[#c5a981] hover:bg-[#c5a981] dark:hover:bg-[#B3966E] text-white dark:text-zinc-950 hover:text-zinc-950 dark:hover:text-zinc-950 font-semibold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-sm"
          >
            Enquire
          </Link>
        </div>

        {/* Mobile action row with toggle & menu */}
        <div className="xl:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${
              isTransparent 
                ? "text-white hover:bg-white/10" 
                : "text-[#122221] dark:text-white hover:text-[#122221] dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/60"
            }`}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 focus:outline-none transition-colors ${
              isTransparent 
                ? "text-white" 
                : "text-[#122221] dark:text-white hover:text-[#122221] dark:hover:text-zinc-100"
            }`}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-white dark:bg-[#0A0A0A] border-b border-zinc-200/80 dark:border-zinc-800/80 p-4 space-y-3 flex flex-col shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          {navConfig.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const isDropdownOpen = activeMobileDropdown === item.label;
            return (
              <div key={item.label} className="border-b border-zinc-100 dark:border-zinc-800/60 last:border-0 pb-2 last:pb-0">
                <button
                  onClick={() => toggleMobileDropdown(item.label)}
                  className={`flex justify-between items-center w-full px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive ? "bg-zinc-50 dark:bg-zinc-900 text-[#122221] dark:text-zinc-100" : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className={`h-4 w-4 text-zinc-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {isDropdownOpen && (
                  <div className="pl-6 pt-1.5 pb-2 flex flex-col gap-1">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        onClick={() => setIsOpen(false)}
                        className="py-2 text-xs uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-450 hover:text-[#122221] dark:hover:text-zinc-100 transition-all"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="py-2 text-xs uppercase tracking-wider font-semibold text-[#c5a981] flex items-center gap-1 mt-1 border-t border-zinc-50 dark:border-zinc-900 pt-2"
                    >
                      Explore All {item.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 bg-[#122221] dark:bg-[#c5a981] text-center text-white dark:text-zinc-950 hover:bg-[#c5a981] dark:hover:bg-[#B3966E] font-semibold text-xs uppercase tracking-widest rounded-xl transition-all"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
