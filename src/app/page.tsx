"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import AnimatedScrollbar from "@/components/AnimatedScrollbar";
import BlessingSection from "@/components/BlessingSection";
import CountdownSection from "@/components/CountdownSection";
import EntranceGate from "@/components/EntranceGate";
import EventsTimeline from "@/components/EventsTimeline";
import FloatingNav from "@/components/FloatingNav";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MusicToggle from "@/components/MusicToggle";
import ScratchReveal from "@/components/ScratchReveal";
import StorySection from "@/components/StorySection";
import { ambientMusic } from "@/lib/ambientMusic";

const ThreeBackdrop = dynamic(() => import("@/components/ThreeBackdrop"), {
  ssr: false,
});

export default function HomePage() {
  const [sceneReady, setSceneReady] = useState(false);
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [songSrc, setSongSrc] = useState<string | null>("/audio/kudmai.mp3");
  const audioRef = useRef<HTMLAudioElement>(null);

  // Safety fallback so slow connections never stay stuck on Preparing...
  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/song")
      .then((res) => res.json())
      .then((data: { src?: string | null }) => {
        if (active && data?.src) {
          setSongSrc(data.src);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
      ambientMusic.stop();
    };
  }, [opened]);

  const handleOpenGate = () => {
    setOpened(true);
    const audio = audioRef.current;
    if (songSrc && audio) {
      audio.volume = 0.65;
      audio
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => {
          const started = ambientMusic.start(true);
          setMusicPlaying(started);
        });
    } else {
      const started = ambientMusic.start(true);
      setMusicPlaying(started);
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (songSrc && audio) {
      if (musicPlaying) {
        audio.pause();
        setMusicPlaying(false);
      } else {
        audio.volume = 0.65;
        audio
          .play()
          .then(() => setMusicPlaying(true))
          .catch(() => setMusicPlaying(false));
      }
      return;
    }

    if (musicPlaying) {
      ambientMusic.stop();
      setMusicPlaying(false);
    } else {
      const started = ambientMusic.start();
      setMusicPlaying(started);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#FDF9F3] via-[#FAF3E8] to-[#F7ECE0] text-[#2C221E]">
      {/* Soft ambient blush & champagne light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 18% 15%, rgba(235, 198, 186, 0.28) 0%, transparent 45%), radial-gradient(circle at 82% 70%, rgba(212, 173, 110, 0.2) 0%, transparent 50%)",
        }}
      />

      {songSrc && (
        <audio ref={audioRef} src={songSrc} loop preload="auto" />
      )}

      {/* Interactive 3D Rear-View Couple, Falling Rose Petals & Champagne Motes */}
      <ThreeBackdrop onReady={() => setSceneReady(true)} />

      {/* Ivory Silk Curtains, Rotating Mandala & Carved Doors Entrance */}
      <EntranceGate ready={sceneReady} onOpen={handleOpenGate} />

      {/* Floating Audio Controller, Animated Golden Scrollbar & Scroll Navigation */}
      {opened && <MusicToggle playing={musicPlaying} onToggle={toggleMusic} />}
      <AnimatedScrollbar visible={opened} />
      <FloatingNav visible={opened} />

      {/* Main Wedding Experience */}
      <div
        className={`relative z-10 transition-opacity duration-1000 ${
          opened ? "opacity-100" : "opacity-0"
        }`}
      >
        <HeroSection revealed={opened} />
        <BlessingSection />
        <StorySection />
        <ScratchReveal />
        <CountdownSection />
        <EventsTimeline />
        <Footer />
      </div>
    </main>
  );
}
