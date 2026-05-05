"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, type Variants } from "framer-motion";

const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const coursesLinks = [
    { name: "English 1-year Program", slug: "/courses/english-advanced" },
    { name: "English 6-months Program", slug: "/courses/english-prep" },
    { name: "German Language", slug: "/courses/german-language" },
    { name: "Forex Trading", slug: "/courses/forex-trading" },
    { name: "AI Tools", slug: "/courses/ai-tools" },
  ];

  const companyLinks = [
    { name: "About Us", slug: "/about" },
    { name: "Our Team", slug: "/team" },
    { name: "Blog", slug: "/blog" },
    { name: "Careers", slug: "/careers" },
    { name: "Contact", slug: "/contact" },
  ];

  const communityLinks = [
    {
      name: "WhatsApp Channel",
      slug: "https://whatsapp.com/channel/your-channel",
    },
    { name: "Telegram Channel", slug: "https://t.me/your-channel" },
    { name: "Telegram Group", slug: "https://t.me/your-group" },
    { name: "LinkedIn", slug: "https://linkedin.com/company/your-company" },
    { name: "Facebook", slug: "https://facebook.com/your-page" },
  ];

  const springConfig = { stiffness: 100, damping: 20 };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", ...springConfig },
    },
  };

  return (
    <motion.footer
      ref={ref}
      className="w-full transition-colors duration-300"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ type: "spring", stiffness: 80, damping: 22 }}
    >
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        {/* Top Section - CTA and Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-20 md:mb-32">
          {/* Left - CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={
              isInView
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 40, filter: "blur(8px)" }
            }
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 20,
              delay: 0,
            }}
          >
            <div className="md:col-span-1 flex items-center md:items-start gap-4">
              <Image src="/images/logo.PNG" alt="Logo" width={48} height={48} />
              <h3
                className="text-2xl items-center justify-center font-medium tracking-tight"
                style={{ color: "var(--nav-color)" }}
              >
                NoorixAI Academy
              </h3>
            </div>
            <p className="mt-3 max-w-2xs">
              A scientific innovation and a powerful step toward the world of
              technology. Learn. Grow. Build your future intelligently.
            </p>
          </motion.div>

          {/* Middle - Courses */}
          <motion.div
            className="flex flex-col space-y-3"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.span
              className="text-base font-bold opacity-80"
              style={{ color: "var(--nav-color)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={
                isInView ? { opacity: 0.8, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ type: "spring", ...springConfig, delay: 0.05 }}
            >
              Courses
            </motion.span>
            {coursesLinks.map((item) => (
              <AnimatedLink
                key={item.slug}
                href={item.slug}
                variants={itemVariants}
              >
                {item.name}
              </AnimatedLink>
            ))}
          </motion.div>

          {/* Right - Company */}
          <motion.div
            className="flex flex-col space-y-3"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.span
              className="text-base font-bold opacity-80"
              style={{ color: "var(--nav-color)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={
                isInView ? { opacity: 0.8, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ type: "spring", ...springConfig, delay: 0.15 }}
            >
              Company
            </motion.span>
            {companyLinks.map((item) => (
              <AnimatedLink
                key={item.slug}
                href={item.slug}
                variants={itemVariants}
              >
                {item.name}
              </AnimatedLink>
            ))}
          </motion.div>
        </div>

        {/* Giant Logo Text */}
        <motion.div
          className="relative mb-10 md:mb-24 select-none"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={
            isInView
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.9, y: 30 }
          }
          transition={{
            type: "spring",
            stiffness: 60,
            damping: 18,
            delay: 0.3,
          }}
        >
          <h1
            className="text-[15vw] font-bold leading-[0.85] text-center pb-4"
            style={{ color: "var(--nav-color)" }}
          >
            NoorixAI
          </h1>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-8 border-t"
          style={{ borderColor: "var(--nav-color)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            delay: 0.4,
          }}
        >
          {/* Brand */}
          <span
            className="text-lg font-medium"
            style={{ color: "var(--nav-color)" }}
          >
            Academy
          </span>

          {/* Community Links */}
          <motion.div
            className="flex flex-wrap gap-6 text-sm"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {communityLinks.map((item) => (
              <AnimatedLink
                key={item.slug}
                href={item.slug}
                external
                variants={itemVariants}
              >
                {item.name}
              </AnimatedLink>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

/* Animated Link Component — no hover slide, just entrance animation */
const AnimatedLink = ({
  href,
  children,
  external = false,
  variants,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  variants?: Variants;
}) => {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="footer-link text-base font-medium w-fit"
      style={{ color: "var(--nav-color)" }}
      variants={variants}
    >
      {children}
    </motion.a>
  );
};

export default Footer;
