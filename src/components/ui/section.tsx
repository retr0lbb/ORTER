import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Full-bleed section on the void with a centered 1200px frame and 24px
 * gutters (20px on mobile). `bordered` adds the 1px divider on top.
 */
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
      className={cn(bordered && "border-t border-divider", className)}
    >
      <div
        className={cn(
          "relative mx-auto flex max-w-[1200px] flex-col px-5 md:px-6",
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
        "font-display text-[30px]/[1.1] font-bold tracking-[-0.02em] text-balance text-text-hi md:text-[clamp(28px,3.6vw,44px)]/[1.1]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
