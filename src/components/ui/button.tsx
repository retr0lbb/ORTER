import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

const primarySizes = {
  lg: {
    root: "gap-[14px] py-[18px] pr-[20px] pl-[28px] text-[17px]",
    orb: "size-[30px]",
    icon: "size-[14px]",
  },
  md: {
    root: "gap-[12px] py-[16px] pr-[18px] pl-[26px] text-[15px]",
    orb: "size-[26px]",
    icon: "size-[13px]",
  },
};

/**
 * The one green action per screen: flat fill, 4px corners, no glow, and a
 * void orb holding a green arrow. Lifts 2px and lightens on hover.
 */
export function PrimaryButton({
  size = "lg",
  className,
  children,
  ...props
}: ComponentProps<"a"> & { size?: keyof typeof primarySizes }) {
  const s = primarySizes[size];
  return (
    <a
      className={cn(
        "inline-flex w-fit items-center rounded-[4px] bg-lime font-semibold text-void transition-[translate,scale,background-color] duration-150 ease-out hover:-translate-y-0.5 hover:bg-lime-hover active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime motion-reduce:transition-none",
        s.root,
        className,
      )}
      {...props}
    >
      {children}
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-void text-lime",
          s.orb,
        )}
      >
        <Icon name="arrow-up-right" className={s.icon} />
      </span>
    </a>
  );
}

/** Glass fill, 1px glass stroke, 3px corners. Padding/size come from className. */
export function GlassButton({
  className,
  children,
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[3px] text-text-hi outline-1 -outline-offset-1 outline-glass-stroke transition-colors hover:bg-white/10",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
