"use client";

/**
 * GSAP setup + motion helpers, tuned to the design's motion spec:
 * ease cubic-bezier(.2,.8,.2,1), FAST 180ms / BASE 420ms / SLOW 900ms,
 * prefers-reduced-motion → fades only.
 *
 * Use the helpers inside `useGSAP` so tweens and ScrollTriggers are reverted
 * automatically. Helpers that attach listeners return a cleanup function:
 * return it from the `useGSAP` callback.
 *
 *   const scope = useRef<HTMLDivElement>(null);
 *   useGSAP(() => {
 *     reveal(".promise", { stagger: 0 });
 *     return magnetic(buttonRef.current);
 *   }, { scope });
 */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);

export const motion = {
  ease: CustomEase.create("orter", ".2,.8,.2,1"),
  fast: 0.18,
  base: 0.42,
  slow: 0.9,
} as const;

gsap.defaults({ ease: motion.ease, duration: motion.base });

type Targets = gsap.TweenTarget;
type Cleanup = () => void;
const noop: Cleanup = () => {};

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Fade (and rise) elements in once when they scroll into view. */
export function reveal(
  targets: Targets,
  {
    y = 24,
    stagger = 0.06,
    start = "top 85%",
    ...vars
  }: gsap.TweenVars & { y?: number; start?: string } = {},
) {
  const elements = gsap.utils.toArray<Element>(targets);
  return gsap.from(elements, {
    autoAlpha: 0,
    y: prefersReducedMotion() ? 0 : y,
    stagger,
    scrollTrigger: { trigger: elements[0], start, once: true },
    ...vars,
  });
}

/**
 * Words rise from a mask with a 60ms stagger (the hero headline reveal).
 * Pass `scroll: true` to wait until the text scrolls into view.
 */
export function revealText(
  target: gsap.DOMTarget,
  {
    type = "words",
    stagger = 0.06,
    scroll = false,
    ...vars
  }: gsap.TweenVars & {
    type?: "lines" | "words" | "chars";
    scroll?: boolean;
  } = {},
) {
  if (prefersReducedMotion()) {
    return gsap.from(target, { autoAlpha: 0, ...vars });
  }
  const split = SplitText.create(target, { type, mask: type });
  const pieces = split[type];
  return gsap.from(pieces, {
    yPercent: 110,
    stagger,
    duration: motion.slow,
    scrollTrigger: scroll
      ? { trigger: split.elements[0], start: "top 85%", once: true }
      : undefined,
    onComplete: () => split.revert(),
    ...vars,
  });
}

/** Pull an element toward the pointer, up to `strength` px (magnetic CTA). */
export function magnetic(element: HTMLElement | null, strength = 8): Cleanup {
  if (!element || prefersReducedMotion()) return noop;
  const x = gsap.quickTo(element, "x", { duration: motion.base });
  const y = gsap.quickTo(element, "y", { duration: motion.base });

  const onMove = (e: PointerEvent) => {
    const r = element.getBoundingClientRect();
    x(((e.clientX - r.left) / r.width - 0.5) * 2 * strength);
    y(((e.clientY - r.top) / r.height - 0.5) * 2 * strength);
  };
  const onLeave = () => {
    x(0);
    y(0);
  };

  element.addEventListener("pointermove", onMove);
  element.addEventListener("pointerleave", onLeave);
  return () => {
    element.removeEventListener("pointermove", onMove);
    element.removeEventListener("pointerleave", onLeave);
  };
}

/** 3D tilt following the pointer, up to `degrees` (the Aero window). */
export function tilt(element: HTMLElement | null, degrees = 6): Cleanup {
  if (!element || prefersReducedMotion()) return noop;
  gsap.set(element, { transformPerspective: 900 });
  const rx = gsap.quickTo(element, "rotationX", { duration: motion.slow });
  const ry = gsap.quickTo(element, "rotationY", { duration: motion.slow });

  const onMove = (e: PointerEvent) => {
    const r = element.getBoundingClientRect();
    ry(((e.clientX - r.left) / r.width - 0.5) * 2 * degrees);
    rx(-((e.clientY - r.top) / r.height - 0.5) * 2 * degrees);
  };
  const onLeave = () => {
    rx(0);
    ry(0);
  };

  element.addEventListener("pointermove", onMove);
  element.addEventListener("pointerleave", onLeave);
  return () => {
    element.removeEventListener("pointermove", onMove);
    element.removeEventListener("pointerleave", onLeave);
  };
}

/** Move an element by ±`distance` px as it scrolls through the viewport. */
export function parallax(target: gsap.DOMTarget, distance = 12) {
  if (prefersReducedMotion()) return null;
  return gsap.fromTo(
    target,
    { y: -distance },
    {
      y: distance,
      ease: "none",
      scrollTrigger: {
        trigger: target as gsap.DOMTarget,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    },
  );
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
