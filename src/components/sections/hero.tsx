import { ShaderCanvas } from "@/components/shader-canvas";
import { SoundToggle } from "@/components/sound";
import { PrimaryButton } from "@/components/ui/button";
import { Sparkle } from "@/components/ui/sparkle";
import { StatusChip } from "@/components/ui/tags";
import { cn } from "@/lib/cn";
import { heroOrbShader } from "@/shaders/hero-orb";
import { NavIsland } from "../nav-island";



const sparkles = [
  "left-[560px] top-[200px] size-[30px] fill-white",
  "left-[905px] top-[170px] size-[20px] fill-ice",
  "left-[340px] top-[340px] size-[22px] fill-lilac",
  "left-[1240px] top-[420px] size-[36px] fill-white",
  "left-[150px] top-[650px] size-[17px] fill-bubblegum",
  "left-[1300px] top-[210px] size-[17px] fill-ice",
  "left-[620px] top-[580px] size-[14px] fill-white",
];


function MetaLines({
  lines,
  className,
}: {
  lines: [string, string];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 font-mono text-[11px] tracking-label",
        className,
      )}
    >
      <p className="text-text-hi">{lines[0]}</p>
      <p className="text-text-mid">{lines[1]}</p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative h-250 overflow-hidden">
      <ShaderCanvas
        fragment={heroOrbShader}
        className="absolute inset-0 size-full"
        uniforms={{
          u_aqua: "#3FE0FF",
          u_magenta: "#FF3DA8",
          u_iris: "#C4FF3D",
          u_orbY: 0.14,
          u_orbR: 0.5,
          u_horizon: -0.07,
          u_speed: 1.5,
          u_chrome: 0.6,
        }}
      />

      <div className="relative mx-auto h-full max-w-360">
        <div className="fixed z-100 left-0 top-0 flex items-center justify-center w-full">
          <NavIsland className="m-4"/>
        </div>

        <SoundToggle className="absolute top-[38.5px] right-10" />

        <div className="absolute inset-x-10 top-26 flex justify-between">
          <MetaLines
            lines={[
              "SOFTWARE HOUSE PARA PEQUENOS NEGÓCIOS",
              "SITES · AGENDA · WHATSAPP · SISTEMAS · CÂMERAS",
            ]}
          />
          <MetaLines
            className="items-end"
            lines={[
              "DO PRIMEIRO PAPO À ENTREGA",
              "TUDO EM PORTUGUÊS, SEM TECNIQUÊS",
            ]}
          />
        </div>

        <StatusChip className="absolute top-67.5 left-250">
          ELE ESTÁ DE OLHO NO SEU CURSOR
        </StatusChip>
        <StatusChip className="absolute top-112.5 left-49">
          ATENDE NO WHATSAPP ATÉ DE MADRUGADA
        </StatusChip>
        <StatusChip
          className="absolute top-130 left-262.5"
          dotClassName="bg-magenta"
        >
          OTIMISMO.EXE v4.0.26
        </StatusChip>

        {sparkles.map((s) => (
          <Sparkle key={s} className={cn("absolute", s)} />
        ))}

        <div className="absolute inset-x-10 top-212.5 flex items-end justify-between">
          <h1 className="font-display text-[44px]/[48px] font-bold text-text-hi">
            O futuro que prometeram,
            <br />
            feito pro seu negócio.
          </h1>
          <PrimaryButton href="#contato">Vamos marcar 20 min</PrimaryButton>
        </div>
      </div>
    </section>
  );
}
