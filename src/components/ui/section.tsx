import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Full-bleed section on the void with a centered 1440 frame and 40px gutters. */
export function Section({
  id,
  bordered = false,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  bordered?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(bordered && "border-t border-glass-stroke", className)}
    >
      <div
        className={cn(
          "relative mx-auto flex max-w-[1440px] flex-col px-10",
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display text-[34px]/[39px] font-bold text-text-hi",
        className,
      )}
    >
      {children}
    </h2>
  );
}
