"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { courses, type Course } from "@/lib/courses";

const CourseCard = ({ course, index }: { course: Course; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const y = useSpring(0, { stiffness: 300, damping: 30 });
  const scale = useSpring(1, { stiffness: 400, damping: 25 });
  const shadowOpacity = useSpring(0, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (isHovered) {
      y.set(-10);
      scale.set(1.02);
      shadowOpacity.set(0.6);
    } else {
      y.set(0);
      scale.set(1);
      shadowOpacity.set(0);
    }
  }, [isHovered, y, scale, shadowOpacity]);

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    router.push(`/courses/${course.slug}`);
  };

  return (
    <motion.div
      ref={ref}
      className="relative group rounded-2xl cursor-pointer h-full will-change-transform"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.08,
      }}
      style={{ y, scale }}
    >
      {/* Primary Gradient Shadow */}
      <motion.div
        className="absolute -inset-1 rounded-2xl pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, #22d3ee, #3b82f6, #a855f7, #4ade80)",
          filter: "blur(16px)",
          opacity: shadowOpacity,
          scale: 0.96,
        }}
      />

      {/* Secondary Shadow Layer */}
      <motion.div
        className="absolute -inset-2 rounded-2xl pointer-events-none"
        style={{
          background: "linear-gradient(225deg, #4ade80, #22d3ee, #60a5fa)",
          filter: "blur(24px)",
          opacity: useTransform(shadowOpacity, (v) => v * 0.5),
          scale: 0.94,
        }}
      />

      {/* Card Content */}
      <div
        className="relative rounded-2xl overflow-hidden z-10 h-full flex flex-col"
        style={{
          backgroundColor: isDark ? "#111111" : "#f0f0f5",
        }}
      >
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <motion.img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover will-change-transform"
            animate={{ scale: isHovered ? 1.08 : 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          />

          {/* Gradient Overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2), transparent)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />

          {/* Tag */}
          <motion.span
            className="absolute top-4 left-4 px-3 py-1.5 text-xs font-medium rounded-md backdrop-blur-sm shadow-sm bg-black/50 text-white"
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={
              isInView
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: -20, scale: 0.9 }
            }
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
              delay: index * 0.08 + 0.2,
            }}
          >
            {course.tag}
          </motion.span>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col grow">
          <motion.h3
            className="text-xl font-semibold mb-3 leading-snug"
            style={{ color: "var(--nav-color)" }}
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 20,
              delay: index * 0.08 + 0.15,
            }}
          >
            {course.title}
          </motion.h3>

          <motion.p
            className="text-sm leading-relaxed mb-6 grow"
            style={{ color: "var(--nav-color)", opacity: 0.7 }}
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 0.7, y: 0 } : { opacity: 0, y: 12 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 20,
              delay: index * 0.08 + 0.22,
            }}
          >
            {course.description}
          </motion.p>

          {/* Arrow and Link Text */}
          <div className="flex items-center mt-auto overflow-hidden">
            <motion.span
              className="font-medium text-sm whitespace-nowrap"
              style={{ color: "var(--nav-color)" }}
              initial={{ opacity: 0, width: 0 }}
              animate={{
                opacity: isHovered ? 1 : 0,
                width: isHovered ? "auto" : 0,
              }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {course.linkText}
            </motion.span>

            <motion.div
              className="flex items-center justify-center shrink-0 ml-1"
              animate={{ x: isHovered ? 6 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                style={{ color: "var(--nav-color)" }}
              >
                <path
                  d="M4 10H16M16 10L11 5M16 10L11 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Courses = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <section id="courses" className="relative py-20 px-6 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--nav-color)" }}
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            animate={
              isHeaderInView
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 50, filter: "blur(10px)" }
            }
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 20,
            }}
          >
            Our Courses
          </motion.h2>

          <motion.p
            className="text-lg max-w-3xl"
            style={{ color: "var(--nav-color)" }}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={
              isHeaderInView
                ? { opacity: 0.7, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 30, filter: "blur(8px)" }
            }
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 20,
              delay: 0.12,
            }}
          >
            Everything you need to start learning, improving, and advancing —
            all in one place.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
