"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export default function CountdownSection() {
  const [time, setTime] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    setTime(getTimeLeft(WEDDING_DATA.targetIsoDate));
    const id = window.setInterval(() => {
      setTime(getTimeLeft(WEDDING_DATA.targetIsoDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="relative z-10 px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="mx-auto max-w-2xl"
      >
        <h2 className="font-script gold-shimmer-text text-5xl sm:text-6xl">
          Counting Down to Forever
        </h2>
        <p className="font-sans-clean mt-2 text-[10px] font-semibold tracking-[0.32em] text-[#9C7235] uppercase">
          {WEDDING_DATA.dateSummary}
        </p>

        {time.isPast ? (
          <div className="luxury-glass mx-auto mt-10 max-w-md rounded-2xl p-8">
            <p className="font-script text-4xl text-[#9C7235]">
              The Celebrations Have Begun!
            </p>
            <p className="font-serif-editorial mt-2 text-lg text-[#5C4A42]">
              Thank you for blessing the couple with your presence and prayers.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {units.map((u) => {
              const formatted = String(u.value).padStart(2, "0");
              return (
                <div
                  key={u.label}
                  className="luxury-glass relative overflow-hidden rounded-2xl px-4 py-6"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C89D58]/60 to-transparent" />
                  <div className="relative flex h-12 items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formatted}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="font-sans-clean tabular-nums text-3xl font-bold text-[#2C221E] sm:text-4xl"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="font-sans-clean mt-2 text-[10px] font-semibold tracking-[0.26em] text-[#9C7235] uppercase">
                    {u.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
