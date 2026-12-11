import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { PlaceholderTag } from "@/components/ui/tags";

export type Project = {
  /** Service category shown above the name, e.g. "Atendimento". */
  category: string;
  name: string;
  description: string;
  result: string;
  /** Screenshot or photo (shown at 4:3, cropped to fill). Empty = placeholder slot. */
  image?: string;
  /** Honesty tag until the project is real and approved by the client. */
  tag?: "PLACEHOLDER" | "A CONFIRMAR";
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      data-cursor="Ver Projeto"
      className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-divider bg-deep transition-[border-color,box-shadow] duration-200 hover:border-lime hover:shadow-[0_0_0_1px_#c4ff3d,0_0_28px_-4px_#c4ff3d59] motion-reduce:transition-none"
    >
      <div className="relative aspect-4/3 w-full border-b border-divider bg-island">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2.5 text-[14px] text-text-mid">
            <Icon
              name="image"
              strokeWidth={1.6}
              className="size-7 text-white/35"
            />
            Tela ou foto do projeto
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3 text-[13px] font-semibold text-text-mid">
          <span>{project.category}</span>
          {project.tag && <PlaceholderTag>{project.tag}</PlaceholderTag>}
        </div>

        <h3 className="font-display text-[18px]/[1.3] font-bold tracking-[-0.02em] text-balance">
          {project.name}
        </h3>

        <p className="text-[15px]/[1.55] text-text-mid">
          {project.description}
        </p>

        <p className="mt-auto pt-1 text-[14px]/[1.45] font-semibold text-lime">
          Resultado: {project.result}
        </p>
      </div>
    </article>
  );
}
