"use client"
import React from 'react'
import SectionHeading from './section-heading'
import { projectsData } from '@/lib/data'
import { Project } from './project'
import { useSectionInView } from '@/lib/hooks/hook'

export const Projects = () => {
    const { ref } = useSectionInView("Projects", 0.5);

    return (
        <section id="projects" ref={ref} className="flex flex-col items-center justify-center scroll-mt-28 mb-28">
            <SectionHeading>Projetos</SectionHeading>
            <div>
                {projectsData.map((item) => (
                    <Project key={item.title} {...item} />
                ))}
            </div>
        </section>
    )
}
