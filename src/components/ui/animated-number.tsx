"use client";

import NumberFlow, { type Format } from "@number-flow/react";
import { useEffect, useRef, useState } from "react";

/**
 * A number that rolls up from zero the first time it scrolls into view.
 * Formatting is pt-BR by default; NumberFlow skips the animation when the
 * viewer prefers reduced motion.
 */
export function AnimatedNumber({
  value,
  format,
  prefix,
  suffix,
  locales = "pt-BR",
  threshold = 0.6,
  className,
}: {
  value: number;
  format?: Format;
  prefix?: string;
  suffix?: string;
  locales?: Intl.LocalesArgument;
  /** How much of the number must be visible before it animates, 0..1. */
  threshold?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <span ref={ref} className={className}>
      <NumberFlow
        value={inView ? value : 0}
        format={format}
        prefix={prefix}
        suffix={suffix}
        locales={locales}
        spinTiming={{
          duration: 1400,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        willChange
      />
    </span>
  );
}
