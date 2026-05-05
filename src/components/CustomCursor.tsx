"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { createContext, useContext, ReactNode } from "react";

interface CursorContextType {
  isDarkSection: boolean;
  setIsDarkSection: (isDark: boolean) => void;
}

const CursorContext = createContext<CursorContextType>({
  isDarkSection: true,
  setIsDarkSection: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [isDarkSection, setIsDarkSection] = useState(true);

  return (
    <CursorContext.Provider value={{ isDarkSection, setIsDarkSection }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}

export function CursorSection({
  children,
  isDark = true,
  className = "",
}: {
  children: ReactNode;
  isDark?: boolean;
  className?: string;
}) {
  const { setIsDarkSection } = useCursor();

  useEffect(() => {
    setIsDarkSection(isDark);
  }, [isDark, setIsDarkSection]);

  return <div className={className}>{children}</div>;
}

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { isDarkSection } = useCursor();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 500, mass: 0.5 };
  const trailingConfig = { damping: 20, stiffness: 200, mass: 0.8 };

  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const trailingX = useSpring(cursorX, trailingConfig);
  const trailingY = useSpring(cursorY, trailingConfig);

  // CRITICAL: Set mounted after hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    const addHoverListeners = () => {
      const clickables = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, label, .cursor-pointer',
      );

      clickables.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true));
        el.addEventListener("mouseleave", () => setIsHovering(false));
      });
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
    };
  }, [cursorX, cursorY, isMounted]);

  // CRITICAL: Return empty placeholder during SSR (first render)
  // This ensures server and client render identical HTML
  if (!isMounted) {
    return (
      <div
        className="fixed top-0 left-0 pointer-events-none z-9999 opacity-0"
        aria-hidden="true"
      />
    );
  }

  // Check touch device only after mount
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  if (isTouchDevice) {
    return null;
  }

  const fillColor = isDarkSection ? "#ffffff" : "#000000";
  const strokeColor = isDarkSection ? "#000000" : "#ffffff";

  return (
    <>
      {/* Trailing glow */}
      <motion.div
        className="fixed top-2 left-0 pointer-events-none z-9997"
        style={{
          x: trailingX,
          y: trailingY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full blur-xl"
          style={{
            backgroundColor: isDarkSection
              ? "rgba(255,255,255,0.5)"
              : "rgba(0,0,0,0.1)",
          }}
          animate={{
            width: isHovering ? 40 : 20,
            height: isHovering ? 40 : 20,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Main Triangle Cursor - SMALLER */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-9999"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.svg
          width={isHovering ? 22 : 18}
          height={isHovering ? 24 : 22}
          viewBox="0 0 28 34"
          fill="none"
          animate={{
            scale: isHovering ? 1.1 : isClicking ? 0.9 : 1,
            rotate: isHovering ? 10 : 0,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
          }}
          className="-rotate-30"
        >
          {/* Outer border (stroke) */}
          <path
            d="M14 2L2 32L14 26.5L26 32L14 2Z"
            stroke={strokeColor}
            strokeWidth="2.5"
            fill={strokeColor}
            strokeLinejoin="round"
          />
          {/* Inner fill */}
          <path d="M14 5L5 30L14 25.5L23 30L14 5Z" fill={fillColor} />
        </motion.svg>
      </motion.div>

      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }

        @media (pointer: coarse) {
          * {
            cursor: auto !important;
          }
        }
      `}</style>
    </>
  );
}
