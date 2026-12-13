"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks/hook";

export default function Experience() {
  const { ref } = useSectionInView("Experience");

  return (
    <section id="experience" ref={ref} className="container-page py-24">
      <SectionHeading index="04">Experiência</SectionHeading>

      <ol className="relative ml-4 border-l border-zinc-200 dark:border-white/10 sm:ml-5">
        {experiencesData.map((item) => {
          const [role, company] = item.title.split(" · ");
          return (
            <li key={item.title} className="relative pb-12 pl-9 last:pb-0 sm:pl-12">
              <span
                aria-hidden
                className="absolute -left-4 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-sm text-accent-600 sm:-left-5 sm:h-10 sm:w-10 sm:text-base dark:border-white/10 dark:bg-zinc-900 dark:text-accent-300"
              >
                {item.icon}
              </span>
              <Reveal>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {role}
                    {company && <span className="text-zinc-500 dark:text-zinc-400"> · {company}</span>}
                  </h3>
                  <p className="shrink-0 font-mono text-xs text-zinc-500">{item.date}</p>
                </div>
                <p className="mt-1 text-sm text-zinc-500">{item.location}</p>
                {item.highlights.length > 0 && (
                  <ul className="mt-4 max-w-3xl space-y-2 text-zinc-600 dark:text-zinc-400">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
