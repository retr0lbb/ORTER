import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { Projects } from "@/components/sections/projects";
import { SoundProvider } from "@/components/sound";

export default function Home() {
  return (
    <SoundProvider src="/audio.mp3">
      <main className="flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </SoundProvider>
  );
}
