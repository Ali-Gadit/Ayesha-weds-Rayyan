"use client";

import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Check, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

export default function RsvpSection() {
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    WEDDING_DATA.events.map((e) => e.title)
  );
  const [wishes, setWishes] = useState("");

  const toggleEvent = (title: string) => {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const handleWhatsAppRsvp = () => {
    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#FFF8EC", "#E3C28E", "#E6B4A8", "#25D366"],
    });

    const eventsText =
      selectedEvents.length > 0
        ? selectedEvents.join(", ")
        : "the wedding celebrations";
    const namePart = guestName.trim()
      ? `My name is ${guestName.trim()}. `
      : "";
    const wishPart = wishes.trim()
      ? `\n\nBlessing for ${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom}: "${wishes.trim()}"`
      : "";

    const msg = `Assalamu Alaikum! ${namePart}I am delighted to confirm attendance (${guestCount} guest${guestCount === "1" ? "" : "s"}) for ${eventsText} celebrating ${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom}.${wishPart}`;

    const url = `https://wa.me/${WEDDING_DATA.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rsvp" className="relative z-10 px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="luxury-glass mx-auto max-w-2xl rounded-[28px] p-8 sm:p-12"
      >
        <div className="text-center">
          <p className="font-sans-clean text-[10px] font-semibold tracking-[0.34em] text-[#9C7235] uppercase">
            Kindly Reply
          </p>
          <h2 className="font-script gold-shimmer-text mt-2 text-5xl sm:text-6xl">
            RSVP &amp; Blessings
          </h2>
          <p className="font-serif-editorial mt-2 text-base italic text-[#5C4A42]">
            {WEDDING_DATA.contact.hostLabel}
          </p>
          <GoldDivider className="my-6" />
        </div>

        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="guest-name"
                className="font-sans-clean mb-1.5 block text-[10px] font-semibold tracking-[0.2em] text-[#8D6328] uppercase"
              >
                Your Name
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Auntie Salma & Family"
                className="font-serif-editorial w-full rounded-xl border border-[#C89D58]/35 bg-white/85 px-4 py-3 text-base text-[#2C221E] placeholder:text-[#5C4A42]/40 focus:border-[#9C7235] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="guest-count"
                className="font-sans-clean mb-1.5 block text-[10px] font-semibold tracking-[0.2em] text-[#8D6328] uppercase"
              >
                Guests
              </label>
              <select
                id="guest-count"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="font-sans-clean w-full rounded-xl border border-[#C89D58]/35 bg-white/85 px-4 py-3 text-sm text-[#2C221E] focus:border-[#9C7235] focus:outline-none"
              >
                {["1", "2", "3", "4", "5", "6+"].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === "1" ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <p className="font-sans-clean mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#8D6328] uppercase">
              {WEDDING_DATA.events.length === 1
                ? "Confirming For"
                : "Events Attending"}
            </p>
            <div className="flex flex-wrap gap-2">
              {WEDDING_DATA.events.map((ev) => {
                const active = selectedEvents.includes(ev.title);
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => toggleEvent(ev.title)}
                    className={`font-sans-clean inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-medium tracking-wider transition ${
                      active
                        ? "border-[#9C7235] bg-[#F5E6DC] text-[#2C221E] shadow-sm"
                        : "border-[#C89D58]/25 bg-white/60 text-[#5C4A42]/75 hover:border-[#C89D58]/60"
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5 text-[#9C7235]" />}
                    {ev.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="guest-wishes"
              className="font-sans-clean mb-1.5 block text-[10px] font-semibold tracking-[0.2em] text-[#8D6328] uppercase"
            >
              A Dua or Note for {WEDDING_DATA.couple.bride} (Optional)
            </label>
            <textarea
              id="guest-wishes"
              rows={2}
              value={wishes}
              onChange={(e) => setWishes(e.target.value)}
              placeholder="May Allah bless this union with endless love and barakah..."
              className="font-serif-editorial w-full rounded-xl border border-[#C89D58]/35 bg-white/85 px-4 py-3 text-base text-[#2C221E] placeholder:text-[#5C4A42]/40 focus:border-[#9C7235] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={handleWhatsAppRsvp}
              className="font-sans-clean inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#22B95A] to-[#1DA851] px-6 py-4 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-lg shadow-[#25D366]/25 transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm via WhatsApp
              <Send className="h-3.5 w-3.5" />
            </button>

            <a
              href={`tel:${WEDDING_DATA.contact.phoneTel}`}
              className="font-sans-clean inline-flex items-center justify-center gap-2 rounded-full border border-[#B88C4A] bg-gradient-to-r from-[#D5AF74] to-[#C29550] px-6 py-4 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-md shadow-[#B88C4A]/20 transition hover:brightness-105"
            >
              <Phone className="h-4 w-4" />
              {WEDDING_DATA.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
