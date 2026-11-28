"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.65"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="story" className="relative z-10 px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-sans-clean text-[10px] font-semibold tracking-[0.34em] text-[#9C7235] uppercase">
            Written in the Stars
          </p>
          <h2 className="font-script gold-shimmer-text mt-2 text-5xl sm:text-6xl">
            Their Journey
          </h2>
          <GoldDivider className="mt-5" />
        </motion.div>

        <div ref={containerRef} className="relative mt-14">
          {/* Background vertical track */}
          <div className="absolute top-0 bottom-0 left-5 w-[1px] bg-[#C89D58]/20 md:left-1/2 md:-translate-x-1/2" />
          {/* Scroll-drawn gold thread */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-gradient-to-b from-[#DFB87A] via-[#9C7235] to-[#DFB87A] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {WEDDING_DATA.storyMilestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.75, delay: idx * 0.1 }}
                  className={`relative flex flex-col pl-12 md:w-1/2 md:pl-0 ${
                    isLeft
                      ? "md:mr-auto md:pr-12 md:text-right"
                      : "md:ml-auto md:pl-12 md:text-left"
                  }`}
                >
                  {/* Node medallion */}
                  <div
                    className={`absolute top-6 left-5 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#9C7235] bg-[#FFFDF9] shadow-sm md:left-auto ${
                      isLeft
                        ? "md:-right-2 md:translate-x-0"
                        : "md:-left-2 md:translate-x-0"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C89D58]" />
                  </div>

                  <div className="luxury-glass rounded-2xl p-6 sm:p-7">
                    <div
                      className={`flex items-center gap-2 ${
                        isLeft ? "md:justify-end" : "justify-start"
                      }`}
                    >
                      <span className="font-sans-clean text-[10px] font-semibold tracking-[0.26em] text-[#9C7235] uppercase">
                        {item.phase}
                      </span>
                    </div>
                    <h3 className="font-script mt-1 text-3xl leading-[1.4] text-[#2C221E] sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="font-serif-editorial mt-2 text-base leading-relaxed text-[#5C4A42]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
