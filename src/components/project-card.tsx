import Image, { type StaticImageData } from "next/image";
import { Icon } from "@/components/ui/icon";
import { PlaceholderTag } from "@/components/ui/tags";

export type Project = {
  /** Service category shown above the name, e.g. "Atendimento". */
  category: string;
  name: string;
  description: string;
  result: string;
  /**
   * Screenshot or photo, statically imported (`import img from ".../x.jpeg"`)
   * so its real size is known at build time. Shown full width at its own
   * proportions, uncropped. Empty = 4:3 placeholder slot.
   */
  image?: StaticImageData;
  /** Honesty tag until the project is real and approved by the client. */
  tag?: "PLACEHOLDER" | "A CONFIRMAR";
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      data-cursor="Ver Projeto"
      // The green glow lives on ::after and only fades its opacity, which the
      // GPU composites without repainting (a box-shadow transition repaints
      // the card on every frame).
      className="relative flex min-w-0 flex-col rounded-sm border border-divider bg-deep after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:border after:border-lime after:opacity-0 after:shadow-[0_0_0_1px_#c4ff3d,0_0_28px_-4px_#c4ff3d59] after:transition-opacity after:duration-200 hover:after:opacity-100 motion-reduce:after:transition-none"
    >
      {/* Height follows the image's own proportions (masonry); the blur
          placeholder holds the exact space while it loads. */}
      <div className="overflow-hidden rounded-t-[3px] border-b border-divider bg-island">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            placeholder="blur"
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
            className="block h-auto w-full"
          />
        ) : (
          <div className="flex aspect-4/3 w-full flex-col items-center justify-center gap-2.5 text-[14px] text-text-mid">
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
