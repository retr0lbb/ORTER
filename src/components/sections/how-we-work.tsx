import { Icon, type IconName } from "@/components/ui/icon";
import { Section, SectionTitle } from "@/components/ui/section";

const steps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "message-square",
    title: "Conversa",
    text: "Você chama no WhatsApp e conta o problema. Uma pessoa responde, sem script de vendas.",
  },
  {
    icon: "file-text",
    title: "Proposta clara",
    text: "Escopo, prazo e preço por escrito, em português claro e sem letra miúda.",
  },
  {
    icon: "wrench",
    title: "Construção",
    text: "A gente constrói e mostra o andamento, pra você ver o resultado antes do fim.",
  },
  {
    icon: "check-circle",
    title: "Entrega",
    text: "O software entra no ar e a gente fica por perto pra ajustar o que for preciso.",
  },
];

/**
 * "Como trabalhamos": four steps, each under a 2px green line with its number
 * in green and a quiet icon (70% opacity) in the corner, then a closing line.
 */
export function HowWeWork() {
  return (
    <Section
      id="como-trabalhamos"
      bordered
      innerClassName="gap-14 pt-16 pb-14 md:pt-[104px] md:pb-24"
    >
      <SectionTitle className="max-w-[700px]">
        Do primeiro papo à entrega
      </SectionTitle>

      <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="flex min-w-0 flex-col gap-3.5 border-t-2 border-lime pt-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-[26px]/none font-bold text-lime">
                {i + 1}
              </span>
              <Icon
                name={step.icon}
                strokeWidth={1.7}
                className="size-[26px] text-lime opacity-70"
              />
            </div>
            <h3 className="font-display text-[19px]/[1.3] font-bold tracking-[-0.02em]">
              {step.title}
            </h3>
            <p className="text-[16px]/[1.6] text-text-mid">{step.text}</p>
          </li>
        ))}
      </ol>

      <p className="max-w-[820px] font-display text-[24px]/[1.3] font-semibold tracking-[-0.02em] text-balance md:text-[clamp(24px,2.8vw,34px)]/[1.3]">
        Uma equipe só cuida de tudo, do site ao baixo nível, sem passar a bola
        pra ninguém.
      </p>
    </Section>
  );
}
