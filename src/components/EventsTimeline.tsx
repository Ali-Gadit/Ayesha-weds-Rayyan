"use client";

import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { WEDDING_DATA, type WeddingEvent } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

function downloadIcs(event: WeddingEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@wedding-invitation`,
    `DTSTART:${event.isoStart}`,
    `DTEND:${event.isoEnd}`,
    `SUMMARY:${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom} — ${event.title}`,
    `DESCRIPTION:${event.subtitle}. Gathering: ${event.gatheringTime}, Dinner: ${event.dinnerTime}. Dress Code: ${event.dressCode}`,
    `LOCATION:${event.venue}, ${event.city}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}-${WEDDING_DATA.couple.bride.toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function EventsTimeline() {
  return (
    <section id="events" className="relative z-10 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-sans-clean text-[10px] font-semibold tracking-[0.34em] text-[#9C7235] uppercase">
            Schedule of Celebrations
          </p>
          <h2 className="font-script gold-shimmer-text mt-2 text-5xl sm:text-6xl">
            Wedding Itinerary
          </h2>
          <GoldDivider className="mt-5" />
        </motion.div>

        <div
          className={`mt-12 grid gap-6 ${
            WEDDING_DATA.events.length === 1
              ? "mx-auto max-w-lg grid-cols-1"
              : WEDDING_DATA.events.length === 2
                ? "mx-auto max-w-3xl md:grid-cols-2"
                : "md:grid-cols-3"
          }`}
        >
          {WEDDING_DATA.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
              className="luxury-glass group relative flex flex-col justify-between overflow-hidden rounded-[24px] p-7 transition-shadow duration-300 hover:shadow-[0_24px_65px_-12px_rgba(156,114,53,0.22)]"
            >
              {/* Top shimmer accent */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C89D58]/80 to-transparent opacity-65 transition-opacity group-hover:opacity-100" />

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-sans-clean rounded-full border border-[#C89D58]/40 bg-[#F5E6DC] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#8D6328] uppercase">
                    {event.day}
                  </span>
                  <span className="font-sans-clean text-xs font-semibold tracking-wider text-[#2C221E]">
                    {event.dateLabel}
                  </span>
                </div>

                <h3 className="font-script mt-5 text-4xl text-[#2C221E]">
                  {event.title}
                </h3>
                <p className="font-serif-editorial mt-1 text-base italic text-[#5C4A42]">
                  {event.subtitle}
                </p>

                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-[#C89D58]/35 via-[#C89D58]/15 to-transparent" />

                <div className="space-y-3 text-sm text-[#4A3A33]">
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7235]" />
                    <div className="font-sans-clean text-xs leading-relaxed">
                      <p>
                        <span className="text-[#8D6328]">GATHERING:</span>{" "}
                        <strong className="text-[#2C221E]">
                          {event.gatheringTime}
                        </strong>
                      </p>
                      <p>
                        <span className="text-[#8D6328]">DINNER:</span>{" "}
                        <strong className="text-[#2C221E]">
                          {event.dinnerTime}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7235]" />
                    <p className="font-serif-editorial text-base leading-snug text-[#2C221E]">
                      {event.venue}, {event.city}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-2.5">
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans-clean inline-flex items-center justify-center gap-2 rounded-full border border-[#C89D58]/50 bg-white/85 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#2C221E] uppercase shadow-sm transition hover:border-[#9C7235] hover:bg-[#FBF3E7]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#9C7235]" />
                  View Location
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcs(event)}
                  className="font-sans-clean inline-flex items-center justify-center gap-2 rounded-full border border-[#C89D58]/30 px-4 py-2 text-[10px] font-medium tracking-[0.18em] text-[#8D6328] uppercase transition hover:border-[#9C7235]/60 hover:bg-[#F5E6DC]/50"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Add to Calendar
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
