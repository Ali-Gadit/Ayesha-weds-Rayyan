"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

export default function BlessingSection() {
  return (
    <section id="blessing" className="relative z-10 px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="luxury-glass relative mx-auto max-w-2xl overflow-hidden rounded-[28px] px-8 py-12 text-center sm:px-14 sm:py-16"
      >
        {/* Corner accents */}
        <div className="pointer-events-none absolute top-4 left-4 h-6 w-6 border-t border-l border-[#B88C4A]/45" />
        <div className="pointer-events-none absolute top-4 right-4 h-6 w-6 border-t border-r border-[#B88C4A]/45" />
        <div className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b border-l border-[#B88C4A]/45" />
        <div className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b border-r border-[#B88C4A]/45" />

        <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#B88C4A]/35 bg-[#F5E6DC] text-[#9C7235]">
          <Heart className="h-4 w-4" />
        </div>

        <p className="font-serif-editorial text-xl leading-relaxed italic text-[#2C221E] sm:text-2xl">
          &ldquo;{WEDDING_DATA.blessingQuote}&rdquo;
        </p>
        <p className="font-sans-clean mt-4 text-[10px] font-semibold tracking-[0.3em] text-[#9C7235] uppercase">
          {WEDDING_DATA.blessingSource}
        </p>

        <GoldDivider className="my-8" />

        <p className="font-serif-editorial text-lg leading-relaxed text-[#5C4A42] sm:text-xl">
          {WEDDING_DATA.familyNote}
        </p>

        <div className="mt-7 border-t border-[#C89D58]/20 pt-6">
          <p className="font-sans-clean mb-2 text-[9px] font-semibold tracking-[0.3em] text-[#9C7235] uppercase">
            With Warm Regards From
          </p>
          <div className="space-y-1">
            {WEDDING_DATA.welcomingHosts.map((host) => (
              <p
                key={host}
                className="font-serif-editorial text-sm font-medium text-[#4A3A33]"
              >
                {host}
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
