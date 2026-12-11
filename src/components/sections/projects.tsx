import { LiquidCursor } from "@/components/liquid-cursor";
import { type Project, ProjectCard } from "@/components/project-card";
import { Section, SectionTitle } from "@/components/ui/section";
import mana from "../../../public/images/mana.jpeg";
import mimer from "../../../public/images/mimer.jpeg";
import ruba from "../../../public/images/ruba.jpeg";

const projects: Project[] = [
  {
    category: "Software em Rust",
    name: "RusBuck",
    description:
      "Programa rust que faz prvisionamento de arquivos e imagens em url de blob storages fazendo 70% mais rapido do que soluções em nuvem.",
    result: "de 22ms de tempo de requisição para 12 nano segundos",
    tag: "A CONFIRMAR",
    image: ruba,
  },
  {
    category: "Atendimento",
    name: "Mimer Bot",
    description:
      "Asistente de WhatsApp que consegue entender o negocio e executar tarefas simples de forma nativa",
    result: "22 atendimentos auto gerenciados",
    tag: "PLACEHOLDER",
    image: mimer,
  },
  {
    category: "IA e dispositivos",
    name: "[Nome do projeto]",
    description:
      "Câmeras com IA que avisam [o que importa] para [tipo de cliente].",
    result: "[número real]",
    tag: "PLACEHOLDER",
    image: mana,
  },

  {
    category: "IA e AI",
    name: "nametrix",
    description: "Aplicativo gerador de imagns",
    result: "[número real]",
    tag: "PLACEHOLDER",
    image: mana,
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

      {/* Masonry: cards stack under each other at their own heights. 1 column
          on phones, 2 on tablets, 3 on desktop. */}
      <div className="-mb-6 columns-1 gap-6 *:mb-6 *:break-inside-avoid sm:columns-2 lg:columns-3">
        {projects.map((project) => (
          <ProjectCard key={project.category} project={project} />
        ))}
      </div>
      <LiquidCursor />
    </Section>
  );
}
