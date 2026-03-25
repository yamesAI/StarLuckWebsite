"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/forecast", label: "Daily Forecast" },
  { href: "/dashboard", label: "Timing Dashboard" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(13,0,21,0.95)"
          : "rgba(13,0,21,0.6)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(255,215,0,0.15)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">⭐</span>
            <div className="leading-none">
              <span
                className="text-xl font-bold tracking-wide"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                STARLUCK
              </span>
              <span
                className="text-sm block text-gray-400 tracking-widest"
                style={{ fontFamily: "var(--font-display)" }}
              >
                JACKPOT
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md"
                  style={{
                    color: isActive ? "#ffd700" : "#a0a0a0",
                    fontFamily: "var(--font-body)",
                  }}
                  onMouseEnter={(e) =>
                    !isActive && (e.currentTarget.style.color = "#ffffff")
                  }
                  onMouseLeave={(e) =>
                    !isActive && (e.currentTarget.style.color = "#a0a0a0")
                  }
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: "linear-gradient(135deg, #ffd700, #ffaa00)" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/pricing"
              className="btn-primary text-sm"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              GET PRO ACCESS
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-md"
            style={{ color: "#ffd700" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1">
              <span
                className="block h-0.5 bg-current transition-transform duration-200"
                style={{
                  transform: mobileOpen ? "rotate(45deg) translateY(6px)" : "none",
                }}
              />
              <span
                className="block h-0.5 bg-current transition-opacity duration-200"
                style={{ opacity: mobileOpen ? 0 : 1 }}
              />
              <span
                className="block h-0.5 bg-current transition-transform duration-200"
                style={{
                  transform: mobileOpen ? "rotate(-45deg) translateY(-6px)" : "none",
                }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              background: "rgba(13,0,21,0.98)",
              borderTop: "1px solid rgba(255,215,0,0.1)",
            }}
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm font-medium transition-colors"
                    style={{
                      color: isActive ? "#ffd700" : "#a0a0a0",
                      background: isActive ? "rgba(255,215,0,0.1)" : "transparent",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="btn-primary text-center mt-2 text-sm"
                style={{ fontFamily: "var(--font-display)" }}
              >
                GET PRO ACCESS
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
