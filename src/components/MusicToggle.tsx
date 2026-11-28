"use client";

import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  playing: boolean;
  onToggle: () => void;
}

export default function MusicToggle({ playing, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Mute background music" : "Play background music"}
      className="luxury-glass font-sans-clean fixed top-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[10px] font-semibold tracking-[0.22em] text-[#2C221E] uppercase transition hover:border-[#9C7235]/60"
    >
      {playing ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#9C7235]" />
          <span className="hidden sm:inline">Music On</span>
          <span className="flex items-end gap-0.5">
            <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-[#9C7235]" />
            <span className="h-3.5 w-0.5 animate-pulse rounded-full bg-[#9C7235] [animation-delay:150ms]" />
            <span className="h-2 w-0.5 animate-pulse rounded-full bg-[#9C7235] [animation-delay:300ms]" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#5C4A42]/65" />
          <span className="hidden text-[#5C4A42]/80 sm:inline">Music Off</span>
        </>
      )}
    </button>
  );
}
