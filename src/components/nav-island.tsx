import { cn } from "@/lib/cn";
import { Logo } from "./ui/logo";
import { Icon } from "./ui/icon";

const links = [
  { label: "Serviços", href: "#servicos", menu: true },
  { label: "Trabalhos", href: "#trabalhos", active: true },
  { label: "Sobre", href: "#sobre" },
  { label: "Parceiros", href: "#parceiros" },
  { label: "Contato", href: "#contato" },
];

export function NavIsland({ className }: { className?: string }) {
  return (
    <nav
      className={cn(
        "flex items-center gap-[2px] rounded-2xl bg-island/90 p-[6px] shadow-[0_12px_32px_#00000066] outline-1 -outline-offset-1 outline-white/8 backdrop-blur-[12px]",
        className,
      )}
    >
      <a href="#top" className="rounded-[12px] py-[6px] pr-[14px] pl-[8px]">
        <Logo size="sm" />
      </a>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-current={link.active ? "page" : undefined}
          className={cn(
            "flex items-center gap-[6px] rounded-[10px] px-[16px] py-[11px] text-[15px] font-medium transition-colors",
            link.active ? "bg-glass text-text-hi" : "text-nav hover:bg-white/5",
          )}
        >
          {link.label}
          {link.menu && <Icon name="chevron-down" className="text-text-dim" />}
        </a>
      ))}
      <div className="flex items-center gap-[6px] rounded-[10px] bg-white/5 px-[16px] py-[11px] text-[14px]">
        <span className="font-semibold text-text-hi">PT</span>
        <span className="text-text-dim">/</span>
        <span className="font-medium text-text-mid">EN</span>
      </div>
    </nav>
  );
}