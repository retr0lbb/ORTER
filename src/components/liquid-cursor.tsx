"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A green "liquid" cursor that replaces the pointer over any element marked
 * `data-cursor="<label>"`. The ball trails the pointer on a spring, stretches
 * along its direction of travel (more the faster it moves) and wobbles back
 * to round when it stops. The label stays upright and undistorted.
 *
 * Small touches: it grows in with a soft overshoot while the label fades up
 * a beat later; it leaves a little faster, label first; and at rest it
 * "breathes" with a slow, barely visible wobble.
 *
 * The ball is clipped to the element it is over (rounded corners included),
 * so it never spills onto the rest of the page. After leaving, it shrinks
 * away inside the element it just left.
 *
 * Only runs on devices with a fine pointer that can hover. With reduced
 * motion the ball sits right on the pointer, with no lag or stretch.
 */
export function LiquidCursor({ size = 104 }: { size?: number }) {
  const maskRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const mask = maskRef.current;
    const ball = ballRef.current;
    const blob = blobRef.current;
    const text = labelRef.current;
    if (!mask || !ball || !blob || !text) return;

    // Hides the native cursor over [data-cursor] only while this is mounted.
    document.documentElement.dataset.liquidCursor = "";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const target = { x: -999, y: -999 };
    const pos = { x: -999, y: -999 };
    const vel = { x: 0, y: 0 };
    // Stretch (along travel) and squash (across) on their own springs so
    // they overshoot and wobble like liquid.
    const stretch = { v: 1, vel: 0 };
    const squash = { v: 1, vel: 0 };
    // Show/hide scale.
    const show = { v: 0, vel: 0, to: 0 };
    let angle = 0;
    let placed = false;
    let frame = 0;
    let last = performance.now();
    let current: string | null = null;
    // Idle breathing: time spent still (ms), its 0..1 blend and the clock.
    let idleFor = 0;
    let idleMix = 0;
    let clock = 0;
    // The element the ball is clipped to: the hovered one, or the one it is
    // shrinking out of. Its corner radius is read once per element.
    let clipHost: HTMLElement | null = null;
    let clipRadius = 0;

    const HIDDEN = "inset(50%)";
    const clipTo = () => {
      if (!clipHost) {
        mask.style.clipPath = HIDDEN;
        return;
      }
      const r = clipHost.getBoundingClientRect();
      const right = document.documentElement.clientWidth - r.right;
      const bottom = document.documentElement.clientHeight - r.bottom;
      mask.style.clipPath = `inset(${r.top}px ${right}px ${bottom}px ${r.left}px round ${clipRadius}px)`;
    };

    const hit = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y);
      const host = el?.closest<HTMLElement>("[data-cursor]");
      const next = host?.dataset.cursor ?? null;
      if (host && host !== clipHost) {
        clipHost = host;
        clipRadius =
          Number.parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0;
      }
      if (next !== current) {
        current = next;
        if (next) setLabel(next);
        show.to = next ? 1 : 0;
        if (next && !placed) {
          // First appearance: start at the pointer, not flying in.
          pos.x = target.x;
          pos.y = target.y;
          placed = true;
        }
        if (!next) placed = false;
        start();
      }
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      hit(e.clientX, e.clientY);
      start();
    };
    const onScroll = () => {
      hit(target.x, target.y);
      start();
    };
    const onLeave = () => {
      current = null;
      show.to = 0;
      placed = false;
      start();
    };

    const spring = (
      s: { v: number; vel: number },
      to: number,
      k: number,
      damp: number,
      t: number,
    ) => {
      s.vel += (to - s.v) * k * t;
      s.vel *= damp ** t;
      s.v += s.vel * t;
    };

    const tick = (now: number) => {
      // Normalize to 60fps steps so feel is the same at any refresh rate.
      const t = Math.min((now - last) / 16.667, 3);
      last = now;

      if (reduced.matches) {
        pos.x = target.x;
        pos.y = target.y;
        vel.x = vel.y = 0;
      } else {
        vel.x += (target.x - pos.x) * 0.09 * t;
        vel.y += (target.y - pos.y) * 0.09 * t;
        vel.x *= 0.7 ** t;
        vel.y *= 0.7 ** t;
        pos.x += vel.x * t;
        pos.y += vel.y * t;
      }

      const speed = Math.hypot(vel.x, vel.y);
      if (speed > 0.6) {
        const a = Math.atan2(vel.y, vel.x);
        // Shortest turn toward the new heading, smoothed.
        let d = a - angle;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        angle += d * Math.min(1, 0.35 * t);
      }
      const amount = reduced.matches ? 0 : Math.min(speed * 0.022, 0.55);
      spring(stretch, 1 + amount, 0.22, 0.62, t);
      spring(squash, 1 - amount * 0.55, 0.22, 0.62, t);
      // Enter: gentle, with a ~5% overshoot. Exit: quicker and flatter.
      if (reduced.matches) {
        show.v += (show.to - show.v) * Math.min(1, 0.25 * t);
        show.vel = 0;
      } else if (show.to > 0) {
        spring(show, show.to, 0.12, 0.66, t);
      } else {
        spring(show, show.to, 0.2, 0.5, t);
      }

      // Idle breathing fades in after ~250ms of rest and out on movement.
      const resting =
        speed < 0.3 &&
        Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) < 1;
      idleFor = resting ? idleFor + t * 16.667 : 0;
      const idleTo =
        reduced.matches || show.to === 0
          ? 0
          : Math.min(Math.max((idleFor - 250) / 700, 0), 1);
      idleMix += (idleTo - idleMix) * Math.min(1, 0.08 * t);
      clock += (t * 16.667) / 1000;
      const w = 2.1; // ~3s cycle
      const breatheX = 1 + 0.02 * idleMix * Math.sin(clock * w);
      const breatheY = 1 + 0.02 * idleMix * Math.sin(clock * w + 2.2);

      const s = Math.max(show.v, 0);
      const deg = (angle * 180) / Math.PI;
      ball.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      blob.style.transform = `rotate(${deg}deg) scale(${stretch.v * s * breatheX}, ${squash.v * s * breatheY}) rotate(${-deg}deg)`;
      // Label trails the ball in and leads it out: fades and rises 4px.
      const fade = Math.min(Math.max((s - 0.6) / 0.35, 0), 1);
      text.style.opacity = String(fade);
      text.style.transform = `translateY(${(1 - fade) * 4}px) scale(${Math.min(s, 1)})`;

      const settled =
        show.to === 0 && Math.abs(show.v) < 0.001 && Math.abs(show.vel) < 0.001;
      // While visible the loop keeps running for the idle breathing, except
      // under reduced motion, where it stops once everything is at rest.
      const still =
        (reduced.matches || show.to === 0) &&
        speed < 0.01 &&
        Math.abs(stretch.vel) + Math.abs(squash.vel) + Math.abs(show.vel) <
          0.0005 &&
        Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) < 0.1;
      if (settled) clipHost = null;
      clipTo();
      frame = settled || still ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      delete document.documentElement.dataset.liquidCursor;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={maskRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-90"
      style={{ clipPath: "inset(50%)" }}
    >
      <div
        ref={ballRef}
        className="absolute top-0 left-0"
        style={{ transform: "translate3d(-999px, -999px, 0)" }}
      >
        <div
          className="absolute -translate-1/2"
          style={{ width: size, height: size }}
        >
          <div
            ref={blobRef}
            className="absolute inset-0 rounded-full bg-lime will-change-transform"
            style={{ transform: "scale(0)" }}
          />
          <span
            ref={labelRef}
            className="absolute inset-0 flex items-center justify-center text-center text-[14px]/[1.2] font-semibold whitespace-nowrap text-void"
            style={{ opacity: 0 }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
