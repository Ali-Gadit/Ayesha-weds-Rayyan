"use client";

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";

interface EntranceGateProps {
  ready: boolean;
  onOpen: () => void;
}

export default function EntranceGate({ ready, onOpen }: EntranceGateProps) {
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleOpen = () => {
    if (opening || !ready) return;
    setOpening(true);
    onOpen();

    window.setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 95,
        origin: { y: 0.55 },
        colors: ["#FFF8EC", "#E3C28E", "#E6B4A8", "#C89D58"],
      });
    }, 650);

    window.setTimeout(() => {
      setDismissed(true);
    }, 1850);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: 0.9, delay: opening ? 0.95 : 0, ease: "easeInOut" }}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label="Open wedding invitation"
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-[#FAF3E8] select-none"
        >
          {/* Warm sunlit pearl & rose-blush radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(255,252,247,1) 0%, rgba(246,232,216,0.92) 52%, rgba(235,212,196,0.96) 100%)",
            }}
          />

          {/* Blush Champagne Silk Curtains */}
          <motion.div
            animate={opening ? { x: "-105%" } : { x: "0%" }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute top-0 left-0 z-20 h-full w-1/2"
            style={{
              background:
                "linear-gradient(90deg, #E8CDC3 0%, #F5E5DD 58%, #EED5CA 100%)",
              boxShadow: "inset -24px 0 45px rgba(156,114,53,0.16)",
            }}
          >
            <div className="h-full w-full opacity-35 [background-image:repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(181,137,71,0.12)_30px,transparent_36px)]" />
          </motion.div>

          <motion.div
            animate={opening ? { x: "105%" } : { x: "0%" }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute top-0 right-0 z-20 h-full w-1/2"
            style={{
              background:
                "linear-gradient(270deg, #E8CDC3 0%, #F5E5DD 58%, #EED5CA 100%)",
              boxShadow: "inset 24px 0 45px rgba(156,114,53,0.16)",
            }}
          >
            <div className="h-full w-full opacity-35 [background-image:repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(181,137,71,0.12)_30px,transparent_36px)]" />
          </motion.div>

          {/* Ivory & Brushed-Gold Palace Double Doors */}
          <div
            className="relative z-30 flex h-[76vh] max-h-[620px] w-[300px] sm:w-[370px]"
            style={{ perspective: "1400px" }}
          >
            {/* Left Door */}
            <motion.div
              animate={
                opening
                  ? { rotateY: -108, opacity: 0.35 }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{ duration: 1.55, ease: [0.76, 0, 0.24, 1] }}
              style={{ transformOrigin: "left center" }}
              className="relative h-full w-1/2 rounded-tl-[160px] border-2 border-r-0 border-[#C89D58]/60 bg-gradient-to-br from-[#FFFDF9] via-[#FAF2E6] to-[#F1E2CE] shadow-[0_24px_60px_rgba(124,91,48,0.18)]"
            >
              <div className="absolute inset-3 rounded-tl-[148px] border border-[#C89D58]/35" />
              <div className="absolute inset-6 rounded-tl-[135px] border border-[#C89D58]/20" />
              <div className="absolute top-1/2 right-2 h-10 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F9EBD2] via-[#C89D58] to-[#9C7235] shadow-md" />
            </motion.div>

            {/* Right Door */}
            <motion.div
              animate={
                opening
                  ? { rotateY: 108, opacity: 0.35 }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{ duration: 1.55, ease: [0.76, 0, 0.24, 1] }}
              style={{ transformOrigin: "right center" }}
              className="relative h-full w-1/2 rounded-tr-[160px] border-2 border-l-0 border-[#C89D58]/60 bg-gradient-to-bl from-[#FFFDF9] via-[#FAF2E6] to-[#F1E2CE] shadow-[0_24px_60px_rgba(124,91,48,0.18)]"
            >
              <div className="absolute inset-3 rounded-tr-[148px] border border-[#C89D58]/35" />
              <div className="absolute inset-6 rounded-tr-[135px] border border-[#C89D58]/20" />
              <div className="absolute top-1/2 left-2 h-10 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F9EBD2] via-[#C89D58] to-[#9C7235] shadow-md" />
            </motion.div>
          </div>

          {/* Center Rotating Mandala Filigree + Pearl & Gold Wax Seal */}
          <motion.div
            animate={
              opening
                ? { scale: 1.18, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute z-40 flex flex-col items-center text-center"
          >
            <div className="relative flex items-center justify-center">
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                viewBox="0 0 160 160"
                className="pointer-events-none absolute h-40 w-40 text-[#C89D58]/55"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="64"
                  stroke="currentColor"
                  strokeWidth="0.6"
                />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <path
                    key={deg}
                    d="M80 6 L84 18 L80 22 L76 18 Z"
                    fill="currentColor"
                    transform={`rotate(${deg} 80 80)`}
                  />
                ))}
              </motion.svg>

              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C89D58]/80 bg-gradient-to-br from-[#FFFDF9] via-[#FBF1E3] to-[#EEDAC0] shadow-[0_14px_40px_rgba(156,114,53,0.28)]"
              >
                <div className="absolute inset-1.5 rounded-full border border-dashed border-[#B88C4A]/45" />
                <span className="font-script text-3xl text-[#8D6328]">
                  {WEDDING_DATA.couple.monogram}
                </span>
              </motion.div>
            </div>

            <p className="font-script gold-shimmer-text mt-8 text-5xl sm:text-6xl">
              {ready ? "Tap to Open" : "Preparing..."}
            </p>
            <div className="mt-3 flex items-center gap-2 text-[#8D6328]">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="font-sans-clean text-[10px] font-semibold tracking-[0.42em] uppercase">
                {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
              </span>
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <p className="font-serif-editorial mt-2 text-xs italic tracking-wider text-[#5C4A42]/75">
              {ready ? "A Royal Celebration Awaits" : "Loading your invitation..."}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
