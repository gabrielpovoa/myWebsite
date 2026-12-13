"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { Project } from "./project";
import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks/hook";

export const Projects = () => {
  const { ref } = useSectionInView("Projects");
  const [featured, ...rest] = projectsData;

  return (
    <section id="projects" ref={ref} className="container-page py-24">
      <SectionHeading index="02" description="O problema de cada um, a stack e as decisões técnicas que tomei.">
        Projetos
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="lg:col-span-2">
          <Project {...featured} featured />
        </Reveal>
        {rest.map((project) => (
          <Reveal key={project.title}>
            <Project {...project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
