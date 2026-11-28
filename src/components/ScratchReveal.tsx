"use client";

import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";

const CSS_SIZE = 320;
const RADIUS = CSS_SIZE / 2;

function playRevealCelebrationSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Sparkling E-major9 crystal chime & harp cascade
    const notes = [659.25, 830.61, 987.77, 1244.51, 1318.51, 1661.22, 1975.53];
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.065;

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, start);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.45);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + 1.5);
      harmonic.stop(start + 1.5);
    });
  } catch {
    // Ignore audio context restrictions if blocked
  }
}

export default function ScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dprRef = useRef(2);
  const isDrawingRef = useRef(false);
  const hasScratchedRef = useRef(false);
  const lastCheckRef = useRef(0);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [percent, setPercent] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || hasScratchedRef.current) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;

    canvas.width = CSS_SIZE * dpr;
    canvas.height = CSS_SIZE * dpr;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, CSS_SIZE, CSS_SIZE);

    ctx.save();
    ctx.beginPath();
    ctx.arc(RADIUS, RADIUS, RADIUS, 0, Math.PI * 2);
    ctx.clip();

    // Rich sunlit champagne & rose-gold metallic gradient
    const diag = ctx.createLinearGradient(0, 0, CSS_SIZE, CSS_SIZE);
    diag.addColorStop(0, "#C79652");
    diag.addColorStop(0.24, "#F7E2B8");
    diag.addColorStop(0.48, "#DFAC8D");
    diag.addColorStop(0.72, "#FFF3DA");
    diag.addColorStop(1, "#B27E3A");
    ctx.fillStyle = diag;
    ctx.fillRect(0, 0, CSS_SIZE, CSS_SIZE);

    // Soft radial specular spotlight in upper-left
    const spot = ctx.createRadialGradient(
      RADIUS * 0.65,
      RADIUS * 0.55,
      10,
      RADIUS,
      RADIUS,
      RADIUS * 1.1
    );
    spot.addColorStop(0, "rgba(255, 252, 245, 0.55)");
    spot.addColorStop(0.55, "rgba(255, 244, 224, 0.12)");
    spot.addColorStop(1, "rgba(110, 70, 25, 0.16)");
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, CSS_SIZE, CSS_SIZE);

    // Fine diagonal silk foil sheen
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    ctx.lineWidth = 0.8;
    for (let i = -CSS_SIZE; i < CSS_SIZE * 2; i += 5) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - 48, CSS_SIZE);
      ctx.stroke();
    }

    // Concentric engraved jewel rings
    ctx.strokeStyle = "rgba(92, 54, 18, 0.35)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(RADIUS, RADIUS, RADIUS - 12, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 248, 232, 0.6)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.arc(RADIUS, RADIUS, RADIUS - 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Decorative 4-point sparkle stars around the rim
    const drawStar = (sx: number, sy: number, r: number) => {
      ctx.fillStyle = "rgba(255, 251, 240, 0.85)";
      ctx.beginPath();
      ctx.moveTo(sx, sy - r);
      ctx.quadraticCurveTo(sx, sy, sx + r, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy + r);
      ctx.quadraticCurveTo(sx, sy, sx - r, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy - r);
      ctx.fill();
    };
    drawStar(RADIUS, 34, 7);
    drawStar(RADIUS, CSS_SIZE - 34, 7);
    drawStar(34, RADIUS, 5.5);
    drawStar(CSS_SIZE - 34, RADIUS, 5.5);

    // Crisp engraved calligraphy + uppercase subtitle
    const resolvedScript =
      getComputedStyle(canvas).fontFamily || "cursive";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "rgba(255, 250, 240, 0.65)";
    ctx.font = `400 42px ${resolvedScript}`;
    ctx.fillText("Scratch & Reveal", RADIUS, RADIUS - 11);

    ctx.fillStyle = "#3E2610";
    ctx.font = `400 42px ${resolvedScript}`;
    ctx.fillText("Scratch & Reveal", RADIUS, RADIUS - 12);

    ctx.fillStyle = "#5A3A18";
    ctx.font = "600 10px 'Montserrat', sans-serif";
    ctx.fillText("U N V E I L   T H E   D A T E", RADIUS, RADIUS + 28);

    ctx.fillStyle = "rgba(90, 58, 24, 0.72)";
    ctx.font = "italic 14px 'Cormorant Garamond', serif";
    ctx.fillText("Rub gently with finger or cursor ♥", RADIUS, RADIUS + 50);

    ctx.restore();
  }, []);

  useEffect(() => {
    paintFoil();
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active && !hasScratchedRef.current) {
          paintFoil();
        }
      });
    }
    return () => {
      active = false;
    };
  }, [paintFoil]);

  const fireCelebration = useCallback(() => {
    playRevealCelebrationSound();
    confetti({
      particleCount: 80,
      spread: 85,
      origin: { y: 0.62 },
      colors: ["#FFF8EC", "#E3C28E", "#E6B4A8", "#C89D58", "#FFFFFF"],
    });
  }, []);

  const triggerReveal = useCallback(() => {
    setRevealed((already) => {
      if (already) return true;
      fireCelebration();
      return true;
    });
    setPercent(100);
  }, [fireCelebration]);

  const computeCircularPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return 0;

    const w = canvas.width;
    const h = canvas.height;
    const dpr = dprRef.current;
    const r = RADIUS * dpr;
    const { data } = ctx.getImageData(0, 0, w, h);

    let insideCircle = 0;
    let cleared = 0;
    const step = Math.max(3, Math.round(3 * dpr));

    for (let y = 0; y < h; y += step) {
      const dy = y - r;
      for (let x = 0; x < w; x += step) {
        const dx = x - r;
        if (dx * dx + dy * dy <= r * r) {
          insideCircle++;
          const alpha = data[(y * w + x) * 4 + 3];
          if (alpha < 60) cleared++;
        }
      }
    }
    return insideCircle > 0 ? Math.round((cleared / insideCircle) * 100) : 0;
  }, []);

  const updateProgress = useCallback(
    (force = false) => {
      if (revealed) return;
      const now = performance.now();
      if (!force && now - lastCheckRef.current < 90) return;
      lastCheckRef.current = now;

      const p = computeCircularPercent();
      setPercent(p);
      if (p >= 45) {
        triggerReveal();
      }
    },
    [computeCircularPercent, revealed, triggerReveal]
  );

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    hasScratchedRef.current = true;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * CSS_SIZE;
    const y = ((clientY - rect.top) / rect.height) * CSS_SIZE;

    // Must use 100% opaque color so destination-out erases cleanly in one pass
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000000";
    ctx.strokeStyle = "#000000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 52;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = { x, y };
    updateProgress(false);
  };

  useEffect(() => {
    const stopDrawing = () => {
      if (isDrawingRef.current) {
        isDrawingRef.current = false;
        lastPointRef.current = null;
        updateProgress(true);
      }
    };
    window.addEventListener("pointerup", stopDrawing);
    window.addEventListener("pointercancel", stopDrawing);
    return () => {
      window.removeEventListener("pointerup", stopDrawing);
      window.removeEventListener("pointercancel", stopDrawing);
    };
  }, [updateProgress]);

  return (
    <section id="reveal" className="relative z-10 px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="mx-auto max-w-xl"
      >
        <h2 className="font-script gold-shimmer-text text-5xl sm:text-6xl">
          Scratch to Reveal
        </h2>
        <p className="font-sans-clean mt-1 text-[10px] font-semibold tracking-[0.28em] text-[#9C7235] uppercase">
          {revealed
            ? "✨ Our Celebration Awaits ✨"
            : "Scratch 45% of the champagne seal"}
        </p>

        <div className="relative mx-auto mt-10 h-[320px] w-[320px] select-none">
          {/* Underlying luminous pearl-ivory revealed card */}
          <div className="luxury-glass relative flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-[#C89D58]/55 bg-gradient-to-br from-[#FFFDF9] via-[#FCF4E8] to-[#F6E4CF] p-7 text-center shadow-[0_22px_65px_rgba(156,114,53,0.22)]">
            <div className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#C89D58]/35" />
            <p className="font-script text-4xl leading-normal text-[#9C7235]">
              {WEDDING_DATA.scratchCard.headline}
            </p>
            <p className="font-serif-editorial mt-1 text-2xl font-bold text-[#2C221E]">
              {WEDDING_DATA.scratchCard.date}
            </p>
            <p className="font-sans-clean mt-0.5 text-[11px] font-semibold tracking-[0.22em] text-[#8D6328] uppercase">
              {WEDDING_DATA.scratchCard.day}
            </p>
            <div className="my-3 h-[1px] w-14 bg-gradient-to-r from-transparent via-[#C89D58] to-transparent" />
            <p className="font-serif-editorial text-base font-medium text-[#4A3A33]">
              {WEDDING_DATA.scratchCard.venue}
            </p>
            <p className="font-sans-clean mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#9C7235] uppercase">
              {WEDDING_DATA.scratchCard.note}
            </p>
          </div>

          {/* Interactive Retina foil canvas */}
          <motion.div
            animate={
              revealed
                ? { opacity: 0, scale: 1.15, pointerEvents: "none" }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full rounded-full"
          >
            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                if (revealed) return;
                isDrawingRef.current = true;
                lastPointRef.current = null;
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDrawingRef.current || revealed) return;
                scratchAt(e.clientX, e.clientY);
              }}
              className="font-script h-full w-full cursor-grab touch-none rounded-full shadow-2xl active:cursor-grabbing"
            />
          </motion.div>
        </div>

        {/* Progress Bar */}
        <div className="mx-auto mt-6 w-56">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#C89D58]/20">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#B88C4A] via-[#DFB87A] to-[#9C7235]"
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.15 }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-sans-clean text-[10px] tracking-widest text-[#5C4A42]/75 uppercase">
              {percent}% Revealed
            </span>
            {!revealed && (
              <button
                type="button"
                onClick={triggerReveal}
                className="font-sans-clean inline-flex items-center gap-1 text-[10px] font-semibold tracking-widest text-[#9C7235] uppercase transition hover:text-[#2C221E]"
              >
                <Sparkles className="h-3 w-3" />
                Quick Reveal
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
