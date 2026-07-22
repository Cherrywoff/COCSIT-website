"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, GraduationCap, Building2, Phone, Award, ShieldAlert, Image, Download } from "lucide-react";

const navItems = [
  {
    name: "About Us",
    href: "/about",
    dropdown: [
      { name: "History & Society", href: "/about#history", icon: Building2 },
      { name: "Vision & Mission", href: "/about#vision", icon: ShieldAlert },
      { name: "Principal's Desk", href: "/about#principal", icon: GraduationCap },
    ],
  },
  {
    name: "Academics",
    href: "/courses",
    dropdown: [
      { name: "Departments", href: "/departments", icon: Building2 },
      { name: "All Courses", href: "/courses", icon: GraduationCap },
      { name: "IQAC & NAAC", href: "/iqac-naac", icon: Award },
    ],
  },
  { name: "Admissions", href: "/admissions" },
  { name: "Facilities", href: "/facilities" },
  { name: "Placements", href: "/placement" },
  { name: "Media Gallery", href: "/gallery" },
  { name: "Downloads", href: "/downloads" },
  { name: "Contact", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-navbar py-3 shadow-lg"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-indigo to-brand-gold p-0.5 shadow-md shadow-brand-indigo/10 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-brand-obsidian rounded-[10px] flex items-center justify-center font-display font-bold text-lg text-brand-gold">
                C
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight tracking-wide text-white group-hover:text-brand-gold transition-colors duration-300">
                COCSIT
              </span>
              <span className="text-[10px] text-zinc-400 font-sans tracking-widest uppercase">
                Latur
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.dropdown && item.dropdown.some(d => pathname === d.href));
              
              if (item.dropdown) {
                return (
                  <div
                    key={item.name}
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "text-brand-gold"
                          : "text-zinc-300 hover:text-white hover:bg-zinc-800/40"
                      }`}
                    >
                      {item.name}
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 w-56 mt-1 origin-top-left rounded-xl bg-brand-card/95 border border-zinc-800/60 p-2 shadow-xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 backdrop-blur-md">
                      {item.dropdown.map((subItem) => {
                        const Icon = subItem.icon;
                        return (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/50 transition-colors duration-150"
                          >
                            <Icon className="w-4 h-4 text-brand-gold" />
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-brand-gold"
                      : "text-zinc-300 hover:text-white hover:bg-zinc-800/40"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Admission Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900/60 rounded-lg transition-colors cursor-pointer"
            >
              Portal Login
            </Link>
            <Link
              href="/admissions"
              className="btn-gold px-5 py-2 rounded-lg text-sm font-semibold cursor-pointer"
            >
              Admissions 2026
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/50 focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[65px] bg-brand-obsidian/95 backdrop-blur-lg z-40 lg:hidden flex flex-col animate-fade-in border-t border-zinc-900">
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.dropdown && item.dropdown.some(d => pathname === d.href));

              if (item.dropdown) {
                return (
                  <div key={item.name} className="space-y-1">
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="flex justify-between items-center w-full px-4 py-3 rounded-lg text-base font-semibold text-zinc-300 hover:text-white hover:bg-zinc-900/50"
                    >
                      {item.name}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          activeDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {activeDropdown === item.name && (
                      <div className="pl-6 space-y-1">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-900"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-brand-gold bg-zinc-900/40"
                      : "text-zinc-300 hover:text-white hover:bg-zinc-900/50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            
            <div className="pt-4 border-t border-zinc-900 space-y-3">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full py-3 rounded-lg text-center font-bold text-base text-zinc-300 hover:text-white border border-zinc-800 hover:bg-zinc-900 transition-colors"
              >
                Portal Login
              </Link>
              <Link
                href="/admissions"
                onClick={() => setIsOpen(false)}
                className="btn-gold block w-full py-3 rounded-lg text-center font-bold text-base shadow-md"
              >
                Admissions 2026
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
