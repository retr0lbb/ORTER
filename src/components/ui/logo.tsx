import { cn } from "@/lib/cn";

const sizes = {
  sm: { orb: "size-[28px]", text: "text-[14px]" },
  md: { orb: "size-[26px]", text: "text-[16px]" },
};

export function Logo({
  size = "md",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span className={cn("flex w-fit items-center gap-[10px]", className)}>
      <span className={cn("bg-orb shrink-0 rounded-full", sizes[size].orb)} />
      <span
        className={cn(
          "font-display font-bold tracking-[1px] text-text-hi",
          sizes[size].text,
        )}
      >
        ORTER
      </span>
    </span>
  );
}
