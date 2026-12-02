"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  currentFrame: number;
  totalFrames: number;
}

export default function Overlay({
  scrollYProgress,
  currentFrame,
  totalFrames,
}: OverlayProps) {
  // Section 1 (0% scroll): Hero statement — Centered
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, -90]);
  const heroScale = useTransform(scrollYProgress, [0, 0.22], [1, 0.96]);

  // Section 2 (30% scroll): Left aligned
  const section2Opacity = useTransform(
    scrollYProgress,
    [0.19, 0.27, 0.39, 0.48],
    [0, 1, 1, 0]
  );
  const section2Y = useTransform(scrollYProgress, [0.19, 0.48], [64, -76]);

  // Section 3 (60% scroll): Right aligned
  const section3Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.59, 0.75, 0.86],
    [0, 1, 1, 0]
  );
  const section3Y = useTransform(scrollYProgress, [0.5, 0.86], [72, -80]);

  // Scroll cue fades early
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Subtle progress bar width
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const formattedFrame = String(currentFrame + 1).padStart(3, "0");
  const formattedTotal = String(totalFrames).padStart(3, "0");

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 py-8 sm:px-12 md:px-16 lg:px-24">
      {/* Subtle top spacer for floating navbar */}
      <div className="h-14" />

      {/* Center Stage for Scrollytelling Typography */}
      <div className="relative flex flex-1 items-center justify-center">
        {/* SECTION 1 — 0% SCROLL (CENTER) */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121212]/60 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-300">
              Interactive Portfolio &middot; 2026
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl lg:text-8xl">
            Julian Mercer.
            <span className="mt-2 block bg-gradient-to-b from-white via-zinc-200 to-amber-200/80 bg-clip-text font-normal text-transparent">
              Creative Developer.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-zinc-300/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
            Architecting cinematic web interfaces, real-time graphics, and
            high-craft digital products.
          </p>
        </motion.div>

        {/* SECTION 2 — 30% SCROLL (LEFT ALIGNED) */}
        <motion.div
          style={{ opacity: section2Opacity, y: section2Y }}
          className="absolute inset-0 flex flex-col items-start justify-center text-left"
        >
          <div className="max-w-xl rounded-2xl border border-white/[0.08] bg-[#121212]/55 p-6 backdrop-blur-md sm:p-8">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-amber-400/90">
              01 / Narrative &amp; Motion
            </span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              I build digital experiences.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
              Every frame, transition, and micro-interaction is choreographed to
              respond with physical weight and sub-millisecond fluidity.
            </p>
          </div>
        </motion.div>

        {/* SECTION 3 — 60% SCROLL (RIGHT ALIGNED) */}
        <motion.div
          style={{ opacity: section3Opacity, y: section3Y }}
          className="absolute inset-0 flex flex-col items-end justify-center text-right"
        >
          <div className="max-w-xl rounded-2xl border border-white/[0.08] bg-[#121212]/55 p-6 backdrop-blur-md sm:p-8">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-amber-400/90">
              02 / Craft &amp; Systems
            </span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Bridging design and engineering.
            </h2>
            <p className="ml-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
              Combining art-directed minimalism with deterministic TypeScript,
              canvas pipelines, and resilient front-end architecture.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry HUD & Scroll Cue */}
      <div className="flex items-end justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-24 overflow-hidden rounded-full bg-white/10 sm:w-36">
            <motion.div
              style={{ scaleX: progressScaleX }}
              className="h-full w-full origin-left bg-gradient-to-r from-amber-400 to-amber-200"
            />
          </div>
          <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400">
            SEQ {formattedFrame}/{formattedTotal}
          </span>
        </div>

        <motion.div
          style={{ opacity: cueOpacity }}
          className="flex items-center gap-2 text-zinc-300"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
            Scroll to scrub
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-amber-400" />
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}
