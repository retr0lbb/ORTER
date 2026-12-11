import { MiniPlayer } from "@/components/sound";
import { GlassButton, PrimaryButton } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { PlaceholderTag } from "@/components/ui/tags";

const linkColumns = [
  {
    head: "Mapa",
    links: [
      ["Serviços", "#servicos"],
      ["Trabalhos", "#trabalhos"],
      ["Como trabalhamos", "#como-trabalhamos"],
      ["Dúvidas", "#duvidas"],
      ["Contato", "#contato"],
    ],
  },
  {
    head: "Serviços",
    links: [
      ["Sites e landing pages", "#servicos"],
      ["Agenda e atendimento", "#servicos"],
      ["Sistemas e apps", "#servicos"],
      ["Câmeras com IA", "#servicos"],
      ["Software em Rust", "#servicos"],
    ],
  },
  {
    head: "Contato",
    links: [
      ["WhatsApp", "#contato"],
      ["Instagram", "#contato"],
      ["E-mail", "#contato"],
    ],
  },
];

const socials: { icon: IconName; label: string }[] = [
  { icon: "instagram", label: "Instagram" },
  { icon: "linkedin", label: "LinkedIn" },
  { icon: "message-circle", label: "WhatsApp" },
];

/**
 * Same structure as before (brand, player, link map, CTA strip, wordmark,
 * bottom bar) in the new style: solid void, regular type, no ornaments.
 * Stacks to one column on phones.
 */
export function Footer() {
  return (
    <footer id="contato" className="border-t border-divider bg-deep">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-5 pt-16 pb-8 md:gap-16 md:px-6 md:pt-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-x-10 xl:flex xl:items-start xl:justify-between xl:gap-8">
          <div className="flex max-w-[320px] flex-col gap-5">
            <Logo />
            <p className="text-[15px]/[1.6] text-text-mid">
              Tecnologia de ponta a ponta para pequenos negócios: do site às
              câmeras com IA.
            </p>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <GlassButton
                  key={s.icon}
                  href="#contato"
                  aria-label={s.label}
                  className="size-9 rounded-[4px] bg-glass"
                >
                  <Icon name={s.icon} className="size-4" />
                </GlassButton>
              ))}
              <PlaceholderTag className="ml-1" />
            </div>
          </div>

          <nav
            aria-label="Rodapé"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:order-last md:col-span-2 xl:flex xl:gap-12"
          >
            {linkColumns.map((col) => (
              <div key={col.head} className="flex flex-col gap-3.5">
                <span className="text-[13px] font-semibold text-text-mid">
                  {col.head}
                </span>
                {col.links.map(([text, href]) => (
                  <a
                    key={text}
                    href={href}
                    className="w-fit text-[15px] text-text-hi transition-colors hover:text-text-mid xl:whitespace-nowrap"
                  >
                    {text}
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <MiniPlayer className="w-full max-w-[400px] md:justify-self-end xl:w-[300px]" />
        </div>

        <div className="flex flex-col gap-5 border-y border-divider py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[19px]/[1.3] font-bold tracking-[-0.02em] text-text-hi">
            Tem uma ideia pro seu negócio? A gente constrói.
          </p>
          <PrimaryButton
            href="#contato"
            size="md"
            className="max-sm:w-full max-sm:justify-between"
          >
            Chamar no WhatsApp
          </PrimaryButton>
        </div>

        <p
          aria-hidden="true"
          className="text-center font-display text-[clamp(56px,11vw,84px)]/[0.9] font-extrabold tracking-[0.04em] text-text-hi"
        >
          ORTER®
        </p>

        <div className="flex flex-col gap-3 text-[14px] text-text-mid md:flex-row md:items-center md:justify-between md:gap-6">
          <span>© 2026 Orter</span>
          <span>Software house do Brasil. Orter é retro ao contrário.</span>
          <a
            href="#top"
            className="flex w-fit items-center gap-2 text-text-hi transition-colors hover:text-text-mid"
          >
            Voltar ao topo
            <Icon name="arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
