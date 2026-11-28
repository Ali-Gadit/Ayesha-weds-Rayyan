"use client";

import { Globe, Heart, MessageCircle } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import GoldDivider from "./GoldDivider";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#C89D58]/25 bg-[#F7ECE0]/85 px-6 pt-14 pb-24 text-center backdrop-blur-md">
      <p className="font-script gold-shimmer-text text-5xl">
        {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
      </p>
      <p className="font-serif-editorial mt-2 text-sm font-medium tracking-widest text-[#8D6328] uppercase">
        {WEDDING_DATA.couple.brideParents} &bull; {WEDDING_DATA.couple.groomParents}
      </p>
      <GoldDivider className="my-6" />
      <p className="font-sans-clean text-[10px] font-medium tracking-[0.3em] text-[#5C4A42]/70 uppercase">
        {WEDDING_DATA.dateSummary} &bull; {WEDDING_DATA.couple.hashtag}
      </p>

      {/* Studio Credit & Contact */}
      <div className="mx-auto mt-10 max-w-md border-t border-[#C89D58]/20 pt-6">
        <p className="font-sans-clean inline-flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#5C4A42] uppercase">
          Made with
          <Heart className="h-3.5 w-3.5 fill-[#B85C5C] text-[#B85C5C]" />
          by{" "}
          <span className="font-semibold text-[#8D6328]">
            Codeverse Innovations
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://codeverseinnovations.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans-clean inline-flex items-center gap-1.5 rounded-full border border-[#C89D58]/40 bg-white/75 px-4 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#2C221E] transition hover:border-[#9C7235] hover:bg-[#FBF3E7]"
          >
            <Globe className="h-3 w-3 text-[#9C7235]" />
            codeverseinnovations.com
          </a>

          <a
            href="https://wa.me/923132791718"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans-clean inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-4 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#177A3C] transition hover:bg-[#25D366]/20"
          >
            <MessageCircle className="h-3 w-3 text-[#1DA851]" />
            WhatsApp: 0313-2791718
          </a>
        </div>
      </div>
    </footer>
  );
}
