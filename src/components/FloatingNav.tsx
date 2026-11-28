"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "Story", href: "#story" },
  { label: "Reveal", href: "#reveal" },
  { label: "Rukhsati", href: "#events" },
];

export default function FloatingNav({ visible }: { visible: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top golden scroll-progress ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-40 h-[3px] origin-left bg-gradient-to-r from-[#DFB87A] via-[#9C7235] to-[#E2A99C]"
      />

      {visible && (
        <motion.nav
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          aria-label="Invitation sections"
          className="luxury-glass fixed bottom-4 left-1/2 z-40 flex max-w-[95vw] -translate-x-1/2 items-center rounded-full px-3 py-1.5 shadow-xl"
        >
          <div className="no-scrollbar flex items-center gap-0.5 overflow-x-auto">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans-clean shrink-0 rounded-full px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#5C4A42] uppercase transition hover:bg-[#F5E6DC] hover:text-[#2C221E] sm:px-3.5"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </>
  );
}
