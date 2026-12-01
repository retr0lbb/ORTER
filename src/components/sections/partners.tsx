import { ShaderCanvas } from "@/components/shader-canvas";
import { Section, SectionTitle } from "@/components/ui/section";
import { PlaceholderTag, StatusChip } from "@/components/ui/tags";
import { partnerSphereShader } from "@/shaders/partner-sphere-1bit";

export function Partners() {
  return (
    <Section id="parceiros" bordered innerClassName="gap-8 py-[120px]">
      <div className="flex flex-col gap-[18px]">
        <SectionTitle>
          Quem gira
          <br />
          na nossa órbita.
        </SectionTitle>
        <PlaceholderTag>LOGOS DE EXEMPLO</PlaceholderTag>
      </div>

      <div className="relative h-[680px] overflow-hidden rounded-[4px] outline-1 -outline-offset-1 outline-glass-stroke">
        <ShaderCanvas
          fragment={partnerSphereShader}
          pixelRatio={1}
          className="absolute inset-0 size-full"
          uniforms={{
            u_logos: "/images/partner-logos.png",
            u_radius: 0.38,
            u_logoSize: 0.36,
            u_speed: 0.14,
            u_px: 2,
            u_ink: "#F4F6FF",
            u_ground: "#05060F",
          }}
        />
        <StatusChip
          size="sm"
          dotClassName="bg-text-hi"
          className="absolute right-[25px] bottom-6"
        >
          PASSE O MOUSE NUM LOGO
        </StatusChip>
      </div>
    </Section>
  );
}
