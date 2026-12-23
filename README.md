# Gunda Venkata Sai — Interactive Portfolio

High-FPS interactive portfolio built with **Vue 3**, **TypeScript**, **Vite**, **GSAP 3.15** (`ScrollTrigger` + `SplitText`), **Lenis** smooth scroll, and **Matter.js** physics.

## Features
- **Preloader Curtain**: SVG wave-fill wordmark + progress counter + 5-column stagger exit.
- **Scroll-Driven Hero Stage**: Split background name (`VENKATA / SAI`), dual scroll-velocity accelerating marquee ribbons, portrait canvas choreography, and foreground word reveals (`CODE. BUILD. SHIP.`).
- **Optional 121-Frame Video Sequence**: Drop `/public/frames/f_001.webp` through `f_121.webp` to automatically upgrade the hero canvas to a frame-by-frame scrub sequence.
- **3D Floating Work Gallery + Water Modal**: CSS 3D `perspective(900px)` tunnel with mouse camera tilt, category filters, and SVG `feTurbulence` + `feDisplacementMap` water-ripple modal.
- **Interactive Physics Footer**: Matter.js 2D gravity sandbox where letters and skill pills can be grabbed and thrown.
- **Bilingual (EN / TE) & Dark/Light Mode**: Instant theme and language switching.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```
