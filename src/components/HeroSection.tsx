"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

interface HeroSectionProps {
  revealed: boolean;
}

export default function HeroSection({ revealed }: HeroSectionProps) {
  const animateState = revealed ? "visible" : "hidden";

  const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      {/* Subtle architectural arch SVG drawn in warm champagne gold */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-55">
        <svg
          viewBox="0 0 420 620"
          className="h-[88vh] max-h-[760px] w-auto"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M25 600 V220 C25 100, 115 22, 210 22 C305 22, 395 100, 395 220 V600"
            stroke="url(#heroArchGradLight)"
            strokeWidth="1.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              revealed
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{ duration: 2.2, delay: 0.4, ease: "easeInOut" }}
          />
          <motion.path
            d="M45 585 V225 C45 120, 125 46, 210 46 C295 46, 375 120, 375 225 V585"
            stroke="url(#heroArchGradLight)"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              revealed
                ? { pathLength: 1, opacity: 0.7 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{ duration: 2.4, delay: 0.6, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient
              id="heroArchGradLight"
              x1="0"
              y1="0"
              x2="420"
              y2="620"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#B88C4A" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#D6A962" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#B88C4A" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtle sunlit ivory aura so text stays crisp over the floating 3D couple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,253,249,0.9) 0%, rgba(242,216,184,0.25) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-2xl">
        <motion.p
          custom={0.45}
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          dir="rtl"
          lang="ar"
          className="font-arabic mb-3 inline-block px-4 py-3 text-3xl leading-[2.1] text-[#8D6328] drop-shadow-[0_1px_10px_rgba(200,157,88,0.25)] sm:text-4xl"
        >
          {WEDDING_DATA.bismillahArabic}
        </motion.p>

        <motion.p
          custom={0.65}
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          className="font-sans-clean mx-auto max-w-md text-[11px] font-medium leading-relaxed tracking-[0.28em] text-[#5C4A42]/80 uppercase"
        >
          {WEDDING_DATA.welcomeEyebrow}
        </motion.p>

        <motion.div
          custom={0.85}
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          className="mt-6"
        >
          <h1 className="font-script gold-shimmer-text text-7xl leading-[1.35] sm:text-8xl md:text-9xl">
            {WEDDING_DATA.couple.bride}
          </h1>
          <p className="font-serif-editorial mt-1 text-sm font-medium tracking-widest text-[#8D6328] uppercase">
            {WEDDING_DATA.couple.brideParents}
          </p>
        </motion.div>

        <motion.div
          custom={1.0}
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          className="my-1"
        >
          <span className="font-script text-5xl text-[#B88C4A] sm:text-6xl">
            &amp;
          </span>
        </motion.div>

        <motion.div
          custom={1.15}
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
        >
          <h1 className="font-script gold-shimmer-text text-7xl leading-[1.35] sm:text-8xl md:text-9xl">
            {WEDDING_DATA.couple.groom}
          </h1>
          <p className="font-serif-editorial mt-1 text-sm font-medium tracking-widest text-[#8D6328] uppercase">
            {WEDDING_DATA.couple.groomParents}
          </p>
        </motion.div>

        <GoldDivider className="my-8" />

        <motion.div
          custom={1.35}
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          className="inline-flex items-center gap-3 rounded-full border border-[#B88C4A]/35 bg-white/75 px-6 py-2 shadow-sm backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B88C4A]" />
          <span className="font-sans-clean text-[11px] font-semibold tracking-[0.25em] text-[#2C221E] uppercase">
            {WEDDING_DATA.dateSummary}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#B88C4A]" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#blessing"
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 0.8 } : { opacity: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#8D6328] transition-opacity hover:opacity-100"
      >
        <span className="font-sans-clean text-[9px] font-semibold tracking-[0.38em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
