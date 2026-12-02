# Julian Mercer — Scrollytelling Portfolio

A dark-mode scrollytelling portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and an **HTML5 `<canvas>`** image sequence renderer.

## Features
- **Scroll-Linked Canvas Scrubber (`ScrollyCanvas.tsx`)**: Preloads 119 sequence frames via a bounded concurrency pool and renders them at Retina DPR using `object-fit: cover` geometry inside a `500vh` sticky container.
- **Parallax Editorial Overlays (`Overlay.tsx`)**: Smoothly fades and translates narrative typography at 0%, 30%, and 60% scroll progress alongside a live sequence HUD.
- **Glass-Morphism Case Studies (`Projects.tsx`)**: Responsive 2×2 project grid with cursor-tracking spotlight glow and an accessible `role="dialog"` Case Study Modal (`Escape` to close).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```
