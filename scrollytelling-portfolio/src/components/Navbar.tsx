"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8"
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-[#121212]/75 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-white/[0.06] bg-[#121212]/35 backdrop-blur-md"
        }`}
      >
        <a
          href="#reel"
          aria-label="Interface Studies, back to intro"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] font-mono text-[11px] text-amber-400 transition-colors group-hover:border-amber-400/50">
            IS
          </span>
          <span className="hidden sm:inline">Interface Studies</span>
        </a>

        <div className="flex items-center gap-6 text-xs font-medium tracking-wide text-zinc-400 sm:gap-8">
          <a
            href="#reel"
            className="transition-colors hover:text-white"
          >
            Intro
          </a>
          <a
            href="#work"
            className="transition-colors hover:text-white"
          >
            Work
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white transition-all hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-200"
          >
            <span>About</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
