import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { PlaceholderTag, Tag } from "@/components/ui/tags";
import { cn } from "@/lib/cn";

export type Project = {
  client: string;
  title: string;
  description: string;
  tags: string[];
  service: string;
  image: string;
  /** Tailwind height class for the image, e.g. "h-[460px]". */
  imageHeight: string;
  featured?: boolean;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex w-full flex-col gap-[14px] overflow-hidden rounded-[4px] border border-glass-stroke bg-deep pb-5 hover:border-chrome">
      <div
        className={cn(
          "relative w-full overflow-hidden p-3",
          project.imageHeight,
        )}
      >
        <Image
          src={project.image}
          alt=""
          fill
          sizes="340px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.featured && (
          <span className="relative flex w-fit items-center gap-[6px] rounded-[2px] bg-void/80 px-[10px] py-[6px] font-mono text-[10px] tracking-label text-text-hi backdrop-blur-[6px]">
            <span className="size-[6px] rounded-full bg-aqua" />
            EXEMPLO ILUSTRATIVO
          </span>
        )}
        <span className="absolute top-1/2 left-1/2 flex size-[96px] -translate-1/2 scale-75 flex-col items-center justify-center gap-[4px] rounded-full bg-lime text-void opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
          <span className="text-center font-mono text-[10px]/[12px] font-bold tracking-label">
            VER
            <br />
            EXEMPLO
          </span>
          <Icon name="arrow-up-right" />
        </span>
      </div>

      <div className="flex flex-col gap-3 px-[18px] pt-1">
        <div className="flex items-start justify-between">
          <span className="font-mono text-[10px] tracking-label text-text-hi">
            {project.client}
          </span>
          <PlaceholderTag>EXEMPLO</PlaceholderTag>
        </div>
        <h3 className="text-[18px]/[23px] font-semibold tracking-[-0.3px] text-text-hi">
          {project.title}
        </h3>
        <p className="text-[14px]/[22px] text-text-mid">
          {project.description}
        </p>
        <div className="flex gap-1">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-glass-stroke pt-3">
          <span className="font-display text-[13px] font-bold text-text-hi">
            {project.service}
          </span>
          <a
            href="#contato"
            aria-label={`Ver exemplo: ${project.title}`}
            className="flex size-[28px] items-center justify-center rounded-[2px] text-text-hi outline-1 -outline-offset-1 outline-glass-stroke transition-colors group-hover:bg-white group-hover:text-ink group-hover:outline-0"
          >
            <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
    </article>
  );
}
