import { LiquidCursor } from "@/components/liquid-cursor";
import { type Project, ProjectCard } from "@/components/project-card";
import { Section, SectionTitle } from "@/components/ui/section";

const projects: Project[] = [
  {
    category: "Software em Rust",
    name: "RusBuck",
    description:
      "Programa rust que faz prvisionamento de arquivos e imagens em url de blob storages fazendo 70% mais rapido do que soluções em nuvem.",
    result: "de 22ms de tempo de requisição para 12 nano segundos",
    tag: "A CONFIRMAR",
  },
  {
    category: "Atendimento",
    name: "Mimer Bot",
    description:
      "Asistente de WhatsApp que consegue entender o negocio e executar tarefas simples de forma nativa",
    result: "22 atendimentos auto gerenciados",
    tag: "PLACEHOLDER",
  },
  {
    category: "IA e dispositivos",
    name: "[Nome do projeto]",
    description:
      "Câmeras com IA que avisam [o que importa] para [tipo de cliente].",
    result: "[número real]",
    tag: "PLACEHOLDER",
  },
];

export function Projects() {
  return (
    <Section id="trabalhos" bordered innerClassName="gap-10 py-14 md:py-24">
      <div className="flex max-w-[700px] flex-col gap-4">
        <SectionTitle>Trabalhos</SectionTitle>
        <p className="text-[18px]/[1.6] text-text-mid">
          Os projetos reais entram aqui com a permissão de cada cliente. Por
          enquanto, estes cards são modelos marcados.
        </p>
      </div>

      {/* Portrait cards: 1 column on phones, 2 on tablets, 3 on desktop. */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.category} project={project} />
        ))}
      </div>
      <LiquidCursor />
    </Section>
  );
}
