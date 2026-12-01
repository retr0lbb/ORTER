import { cn } from "@/lib/cn";

/** The four-point star, the system's one ornament. Size and fill via className. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("pointer-events-none shrink-0 overflow-visible", className)}
    >
      <path d="M12 0c0.8 7.2 4.8 11.2 12 12-7.2 0.8-11.2 4.8-12 12-0.8-7.2-4.8-11.2-12-12 7.2-0.8 11.2-4.8 12-12z" />
    </svg>
  );
}
