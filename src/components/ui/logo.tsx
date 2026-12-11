import { cn } from "@/lib/cn";

const sizes = {
  sm: { mark: 24, text: "text-[16px]" },
  md: { mark: 26, text: "text-[16px]" },
};

/** The mini eye: chrome sclera, green iris, pupil and a catch-light. */
export function EyeMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="16" cy="16" r="15" fill="#F5F7FB" />
      <circle cx="16" cy="17" r="9" fill="#36D6A0" />
      <circle cx="18" cy="16" r="4.4" fill="#07050C" />
      <circle cx="19.6" cy="14.4" r="1.4" fill="#F4F3FA" />
    </svg>
  );
}

export function Logo({
  size = "md",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span className={cn("flex w-fit items-center gap-[10px]", className)}>
      <EyeMark size={sizes[size].mark} />
      <span
        className={cn(
          "font-display font-extrabold tracking-[0.08em] text-text-hi",
          sizes[size].text,
        )}
      >
        ORTER
      </span>
    </span>
  );
}
