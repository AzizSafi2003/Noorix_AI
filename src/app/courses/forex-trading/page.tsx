"use client";

import { notFound } from "next/navigation";
import { courses } from "@/lib/courses";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function ForexTradingPage() {
  const [isDark, setIsDark] = useState(false);
  const course = courses.find((c) => c.slug === "forex-trading");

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

  if (!course) {
    notFound();
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden mb-20"
      style={{ backgroundColor: "var(--background)" }}
    >
      <Navbar />

      {/* ═══ Ambient Glow Background (dark mode only) ═══ */}
      {isDark && (
        <>
          {/* Top-left glow */}
          <div
            className="fixed top-0 left-0 w-125 h-125 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
              filter: "blur(60px)",
              transform: "translate(-30%, -30%)",
            }}
          />
          {/* Bottom-right glow */}
          <div
            className="fixed bottom-0 right-0 w-150 h-150 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
              filter: "blur(80px)",
              transform: "translate(30%, 30%)",
            }}
          />
          {/* Center subtle glow */}
          <div
            className="fixed top-1/2 left-1/2 w-200 h-200 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 255,255,0.1) 0%, transparent 60%)",
              filter: "blur(100px)",
              transform: "translate(-50%, -50%)",
            }}
          />
        </>
      )}

      {/* ═══ Main Split Layout ═══ */}
      <div className="min-h-screen flex flex-col lg:flex-row pt-24 lg:pt-28 relative z-10">
        {/* LEFT SIDE — Content */}
        <div className="w-full lg:w-[55%] xl:w-[50%] px-6 md:px-12 lg:px-16 pb-16 flex flex-col">
          <div className="max-w-xl mx-auto lg:mx-0">
            {/* Tag */}
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-md border"
              style={{
                backgroundColor: "var(--badge-bg, rgba(99,91,255,0.08))",
                borderColor: "var(--badge-border, rgba(99,91,255,0.15))",
                color: "#635bff",
              }}
            >
              {course.tag}
            </span>

            {/* Title */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
              style={{ color: "var(--nav-color)" }}
            >
              {course.title}
            </h1>

            {/* Description */}
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ color: "var(--nav-color)", opacity: 0.65 }}
            >
              {course.description}
            </p>

            {/* Quick Stats Row */}
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "rgba(99,91,255,0.1)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#635bff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--nav-color)", opacity: 0.5 }}
                  >
                    Duration
                  </div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--nav-color)" }}
                  >
                    {course.duration}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "rgba(99,91,255,0.1)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#635bff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
                <div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--nav-color)", opacity: 0.5 }}
                  >
                    Lessons
                  </div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--nav-color)" }}
                  >
                    {course.lessons}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "rgba(99,91,255,0.1)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#635bff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--nav-color)", opacity: 0.5 }}
                  >
                    Timeline
                  </div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--nav-color)" }}
                  >
                    {course.timeline}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "rgba(99,91,255,0.1)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#635bff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
                  </svg>
                </div>
                <div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--nav-color)", opacity: 0.5 }}
                  >
                    Teachers
                  </div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--nav-color)" }}
                  >
                    {course.teacher}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              className="w-full py-4 rounded-xl text-white font-semibold text-lg cursor-pointer transition-transform! duration-500! ease-out hover:scale-[1.02] active:scale-[0.98] mb-3"
              style={{
                backgroundColor: "#635bff",
                boxShadow: isDark ? "0 0 30px rgba(99,91,255,0.3)" : "none",
              }}
            >
              Enroll Now
            </button>
          </div>
        </div>

        {/* RIGHT SIDE — Image + What You'll Learn */}
        <div className="w-full lg:w-[45%] xl:w-[50%] px-6 md:px-12 lg:px-16 flex flex-col">
          {/* Image */}
          <div className="relative w-full max-w-lg mx-auto lg:mx-0">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                boxShadow: isDark
                  ? "0 0 60px rgba(255,255,255,0.15), 0 25px 50px -12px rgba(0,0,0,0.5)"
                  : "0 25px 50px -12px rgba(0,0,0,0.25)",
              }}
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-auto object-cover"
              />
            </div>

            <div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px] pointer-events-none"
              style={{
                backgroundColor: isDark
                  ? "rgba(99,91,255,0.25)"
                  : "rgba(99,91,255,0.2)",
              }}
            />
          </div>

          {/* What You'll Learn */}
          <div className="mt-10 w-full max-w-lg mx-auto lg:mx-0">
            <h3
              className="text-lg font-bold mb-5"
              style={{ color: "var(--nav-color)" }}
            >
              What You'll Learn
            </h3>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              {[
                "Technical analysis basics",
                "Risk management strategies",
                "Chart pattern recognition",
                "Fundamental analysis",
                "Trading psychology",
                "Live trading sessions",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg sm:flex-1 sm:min-w-[45%]"
                  style={{
                    backgroundColor: isDark
                      ? "rgba(255,255,255,0.03)"
                      : "var(--card-bg, rgba(128,128,128,0.05))",
                    border: "1px solid rgba(99,91,255,0.1)",
                  }}
                >
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(99,91,255,0.15)" }}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#635bff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span
                    className="text-sm"
                    style={{ color: "var(--nav-color)", opacity: 0.8 }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
