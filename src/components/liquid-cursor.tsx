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
 * Performance: the per-frame loop only writes transforms (compositor work).
 * Hover is read from pointerover events instead of hit-testing every move,
 * the clip is recomputed only when the host or the scroll position changes,
 * the loop stops once the ball is at rest, and the idle breathing is a CSS
 * animation, so nothing runs in JavaScript while the pointer is still.
 *
 * Only runs on devices with a fine pointer that can hover. With reduced
 * motion the ball sits right on the pointer, with no lag or stretch.
 */
export function LiquidCursor({ size = 104 }: { size?: number }) {
  const maskRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const breatheRef = useRef<HTMLDivElement>(null);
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
    const breathe = breatheRef.current;
    const blob = blobRef.current;
    const text = labelRef.current;
    if (!mask || !ball || !breathe || !blob || !text) return;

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
    let breathing = false;
    // The element the ball is clipped to: the hovered one, or the one it is
    // shrinking out of. Its corner radius is read once per element.
    let clipHost: HTMLElement | null = null;
    let clipRadius = 0;
    let clipValue = "";

    const HIDDEN = "inset(50%)";
    const setClip = (value: string) => {
      if (value === clipValue) return;
      clipValue = value;
      mask.style.clipPath = value;
    };
    /** Reads layout, so only call on host change, scroll or resize. */
    const clipTo = () => {
      if (!clipHost) return setClip(HIDDEN);
      const r = clipHost.getBoundingClientRect();
      const right = document.documentElement.clientWidth - r.right;
      const bottom = document.documentElement.clientHeight - r.bottom;
      setClip(
        `inset(${r.top}px ${right}px ${bottom}px ${r.left}px round ${clipRadius}px)`,
      );
    };

    const setBreathing = (on: boolean) => {
      if (on === breathing) return;
      breathing = on;
      if (on) breathe.dataset.breathing = "";
      else delete breathe.dataset.breathing;
    };

    /** Point the cursor at `host` (or nothing). */
    const enter = (host: HTMLElement | null) => {
      const next = host?.dataset.cursor ?? null;
      if (host && host !== clipHost) {
        clipHost = host;
        clipRadius =
          Number.parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0;
        clipTo();
      }
      if (next === current) return;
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
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      enter(
        (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]") ??
          null,
      );
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (current) start();
    };
    // Scrolling moves content under a still pointer, so hit-test once per
    // frame while scrolling and keep the clip glued to the card.
    let scrollQueued = false;
    const onScroll = () => {
      if (scrollQueued || target.x < -900) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        const el = document.elementFromPoint(target.x, target.y);
        enter(el?.closest<HTMLElement>("[data-cursor]") ?? null);
        if (clipHost) clipTo();
      });
    };
    const onResize = () => {
      if (clipHost) clipTo();
    };
    const onLeave = () => enter(null);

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

      const s = Math.max(show.v, 0);
      const deg = (angle * 180) / Math.PI;
      ball.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      blob.style.transform = `rotate(${deg}deg) scale(${stretch.v * s}, ${squash.v * s}) rotate(${-deg}deg)`;
      // Label trails the ball in and leads it out: fades and rises 4px.
      const fade = Math.min(Math.max((s - 0.6) / 0.35, 0), 1);
      text.style.opacity = String(fade);
      text.style.transform = `translateY(${(1 - fade) * 4}px) scale(${Math.min(s, 1)})`;

      const atRest =
        speed < 0.01 &&
        Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) < 0.1 &&
        Math.abs(stretch.vel) +
          Math.abs(squash.vel) +
          Math.abs(show.vel) +
          Math.abs(show.to - show.v) +
          Math.abs(stretch.v - 1) +
          Math.abs(squash.v - 1) <
          0.002;
      const hidden = show.to === 0 && s < 0.001;
      // Idle breathing is a CSS animation, on only while the ball is still.
      setBreathing(atRest && !hidden && !reduced.matches);
      if (hidden && Math.abs(show.vel) < 0.001) {
        clipHost = null;
        setClip(HIDDEN);
      }
      frame = atRest || hidden ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      setBreathing(false);
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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
        className="absolute top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-999px, -999px, 0)" }}
      >
        <div
          ref={breatheRef}
          className="absolute -translate-1/2 data-breathing:animate-[breathe_3s_ease-in-out_infinite]"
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
