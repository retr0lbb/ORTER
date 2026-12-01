import Image from "next/image";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { Sparkle } from "@/components/ui/sparkle";
import { PlaceholderTag } from "@/components/ui/tags";
import { cn } from "@/lib/cn";

const capabilities = [
  ["Sites e landing pages", "Agenda online", "WhatsApp com IA"],
  ["Sistemas de gestão", "Apps sob medida", "Câmeras com IA"],
];

const promises = [
  {
    title: "Papo de 20 min",
    text: "Você conta como é o seu dia. A gente diz o que dá pra fazer.",
  },
  {
    title: "Ponta a ponta",
    text: "Da ideia ao sistema funcionando, sem passar a bola pra ninguém.",
  },
  {
    title: "Sem tecniquês",
    text: "Tudo explicado em português claro, do orçamento à entrega.",
  },
  {
    title: "Do site às câmeras",
    text: "Site, agenda, WhatsApp com IA, sistemas e câmeras inteligentes.",
  },
];

const windowButtons: { icon: IconName; className: string }[] = [
  {
    icon: "minus",
    className:
      "w-[28px] rounded-bl-[4px] bg-linear-to-b from-white/35 via-white/15 via-48% to-white/15 outline-[#0A1220]",
  },
  {
    icon: "square",
    className:
      "w-[27px] bg-linear-to-b from-white/35 via-white/15 via-48% to-white/15 outline-[#0A1220]",
  },
  {
    icon: "x",
    className:
      "w-[46px] rounded-br-[4px] bg-[linear-gradient(180deg,#E9A38F_0%,#D25A3E_48%,#B23417_52%,#D8582E_100%)] outline-[#3A0D05]",
  },
];

/** Prop: a faithful Windows Vista Aero window. */
function AeroWindow({
  title,
  status,
  progress,
  children,
}: {
  title: string;
  status: string;
  progress: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[8px_8px_4px_4px] bg-[linear-gradient(-115.7deg,#FFFFFF00_31%,#FFFFFF1F_34.8%,#FFFFFF00_39.3%,#FFFFFF00_53.8%,#FFFFFF14_57.6%,#FFFFFF00_60.7%),linear-gradient(180deg,#5C86B0D9_0%,#2B4663E6_9%,#16263AF0_50%,#0F1B2AF5_100%)] px-[7px] pb-[7px] shadow-[0_24px_60px_#000000B3] outline-1 -outline-offset-1 outline-white/40 backdrop-blur-[10px]">
      <div className="flex h-[34px] items-center justify-between pl-[6px]">
        <div className="flex items-center gap-[8px]">
          <span className="bg-orb size-[14px] rounded-full" />
          <span className="text-[13px] font-medium text-white drop-shadow-[0_0_5px_#FFFFFFB3]">
            {title}
          </span>
        </div>
        <div className="flex">
          {windowButtons.map((b) => (
            <span
              key={b.icon}
              className={cn(
                "flex h-[19px] items-center justify-center text-white outline-1 -outline-offset-1",
                b.className,
              )}
            >
              <Icon name={b.icon} className="size-[10px]" />
            </span>
          ))}
        </div>
      </div>
      <div className="relative h-[400px] w-full outline-1 -outline-offset-1 outline-[#0A1220]">
        {children}
      </div>
      <div className="flex items-center gap-[14px] px-[4px] pt-[9px] pb-[2px] text-[12px] text-white">
        <span>{status}</span>
        <span className="flex h-[14px] flex-1 overflow-hidden rounded-[2px] bg-linear-to-b from-[#F3F3F3] to-[#DADADA] outline-1 -outline-offset-1 outline-[#6E7A86]">
          <span className="h-full w-[290px] bg-[linear-gradient(180deg,#C8F5BE_0%,#6FD657_45%,#36B21F_55%,#5ACB40_100%)]" />
        </span>
        <span className="font-semibold">{progress}</span>
      </div>
    </div>
  );
}

export function About() {
  return (
    <Section id="sobre" innerClassName="gap-20 py-[130px]">
      <div className="flex gap-20">
        <div className="flex flex-1 flex-col gap-8">
          <p className="text-[28px]/[36px] font-medium tracking-[-0.6px] text-text-hi">
            Orter é retro ao contrário: a gente pega o futuro que a internet
            prometeu e entrega do jeito que funciona no seu dia.
          </p>
          <p className="w-[560px] text-[16px]/[26px] text-text-mid">
            Fazemos tudo de ponta a ponta, da primeira conversa ao sistema
            rodando, para oficinas, estúdios de unha, salões e lojas de bairro
            que as grandes agências não atendem.
          </p>
          <div id="servicos" className="flex gap-6">
            {capabilities.map((column) => (
              <ul key={column[0]} className="flex flex-1 flex-col">
                {column.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-[14px] border-t border-glass-stroke py-[13px] text-[16px] font-medium text-text-hi"
                  >
                    <Sparkle className="size-[10px] fill-lilac" />
                    {cap}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="relative w-[560px] shrink-0 pt-6">
          <AeroWindow
            title="equipe_orter.hdr — Visualizador"
            status="carregando otimismo.exe"
            progress="82%"
          >
            <Image
              src="/images/generated.png"
              alt="Equipe trabalhando num escritório futurista"
              fill
              sizes="546px"
              className="object-cover"
            />
            <PlaceholderTag className="absolute top-3 left-3">
              IMAGEM ILUSTRATIVA
            </PlaceholderTag>
          </AeroWindow>

          <span className="absolute top-0 -left-12 origin-top-left -rotate-8 rounded-[2px] bg-magenta px-[14px] py-[9px] font-mono text-[12px] font-bold tracking-[1px] text-white shadow-[0_12px_24px_#000000AA]">
            OLÁ DE 2030
          </span>
          <span className="absolute top-[400px] left-[470px] flex size-[112px] origin-top-left rotate-10 flex-col items-center justify-center gap-[2px] rounded-full bg-[radial-gradient(ellipse_65%_65%_at_35%_30%,#FFFFFF_0%,#BFF4FF_40%,#3FA9FF_100%)] text-ink shadow-[0_12px_24px_#000000AA] outline-2 -outline-offset-1 outline-white">
            <span className="font-display text-[18px] font-bold">ORTER</span>
            <span className="text-center font-mono text-[9px]/[12px] tracking-[1px]">
              RETRO AO
              <br />
              CONTRÁRIO
            </span>
          </span>
        </div>
      </div>

      <div className="flex gap-6">
        {promises.map((p) => (
          <div
            key={p.title}
            className="flex flex-1 flex-col gap-[10px] border-t border-glass-stroke pt-[22px]"
          >
            <h3 className="font-display text-[15px] font-bold text-text-hi">
              {p.title}
            </h3>
            <p className="text-[14px]/[21px] text-text-mid">{p.text}</p>
          </div>
        ))}
      </div>

      <Sparkle className="absolute top-[70px] left-[1330px] size-[22px] fill-lilac" />
      <Sparkle className="absolute top-[108px] left-[1372px] size-[12px] fill-magenta" />
    </Section>
  );
}
