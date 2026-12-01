import Image from "next/image";
import type { ReactNode } from "react";
import { GlassButton } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Section, SectionTitle } from "@/components/ui/section";
import { Sparkle } from "@/components/ui/sparkle";
import { PlaceholderTag } from "@/components/ui/tags";

// Voice-note waveform: [height, played]
const waveform: [string, boolean][] = [
  ["h-[6px]", true],
  ["h-[12px]", true],
  ["h-[20px]", true],
  ["h-[9px]", true],
  ["h-[22px]", true],
  ["h-[14px]", true],
  ["h-[20px]", false],
  ["h-[8px]", false],
  ["h-[16px]", false],
  ["h-[22px]", false],
  ["h-[10px]", false],
  ["h-[14px]", false],
  ["h-[6px]", false],
  ["h-[18px]", false],
];

const steps = [
  {
    title: "Você chama",
    text: "Por qualquer canal acima. Uma frase já basta.",
  },
  {
    title: "A gente entende seu dia",
    text: "Uma pessoa de verdade faz duas ou três perguntas. Sem script de vendas.",
  },
  {
    title: "Proposta clara",
    text: "Escopo, prazo e preço explicados em português, sem letra miúda.",
  },
];

function IconAction({ icon, href }: { icon: IconName; href: string }) {
  return (
    <GlassButton href={href} className="bg-white/5 px-[12px] py-[10px]">
      <Icon name={icon} className="size-[16px]" />
    </GlassButton>
  );
}

function Keycap({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-[56px] shrink-0 items-center justify-center rounded-[4px] border border-b-4 border-glass-stroke bg-linear-to-b from-[#2C2F44] to-[#15161F] font-display text-[20px] font-bold text-text-hi">
      {children}
    </span>
  );
}

function DialRow({
  digit,
  title,
  handle,
  tag,
  note,
  action,
}: {
  digit: number;
  title: string;
  handle: string;
  tag?: string;
  note: string;
  action: ReactNode;
}) {
  return (
    <li className="flex items-center gap-6 border-t border-glass-stroke py-5">
      <Keycap>{digit}</Keycap>
      <div className="flex flex-1 flex-col gap-[6px]">
        <h3 className="font-display text-[16px] font-bold text-text-hi">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] tracking-label text-text-hi">
            {handle}
          </span>
          {tag && <PlaceholderTag>{tag}</PlaceholderTag>}
        </div>
        <p className="text-[14px] text-text-mid">{note}</p>
      </div>
      <div className="flex items-center gap-[10px]">{action}</div>
    </li>
  );
}

export function Contact() {
  return (
    <Section id="contato" bordered innerClassName="gap-14 py-[130px]">
      <div className="flex items-end justify-between">
        <SectionTitle className="leading-9.25">
          Sem formulário.
          <br />
          Fala com a gente.
        </SectionTitle>
        <div className="flex items-center gap-3 rounded-[3px] bg-white/5 px-[16px] py-[10px] outline-1 -outline-offset-1 outline-glass-stroke">
          <span className="text-[13px] font-medium text-text-mid">
            Canais e contatos de exemplo
          </span>
          <PlaceholderTag />
        </div>
      </div>

      <div className="flex items-center gap-16">
        <div className="flex flex-1 flex-col">
          <div className="flex justify-between pb-4 font-mono text-[11px] tracking-label">
            <span className="text-text-hi">DISCAGEM RÁPIDA</span>
            <span className="text-text-mid">
              ESCOLHA UM NÚMERO. DO OUTRO LADO TEM GENTE.
            </span>
          </div>
          <ul>
            <DialRow
              digit={1}
              title="Marcar 20 min"
              handle="CAL.COM/ORTER"
              tag="LINK DE EXEMPLO"
              note="Você conta seu dia, a gente diz o que dá pra fazer."
              action={
                <a
                  href="#contato"
                  className="flex items-center gap-2 rounded-[3px] bg-lime px-[16px] py-[12px] text-[14px] font-semibold text-void shadow-[0_0_32px_#C4FF3D55]"
                >
                  Vamos marcar
                  <Icon name="arrow-up-right" className="size-[16px]" />
                </a>
              }
            />
            <DialRow
              digit={2}
              title="Chamar no WhatsApp"
              handle="WA.ME/ORTER"
              tag="PLACEHOLDER"
              note="O jeito mais rápido de falar com a gente."
              action={<IconAction icon="arrow-up-right" href="#contato" />}
            />
            <DialRow
              digit={3}
              title="DM no Instagram"
              handle="@ORTER"
              tag="PLACEHOLDER"
              note="Viu a gente por lá? Chama na DM."
              action={<IconAction icon="arrow-up-right" href="#contato" />}
            />
            <DialRow
              digit={4}
              title="Copiar nosso e-mail"
              handle="OI@ORTER"
              tag="PLACEHOLDER"
              note="Pra quem prefere orçamento por escrito."
              action={
                <>
                  <span className="flex items-center gap-1.5 rounded-[2px] bg-white/8 px-[10px] py-[6px] font-mono text-[10px] tracking-label text-text-hi outline-1 -outline-offset-1 outline-glass-stroke">
                    <Icon name="check" className="size-3" />
                    COPIADO
                  </span>
                  <IconAction icon="copy" href="#contato" />
                </>
              }
            />
          </ul>
        </div>

        <div className="relative h-155 w-140 shrink-0 overflow-hidden rounded-sm p-3">
          <Image
            src="/images/contact-phone.png"
            alt="Telefone transparente dos anos 90"
            fill
            sizes="560px"
            className="object-cover"
          />
          <PlaceholderTag className="relative">
            IMAGEM ILUSTRATIVA
          </PlaceholderTag>
        </div>
      </div>

      <div className="flex gap-5 border-t border-glass-stroke pt-9">
        <div className="flex w-70 flex-col gap-2.5">
          <p className="font-mono text-[12px] tracking-label text-text-hi">
            O QUE ACONTECE DEPOIS
          </p>
          <p className="text-[15px]/[23px] text-text-mid">
            Do primeiro oi ao sistema funcionando.
          </p>
        </div>
        {steps.map((step, i) => (
          <div key={step.title} className="flex flex-1 flex-col gap-2.5">
            <span className="font-display text-[13px] font-bold text-lilac">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-[14px] font-bold text-text-hi">
              {step.title}
            </h3>
            <p className="text-[14px]/[21px] text-text-mid">{step.text}</p>
          </div>
        ))}
      </div>

      <Sparkle className="absolute top-22.5 left-330 size-6 fill-violet" />
      <Sparkle className="absolute top-32.5 left-322.5 size-3 fill-magenta" />
    </Section>
  );
}
