"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./ui/icon";
import { Logo } from "./ui/logo";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Como trabalhamos", href: "#como-trabalhamos" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime";

const item = cn(
  "flex h-9 items-center rounded-[10px] px-[14px] text-[15px] font-medium text-nav transition-colors hover:bg-white/8 hover:text-text-hi",
  focusRing,
);

/**
 * Fixed, floating glass island. Desktop: logo, section links and the green
 * "Contato" pill. Mobile: logo, "Contato" and a menu button.
 *
 * The mobile menu panel is a sibling of the island, not a child: an element
 * with backdrop-filter becomes a backdrop root, so a blurred panel inside it
 * could only blur the island, never the page behind.
 */
export function NavIsland({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <nav
        aria-label="Principal"
        className="glass-island relative flex h-12 items-center gap-1 rounded-[20px] p-[6px]"
      >
        <a href="#top" className={cn(item, "pr-[14px] pl-[10px]")}>
          <Logo size="sm" />
        </a>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={cn(item, "max-md:hidden")}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contato"
          className={cn(
            "flex h-9 items-center rounded-[12px] bg-white/8 px-4 text-[15px] font-semibold text-lime shadow-[inset_0_1px_0_#ffffff2e] transition-colors hover:bg-white/12",
            focusRing,
          )}
        >
          Contato
        </a>
        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
          className={cn(item, "cursor-pointer px-[10px] md:hidden")}
        >
          <Icon name={open ? "x" : "menu"} className="size-5" />
        </button>
      </nav>

      <div
        id={menuId}
        hidden={!open}
        className="glass-island absolute top-[calc(100%+12px)] right-0 w-56 rounded-[18px] p-[6px] md:hidden"
      >
        <div className="flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={item}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
