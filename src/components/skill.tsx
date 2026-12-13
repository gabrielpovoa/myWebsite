"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { skillGroups } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks/hook";

export const Skill = () => {
  const { ref } = useSectionInView("Skills");

  return (
    <section id="skills" ref={ref} className="container-page py-24">
      <SectionHeading index="03">Habilidades</SectionHeading>

      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="card p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
