"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about" },
  { label: "Causes", href: "#causes" },
  { label: "Projects", href: "#projects" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2 px-8" : "py-0 px-0"
        }`}
      >
        {/* Scrolled state: compact centered pill */}
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-2xl bg-white/70 backdrop-blur-xl shadow-lg border border-white/30 rounded-full px-4 py-2 flex items-center justify-between gap-1"
          >
            <a href="#home" className="mr-2">
              <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </a>
            <nav className="hidden md:flex items-center gap-0">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    link.active
                      ? "text-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {link.active && (
                    <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-green-600 rounded-full" />
                  )}
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="#donate"
              className="hidden lg:inline-flex ml-2 items-center px-4 py-1.5 bg-green-700 text-white text-xs font-semibold rounded-full hover:bg-green-800 transition-all duration-300"
            >
              Donate
            </a>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1 text-gray-900"
            >
              <Menu size={20} />
            </button>
          </motion.div>
        )}

        {/* Non-scrolled state: transparent nav inside the video area */}
        {!scrolled && (
          <div className="mx-auto w-full px-6 pt-6">
            {/* Match the hero's p-6 padding so nav aligns with rounded container */}
            <div className="flex items-center justify-between px-6 py-4">
              {/* Logo — white text for over video */}
              <a href="#home" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-white"
                  >
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">
                  ServeToImpact
                </span>
              </a>

              {/* Desktop Nav — glassmorphism pill */}
              <nav className="hidden lg:flex items-center bg-white/15 backdrop-blur-md rounded-full border border-white/20 px-2 py-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                      link.active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.active && (
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-green-400 rounded-full" />
                    )}
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* CTA Button — white outline for over video */}
              <a
                href="#donate"
                className="hidden lg:inline-flex items-center px-6 py-2.5 border-2 border-white/50 text-white text-sm font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                Donate Now
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 text-white"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        )}
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <span className="text-lg font-bold text-gray-900">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex flex-col p-6 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      link.active
                        ? "bg-green-50 text-green-700"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {link.active && (
                      <span className="w-2 h-2 bg-green-600 rounded-full" />
                    )}
                    {link.label}
                  </a>
                ))}
                <a
                  href="#donate"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 flex items-center justify-center px-6 py-3 bg-green-700 text-white font-semibold rounded-full hover:bg-green-800 transition-all"
                >
                  Donate Now
                </a>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
