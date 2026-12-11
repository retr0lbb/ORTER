import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { SoundProvider } from "@/components/sound";

export default function Home() {
  return (
    <SoundProvider src="/audio.mp3">
      <main className="flex flex-col max-w-dvw overflow-hidden">
        <Hero />
        <Services />
        <Projects />
        <HowWeWork />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SoundProvider>
  );
}
