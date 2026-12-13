import { Intro } from "@/components/intro";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Skill } from "@/components/skill";
import Experience from "@/components/experience";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main>
      <Intro />
      <About />
      <Projects />
      <Skill />
      <Experience />
      <Contact />
    </main>
  );
}
