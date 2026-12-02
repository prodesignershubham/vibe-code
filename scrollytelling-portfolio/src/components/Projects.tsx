"use client";

import { useEffect, useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, X, Lightbulb, Compass } from "lucide-react";

export interface ProjectConcept {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  idea: string;
  explores: string;
}

const PROJECTS: ProjectConcept[] = [
  {
    id: "aether-engine",
    index: "01",
    title: "Aether Engine",
    category: "Graphics",
    summary:
      "A concept for a browser playground where you could shape a scene with particles, light, and reflections.",
    image: "/projects/aether-engine.jpg",
    idea:
      "A playground in the browser where you could adjust particles, light, and reflective surfaces and see the scene respond as you change each one.",
    explores:
      "How direct controls for particles, lighting, and reflections could make shaping a graphic scene feel immediate and approachable.",
  },
  {
    id: "kinetix-os",
    index: "02",
    title: "Kinetix OS",
    category: "Gestures",
    summary:
      "A design system concept that explores how interface elements could follow a gesture and settle when released.",
    image: "/projects/kinetix-os.jpg",
    idea:
      "A set of interface elements designed to follow your finger or cursor while you drag them, then settle into place when you let go.",
    explores:
      "How consistent gesture behavior across components could make an interface feel connected to your movements.",
  },
  {
    id: "vespera-audio",
    index: "03",
    title: "Vespera Audio",
    category: "Sound",
    summary:
      "A digital instrument concept that pairs sound controls with a waveform so you could see how each adjustment changes the sound.",
    image: "/projects/vespera-audio.jpg",
    idea:
      "A digital instrument with sound controls placed next to a live waveform, so each adjustment would be visible as well as audible.",
    explores:
      "How pairing what you hear with what you see could make it easier to understand the effect of each sound control.",
  },
  {
    id: "chronos-labs",
    index: "04",
    title: "Chronos Labs",
    category: "Network monitoring",
    summary:
      "A dashboard concept for comparing network response times across regions and spotting where delays appear.",
    image: "/projects/chronos-labs.jpg",
    idea:
      "A dashboard that would show network response times side by side for different regions, with delays highlighted as they appear.",
    explores:
      "How a clear regional comparison could help someone spot where and when a network slows down.",
  },
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectConcept;
  index: number;
  onSelect: (project: ProjectConcept) => void;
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
      aria-label={`View concept: ${project.title}`}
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
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full border border-white/10 bg-[#121212]/70 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-zinc-300 backdrop-blur-md">
            {project.index} / {String(PROJECTS.length).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#121212]/70 text-zinc-300 backdrop-blur-md transition-all duration-300 group-hover:border-amber-400/50 group-hover:bg-amber-400/15 group-hover:text-amber-300">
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

        <div
          aria-hidden="true"
          className="mt-6 flex items-center gap-1.5 border-t border-white/[0.06] pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300 transition-colors group-hover:text-amber-200"
        >
          <span>View concept</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectConcept | null>(null);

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
              <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-300">
                Work
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Interface concepts
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Each concept explores a different kind of interaction. Open a card
            to read the idea behind it.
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
              aria-labelledby="concept-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#161618]/95 shadow-[0_32px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            >
              <button
                type="button"
                aria-label="Close concept details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121212]/80 text-zinc-300 backdrop-blur-md transition-colors hover:border-amber-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                <img
                  src={selectedProject.image}
                  alt=""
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
                    id="concept-modal-title"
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
                      <Lightbulb className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <h4>The idea</h4>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.idea}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                      <Compass className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <h4>What it explores</h4>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.explores}
                    </p>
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
