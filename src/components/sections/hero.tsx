import { DitherBackground } from "@/components/dither-background";
import { NavIsland } from "@/components/nav-island";
import { ShaderCanvas } from "@/components/shader-canvas";
import { PrimaryButton } from "@/components/ui/button";
import { heroEyeShader } from "@/shaders/hero-eye";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-[104px] pb-14 md:pt-32 md:pb-[88px]"
    >
      <DitherBackground cell={3} pitch={5} maxDensity={0.85} reach={1.25} />

      <div className="fixed inset-x-0 top-4 z-100 flex justify-center px-4">
        <NavIsland />
      </div>

      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-10 px-5 md:gap-y-12 md:px-6">
        <div className="flex min-w-0 flex-[1_1_100%] flex-col gap-7 md:flex-[1_1_460px]">
          <h1 className="font-display text-[38px]/[1.08] font-extrabold tracking-[-0.03em] text-balance md:text-[clamp(34px,5vw,60px)]/[1.06]">
            Software sob medida, do primeiro papo à entrega.
          </h1>
          <p className="max-w-[540px] text-[17px]/[1.55] text-text-mid md:text-[20px]/[1.55]">
            Da automação no WhatsApp ao software de alto desempenho em Rust, uma
            equipe só cuida de tudo. Você conta o problema em português claro. A
            parte técnica fica com a gente.
          </p>
          <div className="flex flex-col gap-5 pt-1 md:flex-row md:flex-wrap md:items-center md:gap-x-7">
            <PrimaryButton
              href="#contato"
              className="max-md:w-full max-md:justify-between"
            >
              Chamar no WhatsApp
            </PrimaryButton>
            <a
              href="#trabalhos"
              className="self-start border-b border-lime pb-[3px] text-[16px] font-medium transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime md:self-auto"
            >
              Ver o que já construímos
            </a>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_100%] flex-col items-center gap-5 md:flex-[1_1_400px]">
          <div
            data-dither-anchor
            role="img"
            aria-label="Um olho cromado cuja íris acompanha o cursor"
            className="aspect-square w-[min(540px,100%)]"
          >
            <ShaderCanvas
              fragment={heroEyeShader}
              pointer="window"
              pixelRatio={2}
              className="size-full"
              uniforms={{
                u_aqua: "#3FE0FF",
                u_violet: "#7A5CFF",
                u_magenta: "#FF3DA8",
                u_iris: "#C4FF3D",
                u_orbR: 0.73,
                u_ringR: 0.41,
                u_chrome: 0.6,
              }}
            />
          </div>
          <span className="glass inline-flex items-center gap-[10px] rounded-full px-4 py-[9px] text-[13px] font-medium">
            <span className="size-[7px] rounded-full bg-lime" />
            <span className="pointer-coarse:hidden">
              Ele está de olho no seu cursor
            </span>
            <span className="hidden pointer-coarse:inline">
              Ele acompanha o seu dedo
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
