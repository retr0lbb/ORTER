import type { Format } from "@number-flow/react";
import type { ReactNode } from "react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Icon, type IconName } from "@/components/ui/icon";
import { Section, SectionTitle } from "@/components/ui/section";
import { PlaceholderTag } from "@/components/ui/tags";

type Service = {
  icon: IconName;
  title: string;
  text: ReactNode;
  metric: number;
  /** Intl number format for the metric (pt-BR). */
  format?: Format;
  prefix?: string;
  suffix?: string;
  caption: string;
  /** Honesty tag until the number is real and verified. */
  tag: "A CONFIRMAR" | "PLACEHOLDER";
};

const services: Service[] = [
  {
    icon: "globe",
    title: "Sites e landing pages",
    text: "Seu negócio aparece quando o cliente procura, com serviços, endereço e um jeito fácil de falar com você.",
    metric: 100_000,
    // "~100 mil"
    format: { notation: "compact", compactDisplay: "short" },
    prefix: "~",
    caption: "novas visitas, somando todos os sites que entregamos",
    tag: "A CONFIRMAR",
  },
  {
    icon: "message-square",
    title: "Agenda e atendimento",
    text: "O cliente marca horário e tira dúvidas sem você parar o que está fazendo, inclusive pelo WhatsApp.",
    metric: 100,
    caption:
      "atendimentos e agendamentos feitos sem ninguém atender o telefone",
    tag: "PLACEHOLDER",
  },
  {
    icon: "layers",
    title: "Sistemas e apps sob medida",
    text: "Vendas, estoque, pedidos e entregas num só lugar, do jeito que o seu negócio funciona.",
    metric: 32.91,
    format: { maximumFractionDigits: 2 },
    caption: "horas de trabalho manual poupadas por mês, somando os clientes",
    tag: "PLACEHOLDER",
  },
  {
    icon: "camera",
    title: "Câmeras e dispositivos com IA",
    text: "Câmeras que avisam o que importa, sem ninguém olhando a tela o dia todo.",
    metric: 1321,
    caption: "câmeras e dispositivos monitorados com IA",
    tag: "PLACEHOLDER",
  },
  {
    icon: "cpu",
    title: "Software de baixo nível em Rust",
    text: (
      <>
        Programas rápidos, leves e confiáveis, para quando o desempenho não pode
        falhar.{" "}
        <a
          href="#rust"
          className="border-b border-lime font-medium text-text-hi transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime"
        >
          Ver como
        </a>
      </>
    ),
    metric: 11.22,
    format: { maximumFractionDigits: 2 },
    suffix: "x",
    caption: "mais rápido que a versão anterior do mesmo programa",
    tag: "PLACEHOLDER",
  },
];

function ServiceRow({ service }: { service: Service }) {
  return (
    <li className="flex flex-wrap gap-y-5 border-b border-divider py-7 md:gap-x-14 md:gap-y-6 md:py-8">
      <div className="flex min-w-0 flex-[1_1_100%] flex-col gap-3 md:flex-[1_1_380px]">
        <div className="flex items-center gap-4">
          <span className="glass flex size-11 shrink-0 items-center justify-center rounded-[12px] text-lime">
            <Icon
              name={service.icon}
              strokeWidth={1.7}
              className="size-[22px]"
            />
          </span>
          <h3 className="font-display text-[22px]/[1.25] font-bold tracking-[-0.02em] text-balance">
            {service.title}
          </h3>
        </div>
        <p className="max-w-[520px] text-[16px]/[1.55] text-text-mid md:text-[18px]/[1.55]">
          {service.text}
        </p>
      </div>

      <div className="flex min-w-0 max-w-[440px] flex-[1_1_100%] flex-col gap-2 md:flex-[1_1_300px]">
        <AnimatedNumber
          value={service.metric}
          format={service.format}
          prefix={service.prefix}
          suffix={service.suffix}
          className="font-display text-[36px]/none font-bold tracking-[-0.03em] text-lime tabular-nums md:text-[40px]/none"
        />
        <span className="text-[15px]/[1.5] text-text-mid">
          {service.caption}
        </span>
        <PlaceholderTag>{service.tag}</PlaceholderTag>
      </div>
    </li>
  );
}

export function Services() {
  return (
    <Section
      id="servicos"
      bordered
      innerClassName="gap-8 pt-16 pb-14 md:gap-12 md:pt-[104px] md:pb-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
        <SectionTitle className="flex-[1_1_100%] md:flex-[1_1_380px]">
          O que a gente constrói
        </SectionTitle>
        <p className="max-w-[480px] flex-[1_1_100%] text-[18px]/[1.6] text-text-mid md:flex-[1_1_320px]">
          Cada serviço vem com um resultado em números, pra você ver o tamanho
          do que dá pra entregar.
        </p>
      </div>

      <ul className="flex flex-col border-t border-glass-stroke">
        {services.map((service) => (
          <ServiceRow key={service.title} service={service} />
        ))}
      </ul>
    </Section>
  );
}
