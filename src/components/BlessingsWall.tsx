"use client";

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { type FamilyBlessing, WEDDING_DATA } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

const STORAGE_KEY = "wedding-family-blessings-v1";

export default function BlessingsWall() {
  const [blessings, setBlessings] = useState<FamilyBlessing[]>(
    WEDDING_DATA.initialBlessings
  );
  const [author, setAuthor] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [justPosted, setJustPosted] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FamilyBlessing[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBlessings([...parsed, ...WEDDING_DATA.initialBlessings]);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newEntry: FamilyBlessing = {
      id: `custom-${Date.now()}`,
      author: author.trim(),
      relation: relation.trim() || "Family & Well-Wisher",
      message: message.trim(),
    };

    setBlessings((prev) => [newEntry, ...prev]);

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const existing = saved ? (JSON.parse(saved) as FamilyBlessing[]) : [];
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([newEntry, ...existing])
      );
    } catch {
      // Ignore storage errors
    }

    confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.72 },
      colors: ["#FFF8EC", "#E3C28E", "#E6B4A8", "#C89D58"],
    });

    setAuthor("");
    setRelation("");
    setMessage("");
    setJustPosted(true);
    window.setTimeout(() => setJustPosted(false), 3000);
  };

  return (
    <section id="duas" className="relative z-10 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-sans-clean text-[10px] font-semibold tracking-[0.34em] text-[#9C7235] uppercase">
            Keepsake Wishes
          </p>
          <h2 className="font-script gold-shimmer-text mt-2 text-5xl sm:text-6xl">
            Duas &amp; Family Blessings
          </h2>
          <GoldDivider className="mt-5" />
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Form to post a keepsake blessing */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="luxury-glass flex flex-col justify-between rounded-[24px] p-7 lg:col-span-2"
          >
            <div>
              <div className="flex items-center gap-2 text-[#9C7235]">
                <Sparkles className="h-4 w-4" />
                <span className="font-sans-clean text-[10px] font-semibold tracking-[0.24em] uppercase">
                  Sign the Wall
                </span>
              </div>
              <h3 className="font-script mt-2 text-3xl text-[#2C221E]">
                Leave a Blessing for {WEDDING_DATA.couple.bride}
              </h3>

              <div className="mt-5 space-y-3.5">
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your Name (e.g. Khala Rehana)"
                  className="font-serif-editorial w-full rounded-xl border border-[#C89D58]/35 bg-white/85 px-4 py-2.5 text-base text-[#2C221E] placeholder:text-[#5C4A42]/45 focus:border-[#9C7235] focus:outline-none"
                />
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="Relation (e.g. Aunt, Cousin, Friend)"
                  className="font-serif-editorial w-full rounded-xl border border-[#C89D58]/35 bg-white/85 px-4 py-2.5 text-base text-[#2C221E] placeholder:text-[#5C4A42]/45 focus:border-[#9C7235] focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a heartfelt dua or memory..."
                  className="font-serif-editorial w-full rounded-xl border border-[#C89D58]/35 bg-white/85 px-4 py-2.5 text-base text-[#2C221E] placeholder:text-[#5C4A42]/45 focus:border-[#9C7235] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <button
                type="submit"
                className="font-sans-clean inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D5AF74] to-[#B88C4A] px-5 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase shadow-md shadow-[#B88C4A]/20 transition hover:brightness-105"
              >
                <Heart className="h-3.5 w-3.5" />
                Post Blessing
              </button>
              {justPosted && (
                <p className="font-sans-clean mt-2 text-center text-[10px] font-semibold tracking-widest text-[#9C7235] uppercase">
                  ✨ Blessing added to the wall!
                </p>
              )}
            </div>
          </motion.form>

          {/* Blessings Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            <AnimatePresence initial={false}>
              {blessings.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4 }}
                  className="luxury-glass flex flex-col justify-between rounded-[22px] p-6"
                >
                  <p className="font-serif-editorial text-lg leading-relaxed italic text-[#2C221E]">
                    &ldquo;{item.message}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-[#C89D58]/20 pt-3">
                    <p className="font-sans-clean text-xs font-semibold tracking-wider text-[#2C221E]">
                      {item.author}
                    </p>
                    <p className="font-sans-clean text-[10px] tracking-[0.18em] text-[#9C7235] uppercase">
                      {item.relation}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
