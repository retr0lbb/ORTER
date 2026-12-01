import { type Project, ProjectCard } from "@/components/project-card";
import { GlassButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionTitle } from "@/components/ui/section";

const columns: Project[][] = [
  [
    {
      client: "01 — LOJA DE ROUPAS",
      title: "O caixa do dia, na palma da mão.",
      description:
        "Vendas, estoque e fiado num app simples. O resumo do dia aparece como previsão do tempo: sol quando está tudo certo, nuvem quando algo pede atenção.",
      tags: ["SISTEMA DE GESTÃO", "APP"],
      service: "Sistema de gestão",
      image: "/images/generated-1.png",
      imageHeight: "h-[460px]",
      featured: true,
    },
    {
      client: "05 — MERCADINHO DO BAIRRO",
      title: "Pedido pelo WhatsApp, sem confusão.",
      description:
        "O cliente manda a lista, o assistente monta o pedido, confirma o total e avisa quando saiu pra entrega.",
      tags: ["WHATSAPP COM IA", "PEDIDOS"],
      service: "WhatsApp com IA",
      image: "/images/generated-2.png",
      imageHeight: "h-[320px]",
    },
  ],
  [
    {
      client: "02 — CLÍNICA DE ESTÉTICA",
      title: "Agenda que se organiza sozinha.",
      description:
        "Clientes marcam pelo celular, recebem lembrete e remarcam sem ligar. Menos falta, menos buraco na agenda.",
      tags: ["AGENDA ONLINE", "LEMBRETES"],
      service: "Agenda online",
      image: "/images/generated-4.png",
      imageHeight: "h-[300px]",
    },
    {
      client: "06 — ESCRITÓRIO DE CONTABILIDADE",
      title: "Dúvida respondida antes do café.",
      description:
        "Um assistente que responde as perguntas de sempre dos clientes e só chama a equipe quando precisa de gente.",
      tags: ["ASSISTENTE COM IA", "ATENDIMENTO"],
      service: "Assistente com IA",
      image: "/images/generated-5.png",
      imageHeight: "h-[420px]",
    },
  ],
  [
    {
      client: "03 — ESTÚDIO DE MÚSICA",
      title: "Um site que toca antes de você ligar.",
      description:
        "Site com os trabalhos do estúdio, player de amostras e horários livres pra reservar a sala direto pelo celular.",
      tags: ["SITE", "RESERVAS"],
      service: "Site + reservas",
      image: "/images/generated-6.png",
      imageHeight: "h-[400px]",
    },
    {
      client: "07 — OFICINA MECÂNICA",
      title: "Revisão marcada, carro lembrado.",
      description:
        "Agenda de serviços com lembrete automático de revisão no WhatsApp e o histórico de cada carro num só lugar.",
      tags: ["AGENDA", "WHATSAPP"],
      service: "Agenda + WhatsApp",
      image: "/images/generated-3.png",
      imageHeight: "h-[340px]",
    },
  ],
  [
    {
      client: "04 — PADARIA COM ENTREGA",
      title: "Rota de entrega sem papelzinho.",
      description:
        "Os pedidos do dia num mapa, a rota sugerida pro entregador e um aviso pro cliente quando o pão está chegando.",
      tags: ["SISTEMA", "ENTREGAS"],
      service: "Sistema de entregas",
      image: "/images/generated-7.png",
      imageHeight: "h-[280px]",
    },
    {
      client: "08 — NAIL DESIGNER",
      title: "Atende no WhatsApp até de madrugada.",
      description:
        "Responde preço, horário e endereço, mostra os trabalhos e marca o horário enquanto você está com outra cliente.",
      tags: ["WHATSAPP COM IA", "AGENDA"],
      service: "WhatsApp com IA",
      image: "/images/generated-8.png",
      imageHeight: "h-[460px]",
    },
  ],
];

export function Projects() {
  return (
    <Section id="trabalhos" innerClassName="gap-14 py-[130px]">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-4.5">
          <SectionTitle>
            O que ja FIZEMOS
          </SectionTitle>
        </div>
      </div>

      <div className="flex items-start gap-4">
        {columns.map((column) => (
          <div key={column[0].client} className="flex flex-1 flex-col gap-4">
            {column.map((project) => (
              <ProjectCard key={project.client} project={project} />
            ))}
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <GlassButton
          href="#contato"
          className="gap-2.5 bg-glass px-6.5 py-4 text-[15px] font-medium outline-white/25"
        >
          Quero algo assim pro meu negócio
          <Icon name="arrow-right" className="size-4" />
        </GlassButton>
      </div>
    </Section>
  );
}
