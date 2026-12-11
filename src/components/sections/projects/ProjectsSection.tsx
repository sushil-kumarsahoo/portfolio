"use client";

import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="work" className="border-b border-border py-8 sm:py-14">
      <SectionHeader
        eyebrow="Selected Work"
        title="Projects"
        description="Select a project to inspect features, architecture & implementation"
        className="mb-6 sm:mb-8"
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 sm:gap-y-10">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
