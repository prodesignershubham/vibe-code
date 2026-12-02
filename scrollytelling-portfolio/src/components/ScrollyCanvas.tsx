"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { TOTAL_FRAMES, getFramePath } from "@/lib/frames";
import Overlay from "./Overlay";

/**
 * Draws an HTMLImageElement onto a canvas using object-fit: cover geometry
 * with a slight 1.03x overscan to ensure zero edge gaps across aspect ratios.
 */
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  if (!img.naturalWidth || !img.naturalHeight) return;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;
  const overscan = 1.03;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (canvasRatio > imgRatio) {
    drawWidth = canvasWidth * overscan;
    drawHeight = (canvasWidth / imgRatio) * overscan;
  } else {
    drawHeight = canvasHeight * overscan;
    drawWidth = canvasHeight * imgRatio * overscan;
  }

  offsetX = (canvasWidth - drawWidth) / 2;
  offsetY = (canvasHeight - drawHeight) / 2;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.fillStyle = "#121212";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const loadedFlagsRef = useRef<boolean[]>(Array(TOTAL_FRAMES).fill(false));
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [activeFrame, setActiveFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.25,
    restDelta: 0.0005,
  });

  const renderFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetWidth = Math.max(1, Math.round(rect.width * dpr));
    const targetHeight = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    // Prefer target frame; if still loading mid-scrub, fall back to nearest loaded frame
    let imgToDraw = loadedFlagsRef.current[targetIndex]
      ? imagesRef.current[targetIndex]
      : null;

    if (!imgToDraw) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = targetIndex - offset;
        if (prev >= 0 && loadedFlagsRef.current[prev]) {
          imgToDraw = imagesRef.current[prev];
          break;
        }
        const next = targetIndex + offset;
        if (next < TOTAL_FRAMES && loadedFlagsRef.current[next]) {
          imgToDraw = imagesRef.current[next];
          break;
        }
      }
    }

    if (imgToDraw) {
      drawImageCover(ctx, imgToDraw, canvas.width, canvas.height);
    }
  }, []);

  // Preload all 119 sequence frames in useEffect using a bounded worker pool
  // to prevent browser connection saturation while eliminating scroll flicker.
  useEffect(() => {
    let isCancelled = false;
    let completed = 0;
    let nextIndex = 1;
    const CONCURRENCY = 6;

    const loadFrame = (index: number, onComplete?: () => void) => {
      if (isCancelled || index >= TOTAL_FRAMES) return;
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(index);

      const finish = (success: boolean) => {
        if (isCancelled) return;
        if (success) {
          loadedFlagsRef.current[index] = true;
        }
        completed += 1;
        setLoadedCount(completed);

        if (index === 0 && success) {
          setIsReady(true);
          renderFrame(currentFrameRef.current);
        } else if (completed >= TOTAL_FRAMES) {
          setIsReady(true);
          renderFrame(currentFrameRef.current);
        }

        onComplete?.();
      };

      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      imagesRef.current[index] = img;
    };

    const runWorker = () => {
      if (isCancelled || nextIndex >= TOTAL_FRAMES) return;
      const idx = nextIndex;
      nextIndex += 1;
      loadFrame(idx, runWorker);
    };

    // Load hero frame 0 first for immediate first paint, then fan out workers
    loadFrame(0, () => {
      for (let w = 0; w < CONCURRENCY; w++) {
        runWorker();
      }
    });

    return () => {
      isCancelled = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [renderFrame]);

  // Redraw active frame on viewport resize
  useEffect(() => {
    const onResize = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(currentFrameRef.current);
      });
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [renderFrame]);

  // Scrub frame index as scroll progress updates
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.floor(clamped * (TOTAL_FRAMES - 1))
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      setActiveFrame(frameIndex);

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(frameIndex);
      });
    }
  });

  const loadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <section
      id="reel"
      ref={containerRef}
      aria-label="Intro"
      className="relative h-[500vh] w-full bg-[#121212]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        {/* HTML5 Canvas Sequence Renderer */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full"
        />

        {/* Atmospheric edge scrims for seamless #121212 blending & legibility */}
        <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(circle_at_center,transparent_38%,rgba(18,18,18,0.68)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-gradient-to-b from-[#121212]/75 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-gradient-to-t from-[#121212] via-[#121212]/65 to-transparent" />

        {/* Parallax Typography Overlay (z-10) */}
        <Overlay
          scrollYProgress={smoothProgress}
          currentFrame={activeFrame}
          totalFrames={TOTAL_FRAMES}
        />

        {/* Subtle Sequence Preload Indicator */}
        <AnimatePresence>
          {!isReady && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              role="status"
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#121212]"
            >
              <div className="flex flex-col items-center gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-400">
                  Loading intro…
                </span>
                <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-amber-400 transition-all duration-150"
                    style={{ width: `${loadPercent}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-amber-400/90">
                  {loadPercent}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
