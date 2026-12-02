"use client";

import { useEffect, useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, X, Layers, Cpu, Gauge } from "lucide-react";

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  image: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  challenge: string;
  architecture: string;
  liveUrl: string;
}

const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "aether-engine",
    index: "01",
    title: "Aether Engine",
    category: "WebGL Shader & Particle Studio",
    year: "2026",
    summary:
      "Browser-native GPU particle simulation and refractive glass shader playground engineered for real-time creative direction.",
    image: "/projects/aether-engine.jpg",
    tags: ["Next.js", "Three.js", "GLSL", "TypeScript"],
    metrics: [
      { label: "Frame Budget", value: "120 FPS" },
      { label: "Active Particles", value: "2.4M" },
      { label: "Bundle Core", value: "42 KB" },
    ],
    challenge:
      "Traditional browser shader editors stutter under multi-pass bloom and caustic refraction at high particle counts.",
    architecture:
      "Built a ping-pong FBO compute pipeline with instanced buffer geometry, offloading all physics integration to custom GLSL vertex passes.",
    liveUrl: "https://aether-engine.example.com",
  },
  {
    id: "kinetix-os",
    index: "02",
    title: "Kinetix OS",
    category: "Spatial Design System",
    year: "2025",
    summary:
      "A physics-driven component architecture and gesture runtime bridging desktop browsers and spatial computing viewports.",
    image: "/projects/kinetix-os.jpg",
    tags: ["React 18", "Framer Motion", "Tailwind", "WCAG AAA"],
    metrics: [
      { label: "Components", value: "64+" },
      { label: "Spring Latency", value: "<4ms" },
      { label: "Adoption", value: "18 Teams" },
    ],
    challenge:
      "Design tokens and spring curves drifted inconsistently across Web, iOS, and spatial glass surfaces.",
    architecture:
      "Unified motion primitives into a deterministic spring solver with zero-runtime CSS variables and hardware-composited transform layers.",
    liveUrl: "https://kinetix-os.example.com",
  },
  {
    id: "vespera-audio",
    index: "03",
    title: "Vespera Audio",
    category: "Generative Soundscape Synth",
    year: "2025",
    summary:
      "Interactive spatial audio instrument pairing WebAudio DSP synthesis with sculpted acoustic waveform visuals.",
    image: "/projects/vespera-audio.jpg",
    tags: ["WebAudio API", "Canvas 2D", "AudioWorklet", "Next.js"],
    metrics: [
      { label: "DSP Jitter", value: "0.2ms" },
      { label: "Polyphony", value: "32 Voices" },
      { label: "Render Loop", value: "60 FPS" },
    ],
    challenge:
      "Main-thread audio modulation caused visible frame drops whenever users manipulated harmonic envelopes.",
    architecture:
      "Isolated granular synthesis inside dedicated AudioWorklet processors synchronized via SharedArrayBuffer to an offscreen-ready canvas visualizer.",
    liveUrl: "https://vespera-audio.example.com",
  },
  {
    id: "chronos-labs",
    index: "04",
    title: "Chronos Labs",
    category: "Edge Telemetry Platform",
    year: "2026",
    summary:
      "High-frequency observability cockpit visualizing global edge compute latency across 300+ points of presence.",
    image: "/projects/chronos-labs.jpg",
    tags: ["Next.js 14", "WebSockets", "Canvas", "Edge Runtime"],
    metrics: [
      { label: "Events / Sec", value: "140K" },
      { label: "TTFB", value: "18ms" },
      { label: "Uptime SLA", value: "99.99%" },
    ],
    challenge:
      "DOM-based charting libraries collapsed under streaming telemetry bursts exceeding 100,000 data points per minute.",
    architecture:
      "Replaced SVG charts with a ring-buffered HTML5 Canvas renderer and incremental binary WebSocket frames for effortless scrubbing.",
    liveUrl: "https://chronos-labs.example.com",
  },
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectCaseStudy;
  index: number;
  onSelect: (project: ProjectCaseStudy) => void;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-amber-400/35 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_-15px_rgba(245,158,11,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
    >
      {/* Interactive Cursor Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: spotlight.active
            ? `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(245, 158, 11, 0.14), transparent 65%)`
            : undefined,
        }}
      />

      {/* Visual Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0c0c0d]">
        <img
          src={project.image}
          alt={`${project.title} visual showcase`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full border border-white/10 bg-[#121212]/70 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-zinc-300 backdrop-blur-md">
            {project.index} / {project.year}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#121212]/70 text-zinc-300 backdrop-blur-md transition-all duration-300 group-hover:border-amber-400/50 group-hover:bg-amber-400/15 group-hover:text-amber-300">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400/90">
            {project.category}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-amber-50">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>
        </div>

        {/* Metrics + Tags */}
        <div className="mt-6 space-y-5 border-t border-white/[0.06] pt-5">
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="text-sm font-semibold text-zinc-100">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative scroll-mt-24 bg-[#121212] px-6 py-24 sm:px-12 md:py-32 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-300">
                Selected Case Studies
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Engineered for impact.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            A curated archive of interactive products, spatial interfaces, and
            GPU-accelerated systems built from concept to production.
          </p>
        </motion.div>

        {/* Glassmorphism 2x2 Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#161618]/95 shadow-[0_32px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            >
              <button
                type="button"
                aria-label="Close case study details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121212]/80 text-zinc-300 backdrop-blur-md transition-colors hover:border-amber-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-transparent to-transparent" />
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400">
                    {selectedProject.index} &middot; {selectedProject.category}
                  </span>
                  <h3
                    id="case-study-modal-title"
                    className="mt-2 text-3xl font-semibold tracking-tight text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                      <Layers className="h-3.5 w-3.5 text-amber-400" />
                      <span>The Challenge</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.challenge}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                      <Cpu className="h-3.5 w-3.5 text-amber-400" />
                      <span>System Architecture</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.architecture}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Gauge className="h-4 w-4 text-amber-400" />
                    <span>
                      Benchmarked at{" "}
                      <strong className="text-zinc-200">
                        {selectedProject.metrics[0]?.value}
                      </strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
