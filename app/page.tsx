import { Ambient, Intro, Nav, Rail } from "@/components/chrome";
import Effects from "@/components/effects";
import About from "@/components/sections/about";
import Contact, { Footer } from "@/components/sections/contact";
import { Education, Experience } from "@/components/sections/experience";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import { UIProvider } from "@/components/ui-provider";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <UIProvider projectCount={projects.length}>
      <div className="relative min-h-screen overflow-x-clip">
        <Intro />
        <Effects />
        <Rail />
        <Ambient />
        <Nav />
        <main className="relative z-[1]">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
          <Footer />
        </main>
      </div>
    </UIProvider>
  );
}
