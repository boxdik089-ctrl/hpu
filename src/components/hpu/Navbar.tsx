"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Leaf, Menu, X } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";

const navLinks = [
  { href: "#hero", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#legalitas", label: "Legalitas" },
  { href: "#manfaat", label: "Manfaat" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#aturan-minum", label: "Aturan Minum" },
  { href: "#kontak", label: "Kontak" },
];

export function HpuNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Subtle Top Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D6336C] via-[#BE185D] to-[#4A0E2E] origin-left z-50 pointer-events-none"
      />

      {/* Floating Editorial Pill Navbar */}
      <header className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-40 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl sm:rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-[#FFFBF9]/92 backdrop-blur-md border border-[#F7C9DC] shadow-[0_10px_30px_-10px_rgba(74,14,46,0.12)]"
              : "bg-[#FFFBF9]/80 backdrop-blur-sm border border-[#F8E5EA]"
          }`}
        >
          <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
            {/* Brand Wordmark */}
            <Link
              href="#hero"
              className="flex items-center gap-2.5 shrink-0 group cursor-pointer focus:outline-none"
            >
              <span className="w-8 h-8 rounded-full bg-[#4A0E2E] text-[#FFFBF9] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <Leaf className="w-4 h-4 text-[#D7EFE2]" />
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="font-serif font-bold text-xl tracking-tight text-[#4A0E2E]">
                  HPU
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#9D174D]">
                  Ultimate
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Navigasi utama"
              className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#5A3649]"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative py-1 hover:text-[#BE185D] transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#BE185D] hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl text-[#4A0E2E] hover:bg-[#FCE7F0] transition-colors cursor-pointer"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="lg:hidden overflow-hidden border-t border-[#F8E5EA]"
              >
                <nav className="flex flex-col px-5 py-4 space-y-1 text-sm font-medium text-[#4A0E2E]">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="py-2 px-3 rounded-xl hover:bg-[#FDF4F6] hover:text-[#BE185D] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
