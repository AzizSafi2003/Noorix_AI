"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && systemDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.body.dataset.scrollY = scrollY.toString();
    } else {
      const scrollY = document.body.dataset.scrollY || "0";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      window.scrollTo(0, parseInt(scrollY || "0"));
      delete document.body.dataset.scrollY;
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const menuItems = [
    { href: "/", label: "HOME", num: "I." },
    { href: "/courses", label: "COURSES", num: "II." },
    { href: "/profile", label: "PROFILE", num: "III." },
    { href: "/about", label: "ABOUT", num: "IV." },
    { href: "/blog", label: "BLOG", num: "V." },
    { href: "/contact", label: "CONTACT", num: "VI." },
  ];

  if (!mounted) return null;

  // Determine border color based on scroll state and theme
  const getBorderColor = () => {
    if (!isScrolled || isMenuOpen) return "rgba(0, 0, 0, 0)";
    return isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)";
  };

  return (
    <div data-menu-open={isMenuOpen}>
      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{
          y: 0,
          paddingTop: isScrolled && !isMenuOpen ? 8 : 16,
          paddingBottom: isScrolled && !isMenuOpen ? 8 : 16,
          backgroundColor:
            isScrolled && !isMenuOpen && isDark
              ? "rgba(0, 0, 0, 0.5)"
              : "rgba(0, 0, 0, 0)",
          borderBottomColor: getBorderColor(),
        }}
        transition={{
          y: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          paddingTop: { duration: 0.4, ease: "easeInOut" },
          paddingBottom: { duration: 0.4, ease: "easeInOut" },
          backgroundColor: { duration: 0.4, ease: "easeInOut" },
          borderBottomColor: { duration: 0.4, ease: "easeInOut" },
        }}
        style={{
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
        }}
        className={`fixed top-0 left-0 right-0 z-50 md:px-6 ${isScrolled && !isMenuOpen ? "backdrop-blur-md" : ""}`}
      >
        <div className="mx-auto flex items-center justify-between px-6 mt-4">
          {/* Logo */}
          <Link href="/" className="relative z-50 flex items-center gap-4">
            <Image src="/images/logo.PNG" alt="Logo" height={48} width={48} />
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xl font-bold tracking-lighter transition-colors duration-500"
              style={{ color: "var(--nav-color)" }}
            >
              NoorixAI
            </motion.div>
          </Link>

          {/* Right Side Controls */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-10 h-10 rounded-full bg-transparent border flex items-center justify-center transition-colors duration-500 cursor-pointer"
              style={{ borderColor: "var(--nav-border)" }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sun size={18} style={{ color: "var(--nav-color)" }} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: -180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Moon size={18} style={{ color: "var(--nav-color)" }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Menu Toggle */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative z-50 w-10 h-10 rounded-full bg-transparent border flex items-center justify-center transition-colors duration-500 cursor-pointer"
              style={{ borderColor: "var(--nav-border)" }}
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <motion.span
                  animate={{
                    rotate: isMenuOpen ? 45 : 0,
                    y: isMenuOpen ? 0 : -3,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute w-5 h-0.5 transition-colors duration-500"
                  style={{ backgroundColor: "var(--nav-bg)" }}
                />
                <motion.span
                  animate={{
                    rotate: isMenuOpen ? -45 : 0,
                    y: isMenuOpen ? 0 : 3,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute w-5 h-0.5 transition-colors duration-500"
                  style={{ backgroundColor: "var(--nav-bg)" }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
              animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
              exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-0 z-40 bg-[#1a1a1a]"
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="fixed inset-0 z-40 flex items-center overflow-hidden"
            >
              <nav className="flex flex-col items-start pl-16 md:pl-24 gap-2">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-baseline gap-4"
                  >
                    <span className="text-white/40 text-sm font-light w-8">
                      {item.num}
                    </span>

                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="menu-link text-4xl md:text-6xl font-light text-white tracking-wider transition-all hover:tracking-widest duration-500"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Decorative large background text */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.03, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden lg:block"
              >
                <span className="text-[19vw] xl:text-[20vw] font-medium text-white leading-none">
                  MENU
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="fixed bottom-8 left-8 z-40 text-white/60 text-sm"
            >
              <p>Kabul</p>
              <p>Afghanistan</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="fixed bottom-8 right-8 z-40 text-white/60 text-sm text-right"
            >
              <p>© 2026</p>
              <p>All rights reserved</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
