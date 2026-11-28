"use client";

import { motion } from "framer-motion";

export default function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-[#B88C4A]/55 to-[#9C7235] sm:w-28" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        className="text-[#A87D3C]"
        aria-hidden="true"
      >
        <path
          d="M13 1L16.2 9.8L25 13L16.2 16.2L13 25L9.8 16.2L1 13L9.8 9.8L13 1Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="rgba(200,157,88,0.16)"
        />
        <circle cx="13" cy="13" r="2.2" fill="currentColor" />
      </svg>
      <div className="h-[1px] w-16 bg-gradient-to-l from-transparent via-[#B88C4A]/55 to-[#9C7235] sm:w-28" />
    </motion.div>
  );
}
