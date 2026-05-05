"use client";

import Navbar from "./Navbar";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLenis } from "@/components/LenisProvider";

/* ─── Floating Card Component ─── */
const FloatingCard = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    className={`absolute hidden xl:block pointer-events-none ${className}`}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: [0, -10, 0], rotate: [0, 1.5, -1.5, 0] }}
    transition={{
      opacity: { duration: 1, delay: delay + 0.3 },
      y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay },
      rotate: { duration: 9, repeat: Infinity, ease: "easeInOut", delay },
    }}
  >
    <div
      className="p-4 rounded-2xl backdrop-blur-xl border shadow-2xl"
      style={{
        backgroundColor: "var(--card-bg, rgba(128,128,128,0.08))",
        borderColor: "var(--card-border, rgba(128,128,128,0.12))",
      }}
    >
      {children}
    </div>
  </motion.div>
);

/* ─── Main Component ─── */

const Hero = () => {
  const [isHovered, setIsHovered] = useState(false);
  const lenis = useLenis();

  const handleScrollToCourses = () => {
    lenis?.scrollTo("#courses", { offset: -80 }); // offset accounts for fixed navbar
  };

  /* Animation variants */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      {/* ═══ Background Layer ═══ */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 70% 50% at 50% 35%, transparent 0%, var(--background) 100%)`,
          }}
        />
      </div>

      <Navbar />

      {/* ═══ Content ═══ */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 sm:px-6 text-center pt-28 pb-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-sm font-medium backdrop-blur-md"
            style={{
              backgroundColor: "var(--badge-bg, rgba(99,91,255,0.08))",
              borderColor: "var(--badge-border, rgba(99,91,255,0.15))",
              color: "#635bff",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: "#635bff" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: "#635bff" }}
              />
            </span>
            New courses available for 2026
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-5xl leading-[1.05]"
          style={{ color: "var(--nav-color)" }}
        >
          Your Next Chapter{" "}
          <span className="relative inline-block">
            <span style={{ color: "#635bff" }}>Starts</span>
            <motion.svg
              className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-3 sm:h-4"
              viewBox="0 0 200 12"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <motion.path
                d="M2 8C50 2 150 2 198 8"
                stroke="#635bff"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1, ease: "easeOut" }}
              />
            </motion.svg>
          </span>{" "}
          Here.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          variants={itemVariants}
          className="mt-8 text-lg sm:text-xl md:text-2xl font-light max-w-2xl leading-relaxed"
          style={{ color: "var(--nav-color)", opacity: 0.6 }}
        >
          Learn skills that open doors — to new countries, new income, and new
          opportunities.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          {/* Primary */}
          <button
            onClick={handleScrollToCourses}
            className="group relative px-6 py-3 rounded-xl text-white font-semibold text-lg cursor-pointer flex items-center gap-3 overflow-hidden shadow-lg transition-transform! duration-500! ease-out! hover:scale-105! active:scale-95!"
            style={{ backgroundColor: "#635bff" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(99,91,255,0.7) 0%, transparent 70%)",
              }}
            />
            <span className="relative z-10">Explore Courses</span>
            <motion.span
              className="relative z-10"
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.span>
          </button>
        </motion.div>

        {/* ═══ Floating Decorative Cards ═══ */}
        <FloatingCard className="top-[20%] left-[6%] 2xl:left-[12%]" delay={0}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: "#635bff" }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div className="text-left">
              <div
                className="text-sm font-semibold"
                style={{ color: "var(--nav-color)" }}
              >
                Development
              </div>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard
          className="bottom-[28%] right-[6%] 2xl:right-[12%]"
          delay={1.5}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-pink-500 to-orange-400 flex items-center justify-center text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 20V10M12 20V4M6 20v-4" />
              </svg>
            </div>
            <div className="text-left">
              <div
                className="text-sm font-semibold"
                style={{ color: "var(--nav-color)" }}
              >
                Marketing
              </div>
            </div>
          </div>
        </FloatingCard>

        {/* ─── Language Card ─── */}
        <FloatingCard
          className="top-[38%] right-[10%] 2xl:right-[14%]"
          delay={2}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </div>
            <div className="text-left">
              <div
                className="text-sm font-semibold"
                style={{ color: "var(--nav-color)" }}
              >
                Language
              </div>
            </div>
          </div>
        </FloatingCard>
      </motion.div>
    </div>
  );
};

export default Hero;
