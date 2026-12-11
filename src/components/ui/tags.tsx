import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Honesty tag: light cell, dark text, 10px. Marks anything not yet real
 * ("PLACEHOLDER") or not yet verified ("A CONFIRMAR").
 */
export function PlaceholderTag({
  children = "PLACEHOLDER",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-[2px] bg-text-hi px-[6px] py-[3px] text-[10px]/[1.2] font-bold uppercase tracking-[0.08em] text-void",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-[2px] px-[8px] py-[5px] font-mono text-[10px] uppercase tracking-label text-text-hi outline-1 -outline-offset-1 outline-glass-stroke">
      {children}
    </span>
  );
}

const chipSizes = {
  md: "gap-[10px] rounded-[4px] bg-deep/60 px-[14px] py-[9px] text-[11px] backdrop-blur-[10px]",
  sm: "gap-[8px] rounded-[3px] bg-deep/[0.67] px-[12px] py-[8px] text-[10px] backdrop-blur-[8px]",
};

/** Floating status chip with a chrome stroke and a flat dot. */
export function StatusChip({
  children,
  size = "md",
  dotClassName = "bg-aqua",
  className,
}: {
  children: ReactNode;
  size?: keyof typeof chipSizes;
  dotClassName?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border border-chrome flex w-fit items-center font-mono tracking-label whitespace-nowrap text-text-hi",
        chipSizes[size],
        className,
      )}
    >
      <span
        className={cn(
          "shrink-0 rounded-full",
          size === "md" ? "size-[7px]" : "size-[6px]",
          dotClassName,
        )}
      />
      {children}
    </div>
  );
}
