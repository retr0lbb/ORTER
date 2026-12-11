"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { SoundToggle } from "@/components/sound";
import { cn } from "@/lib/cn";
import { Icon } from "./ui/icon";
import { Logo } from "./ui/logo";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Como trabalhamos", href: "#como-trabalhamos" },
  { label: "Contato", href: "#contato" },
];

/**
 * Every section the spy watches, in page order. Sections without a nav link
 * (the hero, Dúvidas) still count, so passing through them clears the
 * highlight instead of leaving the previous link lit.
 */
const spied = [
  "top",
  "servicos",
  "trabalhos",
  "como-trabalhamos",
  "duvidas",
  "contato",
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime";

const item = cn(
  "relative flex h-9 items-center rounded-[10px] px-[14px] text-[15px] font-medium text-nav transition-colors hover:text-text-hi",
  focusRing,
);

/**
 * Tracks which section sits under a line 35% down the viewport. Uses an
 * IntersectionObserver whose root is shrunk to that one line, so exactly one
 * section matches at a time and nothing runs on scroll frames.
 */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = spied
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const onLine = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) onLine.add(e.target.id);
          else onLine.delete(e.target.id);
        }
        // Past the last section (the footer), keep whatever was lit last.
        const current = spied.find((id) => onLine.has(id));
        if (current) setActive(current);
      },
      { rootMargin: "-35% 0px -65% 0px" },
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return active;
}

/**
 * Fixed, floating glass island. Desktop: logo, section links and the green
 * "Contato" pill. Mobile: logo, "Contato" and a menu button.
 *
 * The link of the section in view is highlighted by a soft pill that slides
 * between links.
 *
 * The mobile menu panel is a sibling of the island, not a child: an element
 * with backdrop-filter becomes a backdrop root, so a blurred panel inside it
 * could only blur the island, never the page behind.
 */
export function NavIsland({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuId = useId();
  const active = useActiveSection();
  const activeHref = active ? `#${active}` : null;
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Place the sliding pill under the active desktop link. Re-measured when
  // the island resizes (fonts loading, breakpoint changes).
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const link = activeHref
        ? nav.querySelector<HTMLElement>(`[data-spy="${activeHref}"]`)
        : null;
      setPill(
        link?.offsetWidth ? { x: link.offsetLeft, w: link.offsetWidth } : null,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [activeHref]);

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
        ref={navRef}
        aria-label="Principal"
        className="glass-island relative flex h-12 items-center gap-1 rounded-[20px] p-[6px]"
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-[6px] left-0 h-9 rounded-[10px] bg-white/10 shadow-[inset_0_1px_0_#ffffff1f] transition-[translate,width,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            pill ? "opacity-100" : "opacity-0",
          )}
          style={
            pill ? { translate: `${pill.x}px 0`, width: pill.w } : undefined
          }
        />

        <a
          href="#top"
          className={cn(item, "pr-[14px] pl-[10px] hover:bg-white/8")}
        >
          <Logo size="sm" />
        </a>
        {links.map((link) => {
          const current = link.href === activeHref;
          return (
            <a
              key={link.href}
              href={link.href}
              data-spy={link.href}
              aria-current={current ? "location" : undefined}
              className={cn(
                item,
                "max-md:hidden",
                current ? "text-text-hi" : "hover:bg-white/8",
              )}
            >
              {link.label}
            </a>
          );
        })}
        <SoundToggle />
        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            item,
            "cursor-pointer px-[10px] hover:bg-white/8 md:hidden",
          )}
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
          {links.map((link) => {
            const current = link.href === activeHref;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={current ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  item,
                  current ? "bg-white/10 text-text-hi" : "hover:bg-white/8",
                )}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
