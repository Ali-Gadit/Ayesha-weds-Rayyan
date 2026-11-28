"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function AnimatedScrollbar({ visible }: { visible: boolean }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 26,
  });

  // Stretch thumb height & glow dynamically when scrolling fast
  const thumbScaleY = useTransform(smoothVelocity, [-1.5, 0, 1.5], [1.45, 1, 1.45]);
  const thumbTop = useTransform(smoothProgress, [0, 1], ["0%", "88%"]);

  const trackRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let idleTimer: number | null = null;
    const onScroll = () => {
      setIsScrolling(true);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIsScrolling(false), 1100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
    };
  }, []);

  const scrollToPointer = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => scrollToPointer(e.clientY);
    const onUp = () => setIsDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isDragging]);

  if (!visible) return null;

  const active = isScrolling || isDragging;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0.42 }}
      whileHover={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed top-20 right-2 bottom-20 z-40 hidden w-4 items-center justify-center sm:flex"
    >
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          setIsDragging(true);
          scrollToPointer(e.clientY);
        }}
        className="relative h-full w-1.5 cursor-pointer rounded-full bg-[#C89D58]/15"
      >
        <motion.div
          style={{ top: thumbTop, scaleY: thumbScaleY }}
          className={`absolute left-1/2 h-[12%] min-h-[36px] w-2 -translate-x-1/2 origin-center rounded-full bg-gradient-to-b from-[#E5C282] via-[#9C7235] to-[#D9B06A] transition-shadow duration-300 ${
            active
              ? "shadow-[0_0_16px_rgba(184,140,74,0.85)]"
              : "shadow-[0_2px_6px_rgba(156,114,53,0.35)]"
          }`}
        >
          {/* Tiny glowing pearl dot inside the thumb */}
          <span className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFFDF9]" />
        </motion.div>
      </div>
    </motion.div>
  );
}
