import { TapeCounter, TapeKeys, TapeVolume } from "@/components/sound";
import { GlassButton, PrimaryButton } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { Sparkle } from "@/components/ui/sparkle";
import { PlaceholderTag } from "@/components/ui/tags";
import { cn } from "@/lib/cn";

const linkColumns = [
  {
    head: "MAPA",
    links: [
      ["Trabalhos", "#trabalhos"],
      ["Serviços", "#servicos"],
      ["Sobre", "#sobre"],
      ["Parceiros", "#parceiros"],
      ["Contato", "#contato"],
    ],
  },
  {
    head: "SERVIÇOS",
    links: [
      ["Sites e landing pages", "#servicos"],
      ["Agenda online", "#servicos"],
      ["WhatsApp com IA", "#servicos"],
      ["Sistemas e apps", "#servicos"],
      ["Câmeras com IA", "#servicos"],
    ],
  },
  {
    head: "CONTATO",
    links: [
      ["WhatsApp", "#contato"],
      ["Instagram", "#contato"],
      ["E-mail", "#contato"],
    ],
  },
];

const socials: { icon: IconName; label: string }[] = [
  { icon: "instagram", label: "Instagram" },
  { icon: "linkedin", label: "LinkedIn" },
  { icon: "message-circle", label: "WhatsApp" },
];

// Six hub teeth around the reel center.
const reelTeeth = [
  "left-[28.5px] top-[21.5px]",
  "left-[25px] top-[27.5px]",
  "left-[18px] top-[27.5px]",
  "left-[14.5px] top-[21.5px]",
  "left-[18px] top-[15.5px]",
  "left-[25px] top-[15.5px]",
];

const label = "font-mono text-[8px] tracking-label text-[#4A5060]";

function Reel() {
  return (
    <span className="relative size-[46px] rounded-full bg-[#3A2B22] sound-on:animate-[spin_2.4s_linear_infinite]">
      <span className="absolute top-[9px] left-[9px] size-[28px] rounded-full border-[6.3px] border-[#E6E9F0]" />
      {reelTeeth.map((pos) => (
        <span
          key={pos}
          className={cn("absolute size-[3px] bg-[#E6E9F0]", pos)}
        />
      ))}
    </span>
  );
}

/** Prop: flat, skeuomorphic brushed-metal walkman. */
function Walkman() {
  return (
    <div className="flex w-[380px] flex-col gap-3 rounded-[6px] bg-[linear-gradient(-90deg,#C3C8D1_0%,#E7EAEF_35%,#B9BEC8_60%,#DDE1E7_100%)] p-[14px] outline-1 -outline-offset-1 outline-black/50">
      <div className="flex items-center justify-between">
        <div className="flex items-end gap-2">
          <span className="font-display text-[12px] font-bold tracking-[1px] text-[#1A1D26]">
            ORTER FM
          </span>
          <span className={label}>AUTO REVERSE</span>
        </div>
        <div className="flex items-center gap-[6px]">
          <span className="size-[7px] rounded-full bg-[#7A2A26] outline-1 -outline-offset-1 outline-[#7A0F0A] sound-on:bg-[#FF3B30]" />
          <span className={label}>PLAY</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-[4px] bg-linear-to-b from-[#2A2D38] to-[#14151C] p-[10px] outline-2 -outline-offset-1 outline-black/60">
        <div className="flex items-center justify-between rounded-[2px] bg-[#EDEFF4] px-[8px] py-[5px]">
          <span className="text-[12px] font-semibold text-[#1A1D26]">
            Night Drive (Aero Mix)
          </span>
          <span className={label}>LADO A</span>
        </div>
        <div className="flex items-center justify-between px-[18px] py-[2px]">
          <Reel />
          <span className="flex h-[22px] w-[110px] items-center rounded-[2px] bg-[#0B0C10] px-[6px] outline-1 -outline-offset-1 outline-white/12">
            <span className="h-[4px] w-full bg-[#5A4030]" />
          </span>
          <Reel />
        </div>
        <div className="flex justify-between font-mono text-[9px] tracking-label">
          <TapeCounter className="text-text-mid" />
          <span className="text-text-dim">TYPE II · CrO2</span>
        </div>
      </div>

      <div className="flex items-center gap-[10px]">
        <TapeKeys />
        <div className="flex flex-1 flex-col gap-[1px]">
          <span className={label}>VOL</span>
          <TapeVolume />
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[linear-gradient(180deg,#05060F_0%,#0B0820_70%,#1A0B33_100%)]">
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-16 px-10 pt-24 pb-8">
        <div className="flex items-start justify-between">
          <div className="flex w-[400px] flex-col gap-5">
            <Logo />
            <p className="text-[15px]/[24px] text-text-mid">
              Retro ao contrário. Tecnologia de ponta a ponta para pequenos
              negócios: do site às câmeras com IA.
            </p>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <GlassButton
                  key={s.icon}
                  href="#contato"
                  aria-label={s.label}
                  className="size-[36px] bg-glass"
                >
                  <Icon name={s.icon} className="size-[16px]" />
                </GlassButton>
              ))}
              <PlaceholderTag />
            </div>
          </div>

          <Walkman />

          <nav className="flex gap-24 pt-2">
            {linkColumns.map((col) => (
              <div key={col.head} className="flex flex-col gap-[14px]">
                <span className="font-mono text-[11px] tracking-label text-text-dim">
                  {col.head}
                </span>
                {col.links.map(([text, href]) => (
                  <a
                    key={text}
                    href={href}
                    className="text-[15px] text-text-hi hover:text-text-mid"
                  >
                    {text}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-between border-y border-glass-stroke py-7">
          <p className="font-display text-[17px] font-bold text-text-hi">
            Tem uma ideia pro seu negócio? A gente constrói.
          </p>
          <PrimaryButton href="#contato" size="md">
            Vamos marcar 20 min
          </PrimaryButton>
        </div>

        <p className="text-center font-display text-[84px]/[76px] font-bold tracking-[4px] text-text-hi">
          ORTER®
        </p>

        <div className="flex items-center justify-between font-mono text-[11px] tracking-label">
          <span className="text-text-mid">© 2026 ORTER</span>
          <span className="text-text-mid">
            FEITO PARA PEQUENOS NEGÓCIOS DO BRASIL
          </span>
          <a href="#top" className="flex items-center gap-2 text-text-hi">
            VOLTAR AO TOPO
            <Icon name="arrow-up" />
          </a>
        </div>

        <Sparkle className="absolute top-[470px] left-[1180px] size-[18px] fill-white" />
        <Sparkle className="absolute top-[520px] left-[430px] size-[12px] fill-ice" />
      </div>
    </footer>
  );
}
