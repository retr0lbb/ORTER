import { Section } from "@/components/ui/section";

const questions: { q: string; a: string }[] = [
  {
    q: "Vocês só fazem chatbot de WhatsApp?",
    a: "Não. O WhatsApp é um dos canais. A gente também faz sites, sistemas sob medida, câmeras com IA e software de baixo nível em Rust.",
  },
  {
    q: "Por que Rust?",
    a: "Rust entrega a velocidade de linguagens como C e C++ e evita uma classe inteira de erros de memória que derrubam programas. Na prática, o software roda mais rápido, gasta menos para funcionar e falha menos.",
  },
  {
    q: "Quanto custa?",
    a: "Depende do que você precisa: um site simples é bem diferente de um sistema sob medida. Depois da conversa, a gente manda escopo, prazo e preço por escrito.",
  },
  {
    q: "Preciso entender de tecnologia?",
    a: "Não. A conversa é em português claro e a gente cuida da parte técnica do começo ao fim.",
  },
  {
    q: "Vocês trabalham com times de tecnologia?",
    a: "Conte como é o time e qual é o desafio. A gente diz se faz sentido e como entrar no projeto.",
  },
];

/**
 * "Dúvidas comuns": native <details> items (work without JavaScript and with
 * the keyboard). The green "+" turns into "−" when open, and where the
 * browser supports it the answer slides open instead of popping in.
 */
export function Faq() {
  return (
    <Section id="duvidas" bordered innerClassName="py-14 md:py-24">
      <div className="flex flex-wrap gap-x-[72px] gap-y-10">
        <h2 className="min-w-0 flex-[1_1_280px] font-display text-[28px]/[1.15] font-bold tracking-[-0.02em] text-balance md:text-[clamp(26px,3vw,36px)]/[1.15]">
          Dúvidas comuns
        </h2>

        <div className="flex min-w-0 flex-[2_1_460px] flex-col border-t border-glass-stroke max-md:basis-full">
          {questions.map(({ q, a }) => (
            <details
              key={q}
              className="group border-b border-divider [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-300 [&::details-content]:ease-[cubic-bezier(0.16,1,0.3,1)] open:[&::details-content]:h-auto motion-reduce:[&::details-content]:transition-none"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-[17px]/[1.4] font-semibold text-text-hi transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime md:text-[19px]/[1.4] [&::-webkit-details-marker]:hidden">
                {q}
                <PlusMinus />
              </summary>
              <p className="-mt-2 max-w-[620px] pb-[22px] text-[17px]/[1.65] text-text-mid">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Green "+" whose vertical bar folds away into a "−" when the item opens. */
function PlusMinus() {
  return (
    <span
      aria-hidden="true"
      className="relative size-4 shrink-0 text-lime transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-180 motion-reduce:transition-none"
    >
      <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-current" />
      <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:scale-y-0 motion-reduce:transition-none" />
    </span>
  );
}
