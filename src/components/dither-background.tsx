"use client";

import { useEffect, useRef } from "react";

// Ordered-dither thresholds (Bayer 8×8), normalized to 0..1.
const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * 1-bit ordered dithering that fills its parent. Densest behind the element
 * marked `data-dither-anchor` inside the same parent, fading out with distance
 * and toward the bottom edge. Static: redrawn only when the layout changes.
 */
export function DitherBackground({
  color = "#C4FF3D",
  opacity = 0.11,
  cell = 4,
  pitch = 8,
  maxDensity = 0.55,
  reach = 1,
  bottomFade = 160,
}: {
  color?: string;
  opacity?: number;
  /** Size of one lit square, in CSS px. */
  cell?: number;
  /** Grid spacing between squares, in CSS px. */
  pitch?: number;
  /** Density right behind the anchor, 0..1. */
  maxDensity?: number;
  /** Falloff radius as a multiple of the anchor's width. */
  reach?: number;
  /** Height of the fade at the bottom edge, in CSS px. */
  bottomFade?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const draw = () => {
      const anchor = parent.querySelector<HTMLElement>("[data-dither-anchor]");
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (!anchor) return;

      const p = parent.getBoundingClientRect();
      const a = anchor.getBoundingClientRect();
      const cx = a.left - p.left + a.width / 2;
      const cy = a.top - p.top + a.height / 2;
      const radius = a.width * reach;
      const size = Math.max(1, Math.round(cell * dpr)) / dpr;

      ctx.fillStyle = color;
      ctx.globalAlpha = opacity;
      for (let j = 0, y = 0; y < h; j++, y += pitch) {
        const fadeY = smoothstep(h, h - bottomFade, y);
        if (fadeY <= 0) continue;
        for (let i = 0, x = 0; x < w; i++, x += pitch) {
          const dist = Math.hypot(x - cx, y - cy);
          const density = maxDensity * smoothstep(radius, 0, dist) * fadeY;
          if (density > BAYER_8[(j % 8) * 8 + (i % 8)]) {
            ctx.fillRect(
              Math.round(x * dpr) / dpr,
              Math.round(y * dpr) / dpr,
              size,
              size,
            );
          }
        }
      }
    };

    const observer = new ResizeObserver(draw);
    observer.observe(parent);
    const anchor = parent.querySelector("[data-dither-anchor]");
    if (anchor) observer.observe(anchor);
    return () => observer.disconnect();
  }, [color, opacity, cell, pitch, maxDensity, reach, bottomFade]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
