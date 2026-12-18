"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useResumeModal } from "@/lib/resume-context";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { openResume } = useResumeModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      // Active section detection
      const sections = ["home","about","skills","projects","education","achievements","contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Experience", href: "#education", id: "education" },
    { name: "Achievements", href: "#achievements", id: "achievements" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-white hover:text-primary transition-colors duration-300 relative group">
          Arpit
          <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary rounded-full group-hover:w-full transition-all duration-300" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "relative px-3 py-2 text-sm transition-colors duration-200 rounded-lg",
                activeSection === link.id
                  ? "text-white"
                  : "text-textMuted hover:text-white hover:bg-white/5"
              )}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute inset-0 bg-white/5 rounded-lg -z-10 border border-white/8"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
            </Link>
          ))}
          <button
            onClick={openResume}
            className="ml-4 flex items-center gap-1.5 px-4 py-2 text-sm bg-primary/15 hover:bg-primary/25 text-primary rounded-lg transition-all duration-200 border border-primary/30 font-semibold cursor-pointer"
          >
            <FileText size={15} /> Resume
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2.5 rounded-lg hover:bg-white/5 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-white/5 p-6 flex flex-col gap-2 shadow-2xl md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block py-2.5 px-4 rounded-xl text-base transition-colors",
                    activeSection === link.id
                      ? "text-white bg-white/8 font-medium"
                      : "text-textMuted hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); openResume(); }}
              className="mt-2 px-4 py-3 text-center bg-primary hover:bg-primary/90 text-white rounded-xl transition-colors flex items-center justify-center gap-2 font-semibold cursor-pointer"
            >
              <FileText size={18} /> View Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
