"use client";

import { ArrowUpRight, Mail, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-20 border-t border-white/[0.06] bg-[#121212] px-6 py-20 sm:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 backdrop-blur-xl sm:p-12 md:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                  Available for select commissions
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Let&apos;s build something unforgettable.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Open to creative front-end leadership, interactive brand
                launches, and bespoke WebGL / motion engineering.
              </p>
            </div>

            <a
              href="mailto:hello@julianmercer.dev"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-amber-400/40 bg-amber-400/10 px-6 py-3.5 text-sm font-medium text-amber-100 transition-all hover:border-amber-300 hover:bg-amber-400/20 hover:shadow-[0_0_32px_rgba(245,158,11,0.28)]"
            >
              <Mail className="h-4 w-4 text-amber-300" />
              <span>hello@julianmercer.dev</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
          <p className="font-mono tracking-wider">
            &copy; 2026 JULIAN MERCER &middot; BUILT WITH NEXT.JS 14 &amp; CANVAS
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
