"use client";

import { motion } from "framer-motion";
import { Code2, Sparkles, Compass } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    label: "01 / Motion & Shaders",
    title: "Choreographed Visuals",
    description:
      "Scroll-linked Canvas pipelines, GLSL fragment shaders, and spring physics tuned to feel tactile on both 120Hz desktops and mobile touchscreens.",
    items: ["HTML5 Canvas", "WebGL / Three.js", "Framer Motion", "GSAP"],
  },
  {
    icon: Code2,
    label: "02 / Front-End Systems",
    title: "Resilient Architecture",
    description:
      "Type-safe Next.js App Router applications, zero-layout-shift streaming, and modular design systems built for longevity and speed.",
    items: ["Next.js 14", "TypeScript", "Tailwind CSS", "Edge Runtime"],
  },
  {
    icon: Compass,
    label: "03 / Product Direction",
    title: "Design Engineering",
    description:
      "Bridging Figma exploration and production execution—crafting typographic hierarchy, spatial pacing, and micro-interactions in code.",
    items: ["Design Systems", "Prototyping", "Accessibility", "Core Web Vitals"],
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#121212] px-6 py-24 sm:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber-400">
              Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Craft at the intersection of art and systems.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-400">
            Partnering with founders, studios, and product teams to ship
            unforgettable web flagships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-lg transition-colors hover:border-white/15 hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    {pillar.label}
                  </span>
                  <Icon className="h-4 w-4 text-amber-400" />
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {pillar.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
