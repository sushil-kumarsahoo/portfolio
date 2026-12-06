"use client";

import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="work" className="border-b border-border py-12 sm:py-14">
      <SectionHeader
        eyebrow="Selected Work"
        title="Featured Full-Stack Builds"
        description="Select a project to inspect features, architecture & tech stack"
        className="mb-7"
      />

      <div className="space-y-6">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
