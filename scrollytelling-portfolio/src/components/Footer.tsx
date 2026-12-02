export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/[0.06] bg-[#121212] px-6 py-20 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <section
          id="about"
          aria-labelledby="about-heading"
          className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 backdrop-blur-xl sm:p-12 md:p-16"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                About
              </span>
            </div>
            <h2
              id="about-heading"
              className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
            >
              About this experiment
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              This site explores how scrolling can control the pace of an
              introduction. The opening sequence gives you control of the
              playback, and the cards let you explore each concept in any order.
            </p>
          </div>
        </section>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
          <p className="font-mono tracking-wider">
            Interface Studies &middot; A web experiment
          </p>
        </div>
      </div>
    </footer>
  );
}
